import { describe, expect, it } from "vitest";

import { QUESTIONS } from "./questions";
import { scoreAnswers } from "./scoring";
import { PERSONALITIES, TYPE_CODES } from "./types";

// 원하는 쪽(side)을 고르는 답 배열을 만든다.
function answersFor(pick: (q: (typeof QUESTIONS)[number]) => string): number[] {
  return QUESTIONS.map((q) => (q.options[0].side === pick(q) ? 0 : 1));
}

describe("questions", () => {
  it("20문제이고 축별 7·7·6문제다", () => {
    expect(QUESTIONS).toHaveLength(20);
    const count = (axis: string) => QUESTIONS.filter((q) => q.axis === axis).length;
    expect(count("work")).toBe(7);
    expect(count("social")).toBe(7);
    expect(count("plan")).toBe(6);
  });
});

describe("scoreAnswers", () => {
  it("모든 축에서 같은 쪽을 고르면 그 성향이 나온다", () => {
    for (const code of TYPE_CODES) {
      const answers = answersFor((q) =>
        q.axis === "work" ? code[0] : q.axis === "social" ? code[1] : code[2],
      );
      expect(scoreAnswers(answers)).toBe(code);
    }
  });

  it("같은 답 조합은 항상 같은 성향을 낸다", () => {
    const answers = QUESTIONS.map((_, i) => i % 2);
    expect(scoreAnswers(answers)).toBe(scoreAnswers([...answers]));
  });

  it("계획 축이 3:3 동점이면 마지막 계획 문제의 답을 따른다", () => {
    const planQuestions = QUESTIONS.filter((q) => q.axis === "plan");
    const last = planQuestions[planQuestions.length - 1];
    for (const tieSide of ["P", "I"] as const) {
      const other = tieSide === "P" ? "I" : "P";
      let pickedTie = 0;
      const answers = answersFor((q) => {
        if (q.axis !== "plan") return q.axis === "work" ? "L" : "S";
        if (q.id === last.id) return tieSide;
        // 마지막 문제 외에 tieSide 2개, 반대쪽 3개를 고른다.
        if (pickedTie < 2) {
          pickedTie += 1;
          return tieSide;
        }
        return other;
      });
      expect(scoreAnswers(answers)[2]).toBe(tieSide);
    }
  });

  it("20개가 아니거나 0·1 이외의 답은 거부한다", () => {
    expect(() => scoreAnswers([0, 1])).toThrow();
    expect(() => scoreAnswers(QUESTIONS.map(() => 2))).toThrow();
  });
});

describe("personalities", () => {
  it("8가지 성향 모두 결과 다섯 요소를 갖고, 궁합 상대가 실제 성향이다", () => {
    for (const code of TYPE_CODES) {
      const p = PERSONALITIES[code];
      expect(p.name).not.toBe("");
      expect(p.traits.length).toBeGreaterThan(0);
      expect(TYPE_CODES).toContain(p.bestMatch);
      expect(TYPE_CODES).toContain(p.hardMatch);
      expect(p.hardTip).not.toBe("");
      expect(p.bestMatch).not.toBe(code);
      expect(p.hardMatch).not.toBe(code);
    }
  });
});
