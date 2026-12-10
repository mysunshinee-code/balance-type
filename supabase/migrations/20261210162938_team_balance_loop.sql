-- 팀 밸런스 게임: 팀, 참여자, 그리고 로그인 없는 접근을 위한 RPC 함수
--
-- 접근 모델
-- - 로그인이 없으므로 anon 역할은 테이블에 직접 접근하지 않는다(RLS 켜고 정책 없음).
-- - 앱은 아래 SECURITY DEFINER 함수만 호출한다. 각 함수가 스스로 접근을 검사한다.
--   * 팀 링크(팀 id)를 아는 사람은 그 팀에 참여할 수 있다.
--   * 개인 결과 링크(참여자 id)를 아는 사람은 그 사람의 결과만 볼 수 있다.
--   * 팀 전체 결과는 그 팀에 답을 다 낸 참여자가 자기 토큰을 함께 보낼 때만 돌려준다.

create table public.teams (
  id uuid primary key default gen_random_uuid(),
  name text not null check (char_length(btrim(name)) between 1 and 30),
  created_at timestamptz not null default now()
);

create table public.participants (
  id uuid primary key default gen_random_uuid(),
  team_id uuid not null references public.teams (id) on delete cascade,
  name text not null check (char_length(btrim(name)) between 1 and 20),
  answers smallint[] not null check (cardinality(answers) = 20),
  type_code text not null check (type_code ~ '^[LW][SG][PI]$'),
  token_hash text not null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index participants_team_id_idx on public.participants (team_id);

alter table public.teams enable row level security;
alter table public.participants enable row level security;

revoke all on public.teams from anon, authenticated;
revoke all on public.participants from anon, authenticated;

-- 팀 만들기
create function public.create_team(p_name text)
returns uuid
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_id uuid;
begin
  insert into public.teams (name) values (btrim(p_name)) returning id into v_id;
  return v_id;
end;
$$;

-- 팀 이름 보기 (팀 링크로 들어온 사람에게 보여 줄 이름)
create function public.get_team(p_team_id uuid)
returns table (name text)
language sql
stable
security definer
set search_path = ''
as $$
  select t.name from public.teams t where t.id = p_team_id;
$$;

-- 답 제출. 같은 브라우저에서 다시 하면(참여자 id와 토큰이 맞으면) 덮어쓴다.
create function public.submit_result(
  p_team_id uuid,
  p_name text,
  p_answers smallint[],
  p_type_code text,
  p_token text,
  p_participant_id uuid default null
)
returns uuid
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_hash text;
  v_id uuid;
begin
  if p_token is null or char_length(p_token) < 20 then
    raise exception 'invalid token';
  end if;
  v_hash := encode(extensions.digest(p_token, 'sha256'), 'hex');

  if p_participant_id is not null then
    update public.participants
       set name = btrim(p_name),
           answers = p_answers,
           type_code = p_type_code,
           updated_at = now()
     where id = p_participant_id
       and team_id = p_team_id
       and token_hash = v_hash
    returning id into v_id;
    if v_id is not null then
      return v_id;
    end if;
  end if;

  insert into public.participants (team_id, name, answers, type_code, token_hash)
  values (p_team_id, btrim(p_name), p_answers, p_type_code, v_hash)
  returning id into v_id;
  return v_id;
end;
$$;

-- 개인 결과 (공유 링크용): 그 사람의 이름, 성향, 팀 이름만
create function public.get_result(p_participant_id uuid)
returns table (name text, type_code text, team_name text)
language sql
stable
security definer
set search_path = ''
as $$
  select p.name, p.type_code, t.name
    from public.participants p
    join public.teams t on t.id = p.team_id
   where p.id = p_participant_id;
$$;

-- 팀 전체 결과: 요청한 사람이 이 팀에 답을 다 낸 참여자일 때만
create function public.get_team_results(
  p_team_id uuid,
  p_participant_id uuid,
  p_token text
)
returns table (participant_id uuid, name text, type_code text)
language plpgsql
stable
security definer
set search_path = ''
as $$
begin
  if p_token is null or not exists (
    select 1
      from public.participants me
     where me.id = p_participant_id
       and me.team_id = p_team_id
       and me.token_hash = encode(extensions.digest(p_token, 'sha256'), 'hex')
  ) then
    raise exception 'not a completed member of this team';
  end if;

  return query
    select p.id, p.name, p.type_code
      from public.participants p
     where p.team_id = p_team_id
     order by p.created_at;
end;
$$;

revoke execute on function public.create_team(text) from public;
revoke execute on function public.get_team(uuid) from public;
revoke execute on function public.submit_result(uuid, text, smallint[], text, text, uuid) from public;
revoke execute on function public.get_result(uuid) from public;
revoke execute on function public.get_team_results(uuid, uuid, text) from public;

grant execute on function public.create_team(text) to anon, authenticated;
grant execute on function public.get_team(uuid) to anon, authenticated;
grant execute on function public.submit_result(uuid, text, smallint[], text, text, uuid) to anon, authenticated;
grant execute on function public.get_result(uuid) to anon, authenticated;
grant execute on function public.get_team_results(uuid, uuid, text) to anon, authenticated;
