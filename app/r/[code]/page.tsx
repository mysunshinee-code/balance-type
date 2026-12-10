import Link from "next/link";
import { RotateCcwIcon } from "lucide-react";

import { CopyButton } from "@/components/copy-button";
import { PersonalityResult } from "@/components/personality-result";
import { buttonVariants } from "@/components/ui/button";
import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { parseShared } from "@/lib/balance/share";

// 결과 화면이자 공유 링크. 링크에 담긴 이름과 성향 코드만으로 결과를 보여 준다.
export default async function ResultPage({
  params,
  searchParams,
}: PageProps<"/r/[code]">) {
  const { code } = await params;
  const { name } = await searchParams;
  const result = parseShared(code, typeof name === "string" ? name : undefined);

  if (!result) {
    return (
      <Card className="mt-6">
        <CardHeader>
          <CardTitle>결과를 찾을 수 없어요</CardTitle>
          <CardDescription>링크가 잘못된 것 같아요. 직접 해 보는 건 어때요?</CardDescription>
        </CardHeader>
        <div className="px-(--card-spacing)">
          <Link href="/" className={buttonVariants({ size: "lg" })}>
            나도 해 보기
          </Link>
        </div>
      </Card>
    );
  }

  return (
    <>
      <section className="flex flex-col gap-1 pt-6">
        <h1 className="font-heading text-2xl font-semibold tracking-tight">
          결과가 나왔어요!
        </h1>
      </section>
      <PersonalityResult typeCode={result.typeCode} name={result.name} />
      <div className="flex flex-col gap-2 sm:flex-row">
        <CopyButton
          label="내 결과 공유"
          copiedMessage="결과 링크를 복사했어요. 동료에게 보내 보세요!"
        />
        <Link href="/" className={buttonVariants({ size: "lg", variant: "outline" })}>
          <RotateCcwIcon data-icon="inline-start" />
          나도 해 보기 / 다시 하기
        </Link>
      </div>
    </>
  );
}
