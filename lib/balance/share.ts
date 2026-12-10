import { isTypeCode, type TypeCode } from "./types";

export const PERSON_NAME_MAX = 20;
const DEFAULT_NAME = "익명의 직장인";

// 결과 공유 링크에는 이름과 성향 코드만 담는다. 저장소 없이 링크만으로 결과를 보여 준다.
export function resultPath(name: string, typeCode: TypeCode): string {
  const params = new URLSearchParams({ name: name.trim().slice(0, PERSON_NAME_MAX) });
  return `/r/${typeCode}?${params.toString()}`;
}

export function parseShared(
  code: string,
  name: string | undefined,
): { name: string; typeCode: TypeCode } | null {
  const upper = code.toUpperCase();
  if (!isTypeCode(upper)) return null;
  const trimmed = (name ?? "").trim().slice(0, PERSON_NAME_MAX);
  return { name: trimmed || DEFAULT_NAME, typeCode: upper };
}
