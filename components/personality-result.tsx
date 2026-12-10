import { HeartHandshakeIcon, LightbulbIcon, ZapIcon } from "lucide-react";

import { TypeIllustration } from "@/components/type-illustration";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { PERSONALITIES, type TypeCode } from "@/lib/balance/types";

export function PersonalityResult({
  typeCode,
  name,
}: {
  typeCode: TypeCode;
  name: string;
}) {
  const p = PERSONALITIES[typeCode];
  const best = PERSONALITIES[p.bestMatch];
  const hard = PERSONALITIES[p.hardMatch];

  return (
    <div className="flex flex-col gap-4">
      <Card>
        <TypeIllustration code={p.code} name={p.name} size={200} className="mx-auto" />
        <CardHeader>
          <CardDescription>{name}님의 밸런스 타입은</CardDescription>
          <CardTitle className="text-2xl font-semibold" role="heading" aria-level={2}>
            <span aria-hidden="true">{p.emoji}</span> {p.name}
          </CardTitle>
          <p className="text-muted-foreground">{p.tagline}</p>
        </CardHeader>
        <CardContent>
          <ul className="flex list-disc flex-col gap-1.5 pl-5">
            {p.traits.map((t) => (
              <li key={t}>{t}</li>
            ))}
          </ul>
        </CardContent>
      </Card>

      <Card size="sm">
        <CardHeader>
          <CardDescription className="flex items-center gap-1.5">
            <HeartHandshakeIcon className="size-4" /> 잘 어울리는 타입
          </CardDescription>
          <CardTitle className="flex items-center gap-2">
            <TypeIllustration code={best.code} name={best.name} size={48} />
            {best.name}
          </CardTitle>
        </CardHeader>
        <CardContent>
          <p>{p.bestReason}</p>
        </CardContent>
      </Card>

      <Card size="sm">
        <CardHeader>
          <CardDescription className="flex items-center gap-1.5">
            <ZapIcon className="size-4" /> 어울리기 어려운 타입
          </CardDescription>
          <CardTitle className="flex items-center gap-2">
            <TypeIllustration code={hard.code} name={hard.name} size={48} />
            {hard.name}
          </CardTitle>
        </CardHeader>
        <CardContent className="flex flex-col gap-3">
          <p>{p.hardReason}</p>
          <div className="flex gap-2 rounded-lg bg-muted p-3">
            <LightbulbIcon className="mt-0.5 size-4 shrink-0" />
            <p>
              <span className="font-medium">이렇게 대해 보세요. </span>
              {p.hardTip}
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
