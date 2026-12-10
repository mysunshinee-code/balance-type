import { getSupabase } from "@/lib/supabase";

import { isTypeCode, type TypeCode } from "./types";

export const TEAM_NAME_MAX = 30;
export const PERSON_NAME_MAX = 20;

export type TeamMemberResult = {
  participantId: string;
  name: string;
  typeCode: TypeCode;
};

export type PublicResult = {
  name: string;
  typeCode: TypeCode;
  teamName: string;
};

const UUID_RE =
  /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

export function isUuid(value: string): boolean {
  return UUID_RE.test(value);
}

export async function createTeam(name: string): Promise<string> {
  const { data, error } = await getSupabase().rpc("create_team", {
    p_name: name.trim(),
  });
  if (error) throw error;
  return data as string;
}

export async function getTeamName(teamId: string): Promise<string | null> {
  if (!isUuid(teamId)) return null;
  const { data, error } = await getSupabase().rpc("get_team", {
    p_team_id: teamId,
  });
  if (error) throw error;
  const rows = (data ?? []) as { name: string }[];
  return rows[0]?.name ?? null;
}

export async function submitResult(input: {
  teamId: string;
  name: string;
  answers: number[];
  typeCode: TypeCode;
  token: string;
  participantId?: string;
}): Promise<string> {
  const { data, error } = await getSupabase().rpc("submit_result", {
    p_team_id: input.teamId,
    p_name: input.name.trim(),
    p_answers: input.answers,
    p_type_code: input.typeCode,
    p_token: input.token,
    p_participant_id: input.participantId ?? null,
  });
  if (error) throw error;
  return data as string;
}

export async function getPublicResult(
  participantId: string,
): Promise<PublicResult | null> {
  if (!isUuid(participantId)) return null;
  const { data, error } = await getSupabase().rpc("get_result", {
    p_participant_id: participantId,
  });
  if (error) throw error;
  const row = ((data ?? []) as {
    name: string;
    type_code: string;
    team_name: string;
  }[])[0];
  if (!row || !isTypeCode(row.type_code)) return null;
  return { name: row.name, typeCode: row.type_code, teamName: row.team_name };
}

export async function getTeamResults(input: {
  teamId: string;
  participantId: string;
  token: string;
}): Promise<TeamMemberResult[]> {
  const { data, error } = await getSupabase().rpc("get_team_results", {
    p_team_id: input.teamId,
    p_participant_id: input.participantId,
    p_token: input.token,
  });
  if (error) throw error;
  return ((data ?? []) as {
    participant_id: string;
    name: string;
    type_code: string;
  }[])
    .filter((r) => isTypeCode(r.type_code))
    .map((r) => ({
      participantId: r.participant_id,
      name: r.name,
      typeCode: r.type_code as TypeCode,
    }));
}
