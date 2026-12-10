import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { afterEach, beforeEach, expect, test, vi } from "vitest";

const TEAM = "11111111-2222-3333-4444-555555555555";
const ME = "aaaaaaaa-bbbb-cccc-dddd-eeeeeeeeeeee";

vi.mock("@/lib/balance/api", async (orig) => ({
  ...(await orig<typeof import("@/lib/balance/api")>()),
  getTeamName: vi.fn(async () => "개발2팀"),
  submitResult: vi.fn(async () => ME),
  getTeamResults: vi.fn(async () => [
    { participantId: ME, name: "민지", typeCode: "LSP" },
    { participantId: "ffffffff-0000-0000-0000-000000000000", name: "준호", typeCode: "WGI" },
  ]),
}));

import { TeamPlay } from "@/components/team-play";
import { getTeamResults, submitResult } from "@/lib/balance/api";
import { QUESTIONS } from "@/lib/balance/questions";

beforeEach(() => window.localStorage.clear());
afterEach(() => vi.clearAllMocks());

function answerAll(pick: 0 | 1 = 0) {
  for (let i = 0; i < QUESTIONS.length; i++) {
    const buttons = screen.getAllByRole("button", { name: pick === 0 ? /^A\./ : /^B\./ });
    fireEvent.click(buttons[0]);
  }
}

async function startWithName(name: string) {
  render(<TeamPlay teamId={TEAM} />);
  await screen.findByLabelText("이름");
  fireEvent.change(screen.getByLabelText("이름"), { target: { value: name } });
  fireEvent.click(screen.getByRole("button", { name: "20문제 시작하기" }));
}

test("이름 없이는 문제를 시작할 수 없고, 다 답하기 전에는 팀 결과를 부르지 않는다", async () => {
  render(<TeamPlay teamId={TEAM} />);
  await screen.findByLabelText("이름");
  expect(screen.getByRole("button", { name: "20문제 시작하기" })).toBeDisabled();

  fireEvent.change(screen.getByLabelText("이름"), { target: { value: "민지" } });
  fireEvent.click(screen.getByRole("button", { name: "20문제 시작하기" }));
  // 19문제까지만 답한다
  for (let i = 0; i < QUESTIONS.length - 1; i++) {
    fireEvent.click(screen.getAllByRole("button", { name: /^A\./ })[0]);
  }
  expect(screen.queryByText(/팀 전체 결과/)).not.toBeInTheDocument();
  expect(getTeamResults).not.toHaveBeenCalled();
  expect(submitResult).not.toHaveBeenCalled();
});

test("20문제를 다 답하면 내 성향 다섯 요소와 팀 전체 실명 결과가 보인다", async () => {
  await startWithName("민지");
  answerAll(0);

  expect(await screen.findByText("결과가 나왔어요!")).toBeInTheDocument();
  expect(submitResult).toHaveBeenCalledWith(
    expect.objectContaining({ teamId: TEAM, name: "민지", participantId: undefined }),
  );
  // 내 성향, 잘 어울리는 성향, 어려운 성향 캐릭터 이미지
  expect(screen.getAllByRole("img", { name: /캐릭터$/ })).toHaveLength(3);
  expect(screen.getByText("잘 어울리는 타입")).toBeInTheDocument();
  expect(screen.getByText("어울리기 어려운 타입")).toBeInTheDocument();
  expect(screen.getByText("이렇게 대해 보세요.")).toBeInTheDocument();
  expect(screen.getByRole("button", { name: /내 결과 공유/ })).toBeInTheDocument();

  expect(await screen.findByText(/개발2팀 팀 전체 결과/)).toBeInTheDocument();
  expect(await screen.findByText("준호")).toBeInTheDocument();
  expect(getTeamResults).toHaveBeenCalledWith(
    expect.objectContaining({ teamId: TEAM, participantId: ME }),
  );
});

test("같은 브라우저에서 다시 하면 이전 참여를 덮어쓴다", async () => {
  await startWithName("민지");
  answerAll(0);
  await screen.findByText("결과가 나왔어요!");
  const firstToken = vi.mocked(submitResult).mock.calls[0][0].token;

  fireEvent.click(screen.getByRole("button", { name: /다시 하기/ }));
  answerAll(1);
  await waitFor(() => expect(submitResult).toHaveBeenCalledTimes(2));
  expect(vi.mocked(submitResult).mock.calls[1][0]).toMatchObject({
    participantId: ME,
    token: firstToken,
  });
});

test("이미 참여한 브라우저로 팀 링크를 다시 열면 바로 결과가 보인다", async () => {
  window.localStorage.setItem(
    `balance-type:team:${TEAM}`,
    JSON.stringify({ participantId: ME, token: "t".repeat(32), name: "민지", typeCode: "WSP" }),
  );
  render(<TeamPlay teamId={TEAM} />);
  expect(await screen.findByText("결과가 나왔어요!")).toBeInTheDocument();
  expect(screen.getAllByText(/엑셀 수도승/).length).toBeGreaterThan(0);
});
