import Image from "next/image";
import Link from "next/link";
import { Logo } from "@/components/brand/logo";
import { BRAND } from "@/lib/brand";

/**
 * Painel das telas de entrada (só no desktop). Cores fixas: a foto é clara nos dois temas.
 * loading="lazy": o celular, que não mostra o painel, não baixa a foto.
 */
export function AuthHero() {
  return (
    <aside className="relative hidden overflow-hidden border-r-2 border-line bg-[#E9D2B4] text-[#3D3029] lg:block">
      <Image
        src="/images/marca/auth-hero.webp"
        alt=""
        fill
        loading="lazy"
        sizes="(min-width: 1024px) 52vw, 1px"
        className="object-cover object-bottom"
      />
      <div aria-hidden className="absolute inset-x-0 top-0 h-3/5 bg-gradient-to-b from-[#FFFAF3] via-[#FFFAF3]/85" />
      <div className="relative p-10 xl:p-14">
        <Link href="/" aria-label="DecideYou, página inicial" className="inline-block rounded-xl">
          <Logo markClassName="h-12 w-12" fixedColors />
        </Link>
        <div className="mt-8 max-w-lg">
          <p className="font-display text-lg font-bold text-[#8F3520]">{BRAND.promise}</p>
          <p className="mt-2 font-display text-5xl leading-[1.05] font-extrabold tracking-tight xl:text-6xl">
            {BRAND.tagline.split(",")[0]},{" "}
            <span className="whitespace-nowrap">{BRAND.tagline.split(",")[1]?.trim()}</span>
          </p>
        </div>
      </div>
    </aside>
  );
}
