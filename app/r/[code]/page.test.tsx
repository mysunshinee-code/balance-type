import { render, screen } from "@testing-library/react";
import { expect, test } from "vitest";

import ResultPage from "@/app/r/[code]/page";

async function renderResult(code: string, name?: string) {
  const ui = await ResultPage({
    params: Promise.resolve({ code }),
    searchParams: Promise.resolve(name ? { name } : {}),
  } as PageProps<"/r/[code]">);
  render(ui);
}

test("공유 링크를 열면 같은 이름과 성향, 그림과 다섯 요소가 보인다", async () => {
  await renderResult("LGI", "민지");
  expect(screen.getByText("민지님의 밸런스 타입은")).toBeInTheDocument();
  expect(screen.getByText(/점심 메뉴 결정 요정/, { selector: "[data-slot=card-title]" })).toBeInTheDocument();
  expect(screen.getAllByRole("img", { name: /캐릭터$/ })).toHaveLength(3);
  expect(screen.getByText("잘 어울리는 타입")).toBeInTheDocument();
  expect(screen.getByText("어울리기 어려운 타입")).toBeInTheDocument();
  expect(screen.getByText("이렇게 대해 보세요.")).toBeInTheDocument();
  expect(screen.getByRole("button", { name: /내 결과 공유/ })).toBeInTheDocument();
});

test("성향 코드가 잘못된 링크는 결과 대신 안내와 '나도 해 보기'를 보여 준다", async () => {
  await renderResult("XYZ", "민지");
  expect(screen.getByText("결과를 찾을 수 없어요")).toBeInTheDocument();
  expect(screen.getByRole("link", { name: "나도 해 보기" })).toHaveAttribute("href", "/");
  expect(screen.queryByText("잘 어울리는 타입")).not.toBeInTheDocument();
});
