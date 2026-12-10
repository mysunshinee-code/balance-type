import type { TypeCode } from "./types";

// 이 브라우저에서 팀에 참여한 기록. 토큰은 팀 전체 결과를 볼 자격 증명이다.
export type Membership = {
  participantId: string;
  token: string;
  name: string;
  typeCode: TypeCode;
};

const key = (teamId: string) => `balance-type:team:${teamId}`;

export function loadMembership(teamId: string): Membership | null {
  try {
    const raw = window.localStorage.getItem(key(teamId));
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<Membership>;
    if (
      typeof parsed.participantId === "string" &&
      typeof parsed.token === "string" &&
      typeof parsed.name === "string" &&
      typeof parsed.typeCode === "string"
    ) {
      return parsed as Membership;
    }
    return null;
  } catch {
    return null;
  }
}

export function saveMembership(teamId: string, membership: Membership): void {
  window.localStorage.setItem(key(teamId), JSON.stringify(membership));
}

export function newToken(): string {
  return `${crypto.randomUUID()}${crypto.randomUUID()}`.replaceAll("-", "");
}
