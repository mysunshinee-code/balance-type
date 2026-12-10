"use client";

import { ChevronLeftIcon } from "lucide-react";
import { useState } from "react";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress, ProgressLabel, ProgressValue } from "@/components/ui/progress";
import { QUESTIONS } from "@/lib/balance/questions";

export function Quiz({
  onComplete,
  submitting,
}: {
  onComplete: (answers: number[]) => void;
  submitting: boolean;
}) {
  const [answers, setAnswers] = useState<number[]>([]);
  const index = Math.min(answers.length, QUESTIONS.length - 1);
  const question = QUESTIONS[index];
  const done = answers.length === QUESTIONS.length;

  function choose(option: number) {
    if (done || submitting) return;
    const next = [...answers, option];
    setAnswers(next);
    if (next.length === QUESTIONS.length) onComplete(next);
  }

  return (
    <div className="flex flex-col gap-4">
      <Progress value={(answers.length / QUESTIONS.length) * 100}>
        <ProgressLabel>
          {done ? "결과 계산 중..." : `${index + 1}번째 질문`}
        </ProgressLabel>
        <ProgressValue>
          {() => `${answers.length} / ${QUESTIONS.length}`}
        </ProgressValue>
      </Progress>

      <Card>
        <CardHeader>
          <CardTitle className="text-xl font-semibold text-balance" role="heading" aria-level={2}>
            {question.prompt}
          </CardTitle>
        </CardHeader>
        <CardContent className="flex flex-col gap-3">
          {question.options.map((o, i) => (
            <Button
              key={o.label}
              type="button"
              variant="outline"
              size="lg"
              className="h-auto min-h-14 justify-start py-3 text-left text-base whitespace-normal"
              disabled={done || submitting}
              onClick={() => choose(i)}
            >
              {i === 0 ? "A. " : "B. "}
              {o.label}
            </Button>
          ))}
        </CardContent>
      </Card>

      <Button
        type="button"
        variant="ghost"
        className="self-start"
        disabled={answers.length === 0 || done || submitting}
        onClick={() => setAnswers(answers.slice(0, -1))}
      >
        <ChevronLeftIcon data-icon="inline-start" />
        이전 질문
      </Button>
    </div>
  );
}
