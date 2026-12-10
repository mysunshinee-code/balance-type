import { fireEvent, render, screen } from "@testing-library/react";
import { beforeEach, expect, test, vi } from "vitest";

const push = vi.fn();
vi.mock("next/navigation", () => ({ useRouter: () => ({ push }) }));

import Home from "@/app/page";
import { QUESTIONS } from "@/lib/balance/questions";
import { scoreAnswers } from "@/lib/balance/scoring";

beforeEach(() => push.mockClear());

function answerAll(count = QUESTIONS.length) {
  for (let i = 0; i < count; i++) {
    fireEvent.click(screen.getAllByRole("button", { name: /^A\./ })[0]);
  }
}

test("이름이 비어 있으면 시작할 수 없다", () => {
  render(<Home />);
  expect(screen.getByRole("heading", { level: 1 })).toBeInTheDocument();
  const start = screen.getByRole("button", { name: "20문제 시작하기" });
  expect(start).toBeDisabled();
  fireEvent.change(screen.getByLabelText("이름"), { target: { value: "   " } });
  expect(start).toBeDisabled();
});

test("20문제를 다 답하기 전에는 결과로 넘어가지 않는다", () => {
  render(<Home />);
  fireEvent.change(screen.getByLabelText("이름"), { target: { value: "민지" } });
  fireEvent.click(screen.getByRole("button", { name: "20문제 시작하기" }));
  answerAll(QUESTIONS.length - 1);
  expect(push).not.toHaveBeenCalled();
});

test("20문제를 다 답하면 이름과 성향이 담긴 결과 링크로 이동한다", () => {
  render(<Home />);
  fireEvent.change(screen.getByLabelText("이름"), { target: { value: " 민지 " } });
  fireEvent.click(screen.getByRole("button", { name: "20문제 시작하기" }));
  answerAll();
  const expected = scoreAnswers(QUESTIONS.map(() => 0));
  expect(push).toHaveBeenCalledTimes(1);
  expect(push).toHaveBeenCalledWith(`/r/${expected}?name=%EB%AF%BC%EC%A7%80`);
});
