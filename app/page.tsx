"use client";

import Link from "next/link";
import { useState } from "react";

import { CopyButton } from "@/components/copy-button";
import { Button, buttonVariants } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { createTeam, TEAM_NAME_MAX } from "@/lib/balance/api";

export default function Home() {
  const [teamName, setTeamName] = useState("");
  const [teamId, setTeamId] = useState<string | null>(null);
  const [pending, setPending] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const trimmed = teamName.trim();

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!trimmed || pending) return;
    setPending(true);
    setError(null);
    try {
      setTeamId(await createTeam(trimmed));
    } catch {
      setError("팀 링크를 만들지 못했어요. 잠시 후 다시 시도해 주세요.");
    } finally {
      setPending(false);
    }
  }

  const path = teamId ? `/t/${teamId}` : null;
  const url =
    path && typeof window !== "undefined" ? `${window.location.origin}${path}` : path;

  return (
    <>
      <section className="flex flex-col gap-2 pt-6">
        <h1 className="font-heading text-3xl font-semibold tracking-tight text-balance">
          우리 팀, 무슨 타입이야?
        </h1>
        <p className="text-lg text-muted-foreground">
          밸런스 게임 20문제로 나의 회사 생활 타입을 알아보고, 팀원들과 누가 누구랑
          잘 맞는지 같이 확인해 보세요.
        </p>
      </section>

      {!teamId ? (
        <Card>
          <CardHeader>
            <CardTitle>팀 링크 만들기</CardTitle>
            <CardDescription>
              팀 이름을 적으면 우리 팀 전용 링크가 생겨요. 단톡방에 공유하면 끝!
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={onSubmit} className="flex flex-col gap-4">
              <div className="flex flex-col gap-2">
                <Label htmlFor="team-name">팀 이름</Label>
                <Input
                  id="team-name"
                  value={teamName}
                  maxLength={TEAM_NAME_MAX}
                  placeholder="예: 개발2팀"
                  onChange={(e) => setTeamName(e.target.value)}
                />
              </div>
              {error && (
                <p role="alert" className="text-sm text-destructive">
                  {error}
                </p>
              )}
              <Button type="submit" size="lg" disabled={!trimmed || pending}>
                {pending ? "만드는 중..." : "팀 링크 만들기"}
              </Button>
            </form>
          </CardContent>
        </Card>
      ) : (
        <Card>
          <CardHeader>
            <CardTitle>“{trimmed}” 팀 링크가 생겼어요 🎉</CardTitle>
            <CardDescription>
              이 링크로 들어온 사람이 우리 팀원이에요. 팀원에게 공유해 주세요.
            </CardDescription>
          </CardHeader>
          <CardContent className="flex flex-col gap-4">
            <p className="rounded-lg bg-muted p-3 font-mono text-sm break-all">{url}</p>
            <div className="flex flex-col gap-2 sm:flex-row">
              <CopyButton
                text={url ?? ""}
                label="링크 복사"
                copiedMessage="팀 링크를 복사했어요. 단톡방에 붙여 넣어 주세요!"
              />
              <Link
                href={path ?? "/"}
                className={buttonVariants({ size: "lg", variant: "outline" })}
              >
                나도 바로 하기
              </Link>
            </div>
          </CardContent>
        </Card>
      )}
    </>
  );
}
