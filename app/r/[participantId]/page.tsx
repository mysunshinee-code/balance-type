import Link from "next/link";
import { notFound } from "next/navigation";

import { PersonalityResult } from "@/components/personality-result";
import { buttonVariants } from "@/components/ui/button";
import { getPublicResult } from "@/lib/balance/api";

// 개인 결과 공유 페이지: 그 사람의 성향과 팀 이름만 보여 준다. 팀 전체 결과는 없다.
export default async function SharedResultPage({
  params,
}: PageProps<"/r/[participantId]">) {
  const { participantId } = await params;
  const result = await getPublicResult(participantId);
  if (!result) notFound();

  return (
    <>
      <section className="flex flex-col gap-1 pt-6">
        <p className="text-sm text-muted-foreground">{result.teamName} 팀</p>
        <h1 className="font-heading text-2xl font-semibold tracking-tight">
          {result.name}님의 밸런스 타입
        </h1>
      </section>
      <PersonalityResult typeCode={result.typeCode} name={result.name} />
      <Link href="/" className={buttonVariants({ size: "lg" })}>
        우리 팀도 해 보기
      </Link>
    </>
  );
}
