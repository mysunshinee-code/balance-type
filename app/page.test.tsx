import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { expect, test, vi } from "vitest";

vi.mock("@/lib/balance/api", async (orig) => ({
  ...(await orig<typeof import("@/lib/balance/api")>()),
  createTeam: vi.fn(async () => "11111111-2222-3333-4444-555555555555"),
}));

import Home from "@/app/page";
import { createTeam } from "@/lib/balance/api";

test("팀 이름이 비어 있으면 링크를 만들 수 없다", () => {
  render(<Home />);
  expect(screen.getByRole("heading", { level: 1 })).toBeInTheDocument();
  expect(screen.getByRole("button", { name: /팀 링크 만들기/ })).toBeDisabled();

  fireEvent.change(screen.getByLabelText("팀 이름"), { target: { value: "   " } });
  expect(screen.getByRole("button", { name: /팀 링크 만들기/ })).toBeDisabled();
});

test("팀 이름을 적고 만들면 그 팀 전용 링크와 복사 버튼이 보인다", async () => {
  render(<Home />);
  fireEvent.change(screen.getByLabelText("팀 이름"), { target: { value: "  개발2팀 " } });
  fireEvent.click(screen.getByRole("button", { name: /팀 링크 만들기/ }));

  await waitFor(() =>
    expect(
      screen.getByText(/\/t\/11111111-2222-3333-4444-555555555555$/),
    ).toBeInTheDocument(),
  );
  expect(createTeam).toHaveBeenCalledWith("개발2팀");
  expect(screen.getByRole("button", { name: /링크 복사/ })).toBeInTheDocument();
  expect(screen.getByRole("link", { name: /나도 바로 하기/ })).toHaveAttribute(
    "href",
    "/t/11111111-2222-3333-4444-555555555555",
  );
});
