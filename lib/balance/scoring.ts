import { QUESTIONS } from "./questions";
import type { Axis, Side, TypeCode } from "./types";

const AXIS_SIDES: Record<Axis, [Side, Side]> = {
  work: ["L", "W"],
  social: ["S", "G"],
  plan: ["P", "I"],
};

const AXIS_ORDER: Axis[] = ["work", "social", "plan"];

// answers[i]는 i번째 문제에서 고른 선택지 번호(0 또는 1)다.
export function scoreAnswers(answers: readonly number[]): TypeCode {
  if (answers.length !== QUESTIONS.length) {
    throw new Error(`answers must have ${QUESTIONS.length} items`);
  }
  if (answers.some((a) => a !== 0 && a !== 1)) {
    throw new Error("each answer must be 0 or 1");
  }

  const letters = AXIS_ORDER.map((axis) => {
    const [first, second] = AXIS_SIDES[axis];
    let firstCount = 0;
    let secondCount = 0;
    let lastSide: Side = first;
    QUESTIONS.forEach((q, i) => {
      if (q.axis !== axis) return;
      const side = q.options[answers[i]].side;
      if (side === first) firstCount += 1;
      else secondCount += 1;
      lastSide = side;
    });
    if (firstCount === secondCount) return lastSide;
    return firstCount > secondCount ? first : second;
  });

  return letters.join("") as TypeCode;
}
