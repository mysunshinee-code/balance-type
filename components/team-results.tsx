"use client";

import Link from "next/link";
import { RefreshCwIcon } from "lucide-react";
import { useCallback, useEffect, useState } from "react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { getTeamResults, type TeamMemberResult } from "@/lib/balance/api";
import type { Membership } from "@/lib/balance/membership";
import { PERSONALITIES, TYPE_CODES } from "@/lib/balance/types";

export function TeamResults({
  teamId,
  teamName,
  membership,
}: {
  teamId: string;
  teamName: string;
  membership: Membership;
}) {
  const [members, setMembers] = useState<TeamMemberResult[] | null>(null);
  const [error, setError] = useState(false);
  const [loading, setLoading] = useState(false);
  const [reloadKey, setReloadKey] = useState(0);

  useEffect(() => {
    let cancelled = false;
    getTeamResults({
      teamId,
      participantId: membership.participantId,
      token: membership.token,
    })
      .then((rows) => {
        if (cancelled) return;
        setMembers(rows);
        setError(false);
      })
      .catch(() => !cancelled && setError(true))
      .finally(() => !cancelled && setLoading(false));
    return () => {
      cancelled = true;
    };
  }, [teamId, membership.participantId, membership.token, reloadKey]);

  const load = useCallback(() => {
    setLoading(true);
    setReloadKey((k) => k + 1);
  }, []);

  const groups = TYPE_CODES.map((code) => ({
    code,
    people: (members ?? []).filter((m) => m.typeCode === code),
  })).filter((g) => g.people.length > 0);

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-xl font-semibold" role="heading" aria-level={2}>
          {teamName} 팀 전체 결과
        </CardTitle>
        <CardDescription>
          {members ? `답을 다 낸 팀원 ${members.length}명` : "불러오는 중..."} ·
          팀원끼리만 볼 수 있어요
        </CardDescription>
        <CardAction>
          <Button
            type="button"
            variant="ghost"
            size="icon"
            aria-label="팀 결과 새로고침"
            disabled={loading}
            onClick={load}
          >
            <RefreshCwIcon />
          </Button>
        </CardAction>
      </CardHeader>
      <CardContent className="flex flex-col gap-4">
        {error && (
          <p role="alert" className="text-sm text-destructive">
            팀 결과를 불러오지 못했어요. 새로고침을 눌러 다시 시도해 주세요.
          </p>
        )}
        {groups.map(({ code, people }) => {
          const p = PERSONALITIES[code];
          return (
            <section key={code} className="flex flex-col gap-2">
              <h3 className="font-medium">
                <span aria-hidden="true">{p.emoji}</span> {p.name}
              </h3>
              <ul className="flex flex-wrap gap-2">
                {people.map((m) => (
                  <li key={m.participantId}>
                    <Link href={`/r/${m.participantId}`}>
                      <Badge
                        variant={
                          m.participantId === membership.participantId
                            ? "default"
                            : "secondary"
                        }
                        className="h-7 px-3 text-sm"
                      >
                        {m.name}
                        {m.participantId === membership.participantId && " (나)"}
                      </Badge>
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          );
        })}
      </CardContent>
    </Card>
  );
}
