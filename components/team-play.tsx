"use client";

import { RotateCcwIcon } from "lucide-react";
import { useEffect, useState } from "react";

import { CopyButton } from "@/components/copy-button";
import { PersonalityResult } from "@/components/personality-result";
import { Quiz } from "@/components/quiz";
import { TeamResults } from "@/components/team-results";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { getTeamName, PERSON_NAME_MAX, submitResult } from "@/lib/balance/api";
import {
  loadMembership,
  newToken,
  saveMembership,
  type Membership,
} from "@/lib/balance/membership";
import { scoreAnswers } from "@/lib/balance/scoring";

type Phase =
  | { kind: "loading" }
  | { kind: "missing" }
  | { kind: "error" }
  | { kind: "name" }
  | { kind: "quiz" }
  | { kind: "done"; membership: Membership };

export function TeamPlay({ teamId }: { teamId: string }) {
  const [teamName, setTeamName] = useState("");
  const [phase, setPhase] = useState<Phase>({ kind: "loading" });
  const [name, setName] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState(false);

  useEffect(() => {
    let cancelled = false;
    getTeamName(teamId)
      .then((found) => {
        if (cancelled) return;
        if (!found) return setPhase({ kind: "missing" });
        setTeamName(found);
        const saved = loadMembership(teamId);
        if (saved) {
          setName(saved.name);
          setPhase({ kind: "done", membership: saved });
        } else {
          setPhase({ kind: "name" });
        }
      })
      .catch(() => !cancelled && setPhase({ kind: "error" }));
    return () => {
      cancelled = true;
    };
  }, [teamId]);

  async function finish(answers: number[]) {
    setSubmitting(true);
    setSubmitError(false);
    const typeCode = scoreAnswers(answers);
    const previous = loadMembership(teamId);
    const token = previous?.token ?? newToken();
    try {
      const participantId = await submitResult({
        teamId,
        name,
        answers,
        typeCode,
        token,
        participantId: previous?.participantId,
      });
      const membership = { participantId, token, name: name.trim(), typeCode };
      saveMembership(teamId, membership);
      setPhase({ kind: "done", membership });
    } catch {
      setSubmitError(true);
      setPhase({ kind: "name" });
    } finally {
      setSubmitting(false);
    }
  }

  if (phase.kind === "loading") {
    return <p className="pt-6 text-muted-foreground">팀 정보를 불러오는 중...</p>;
  }

  if (phase.kind === "missing" || phase.kind === "error") {
    return (
      <Card className="mt-6">
        <CardHeader>
          <CardTitle>
            {phase.kind === "missing"
              ? "팀을 찾을 수 없어요"
              : "팀 정보를 불러오지 못했어요"}
          </CardTitle>
          <CardDescription>
            {phase.kind === "missing"
              ? "링크가 정확한지 링크를 보내 준 팀원에게 확인해 주세요."
              : "잠시 후 새로고침해 주세요."}
          </CardDescription>
        </CardHeader>
      </Card>
    );
  }

  return (
    <>
      <section className="flex flex-col gap-1 pt-6">
        <p className="text-sm text-muted-foreground">{teamName} 팀 밸런스 게임</p>
        <h1 className="font-heading text-2xl font-semibold tracking-tight">
          {phase.kind === "done" ? "결과가 나왔어요!" : "둘 중 하나만 고르세요"}
        </h1>
      </section>

      {phase.kind === "name" && (
        <Card>
          <CardHeader>
            <CardTitle>이름을 알려 주세요</CardTitle>
            <CardDescription>
              로그인은 없어요. 팀 결과에 이 이름으로 나와요.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form
              className="flex flex-col gap-4"
              onSubmit={(e) => {
                e.preventDefault();
                if (name.trim()) setPhase({ kind: "quiz" });
              }}
            >
              <div className="flex flex-col gap-2">
                <Label htmlFor="person-name">이름</Label>
                <Input
                  id="person-name"
                  value={name}
                  maxLength={PERSON_NAME_MAX}
                  placeholder="예: 김민지"
                  onChange={(e) => setName(e.target.value)}
                />
              </div>
              {submitError && (
                <p role="alert" className="text-sm text-destructive">
                  결과를 저장하지 못했어요. 다시 시작해 주세요.
                </p>
              )}
              <Button type="submit" size="lg" disabled={!name.trim()}>
                20문제 시작하기
              </Button>
            </form>
          </CardContent>
        </Card>
      )}

      {phase.kind === "quiz" && <Quiz onComplete={finish} submitting={submitting} />}

      {phase.kind === "done" && (
        <>
          <PersonalityResult
            typeCode={phase.membership.typeCode}
            name={phase.membership.name}
          />
          <div className="flex flex-col gap-2 sm:flex-row">
            <CopyButton
              text={`${window.location.origin}/r/${phase.membership.participantId}`}
              label="내 결과 공유"
              copiedMessage="내 결과 링크를 복사했어요. 팀 결과는 포함되지 않아요."
            />
            <Button
              type="button"
              size="lg"
              variant="outline"
              onClick={() => setPhase({ kind: "quiz" })}
            >
              <RotateCcwIcon data-icon="inline-start" />
              다시 하기
            </Button>
          </div>
          <TeamResults
            teamId={teamId}
            teamName={teamName}
            membership={phase.membership}
          />
        </>
      )}
    </>
  );
}
