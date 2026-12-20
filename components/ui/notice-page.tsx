import type { ReactNode } from "react";
import { LogoMark } from "@/components/brand/logo";

/** Tela cheia de aviso (404 e erro). */
export function NoticePage({ title, text, children }: { title: string; text: string; children: ReactNode }) {
  return (
    <main className="grid min-h-[70dvh] flex-1 place-items-center px-4 py-10">
      <div className="max-w-md space-y-4 text-center">
        <LogoMark className="mx-auto h-24 w-24" animated />
        <h1 className="font-display text-3xl font-extrabold">{title}</h1>
        <p className="text-lg text-muted">{text}</p>
        <div className="flex flex-wrap justify-center gap-3">{children}</div>
      </div>
    </main>
  );
}
