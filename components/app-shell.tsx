import Link from "next/link";

export function AppShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex flex-1 flex-col">
      <header className="mx-auto flex w-full max-w-xl items-center px-4 py-4">
        <Link href="/" className="font-heading text-lg font-semibold">
          ⚖️ 밸런스 타입
        </Link>
      </header>
      <main className="mx-auto flex w-full max-w-xl flex-1 flex-col gap-6 px-4 pb-16">
        {children}
      </main>
    </div>
  );
}
