"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

import { Quiz } from "@/components/quiz";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { scoreAnswers } from "@/lib/balance/scoring";
import { PERSON_NAME_MAX, resultPath } from "@/lib/balance/share";

export default function Home() {
  const router = useRouter();
  const [name, setName] = useState("");
  const [started, setStarted] = useState(false);
  const [finished, setFinished] = useState(false);

  function finish(answers: number[]) {
    if (finished) return;
    setFinished(true);
    router.push(resultPath(name, scoreAnswers(answers)));
  }

  return (
    <>
      <section className="flex flex-col gap-2 pt-6">
        <h1 className="font-heading text-3xl font-semibold tracking-tight text-balance">
          {started ? "둘 중 하나만 고르세요" : "나는 무슨 타입이야?"}
        </h1>
        {!started && (
          <p className="text-lg text-muted-foreground">
            밸런스 게임 20문제로 나의 회사 생활 타입을 알아보고, 결과를 동료에게
            공유해 보세요.
          </p>
        )}
      </section>

      {!started ? (
        <Card>
          <CardHeader>
            <CardTitle>이름을 알려 주세요</CardTitle>
            <CardDescription>로그인은 없어요. 결과에 이 이름으로 나와요.</CardDescription>
          </CardHeader>
          <CardContent>
            <form
              className="flex flex-col gap-4"
              onSubmit={(e) => {
                e.preventDefault();
                if (name.trim()) setStarted(true);
              }}
            >
              <div className="flex flex-col gap-2">
                <Label htmlFor="person-name">이름</Label>
                <Input
                  id="person-name"
                  value={name}
                  maxLength={PERSON_NAME_MAX}
                  placeholder="예: 김민지"
                  onChange={(e) => setName(e.target.value)}
                />
              </div>
              <Button type="submit" size="lg" disabled={!name.trim()}>
                20문제 시작하기
              </Button>
            </form>
          </CardContent>
        </Card>
      ) : (
        <Quiz onComplete={finish} submitting={finished} />
      )}
    </>
  );
}
