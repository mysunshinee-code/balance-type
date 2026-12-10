import { describe, expect, it } from "vitest";

import { parseShared, resultPath } from "./share";

describe("결과 공유 링크", () => {
  it("이름과 성향 코드로 링크를 만들고 다시 읽으면 같은 값이 나온다", () => {
    const path = resultPath("김 민지", "LGI");
    const url = new URL(path, "https://example.com");
    expect(url.pathname).toBe("/r/LGI");
    expect(
      parseShared(url.pathname.split("/")[2], url.searchParams.get("name") ?? undefined),
    ).toEqual({ name: "김 민지", typeCode: "LGI" });
  });

  it("잘못된 성향 코드는 null이다", () => {
    expect(parseShared("XYZ", "민지")).toBeNull();
  });

  it("이름이 없으면 기본 이름, 너무 길면 20자로 자른다", () => {
    expect(parseShared("WSP", undefined)?.name).toBe("익명의 직장인");
    expect(parseShared("WSP", "가".repeat(30))?.name).toHaveLength(20);
  });
});
