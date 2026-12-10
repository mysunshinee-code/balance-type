import Image from "next/image";

import type { TypeCode } from "@/lib/balance/types";

// public/types/<code>.svg: 같은 캐릭터 틀에 성향별 소품만 바꾼 일러스트
export function TypeIllustration({
  code,
  name,
  size,
  className,
}: {
  code: TypeCode;
  name: string;
  size: number;
  className?: string;
}) {
  return (
    <Image
      src={`/types/${code}.svg`}
      alt={`${name} 캐릭터`}
      width={size}
      height={size}
      unoptimized
      className={className}
    />
  );
}
