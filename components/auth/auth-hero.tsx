import Link from "next/link";
import { Clock, ChefHat, Check } from "lucide-react";
import { FoodPattern } from "@/components/brand/food-pattern";
import { Logo, LogoMark } from "@/components/brand/logo";
import { BRAND } from "@/lib/brand";

/** Painel ilustrado das telas de entrada (só no desktop). */
export function AuthHero() {
  return (
    <aside className="relative hidden overflow-hidden border-r-2 border-[#2B2118] bg-[#C93A17] text-[#FFF8EE] lg:flex lg:flex-col">
      <FoodPattern className="text-[#FFF8EE] opacity-[0.14]" />
      {/* manchas de cor */}
      <div aria-hidden className="absolute -top-24 -right-24 h-80 w-80 rounded-full bg-[#F2542D]" />
      <div aria-hidden className="absolute -bottom-32 -left-20 h-96 w-96 rounded-full bg-[#A92F12]" />

      <div className="relative z-10 flex flex-1 flex-col justify-between p-10 xl:p-14">
        <Link href="/" aria-label="DecideYou, página inicial" className="w-fit rounded-xl">
          <span className="inline-flex items-center gap-2.5 rounded-full border-2 border-[#2B2118] bg-[#FFF8EE] py-1.5 pr-4 pl-1.5 shadow-[4px_4px_0_0_#2B2118]">
            <Logo markClassName="h-10 w-10" fixedColors />
          </span>
        </Link>

        <div className="max-w-lg">
          <p className="inline-flex rounded-full border-2 border-[#2B2118] bg-[#FFC145] px-3 py-1 font-display text-sm font-bold text-[#2B2118] shadow-[3px_3px_0_0_#2B2118]">
            {BRAND.promise}
          </p>
          <h2 className="mt-4 font-display text-5xl font-extrabold tracking-tight xl:text-6xl">{BRAND.tagline}</h2>
          <p className="mt-5 text-lg leading-relaxed text-[#FFF8EE]">
            Três sugestões, um toque e o jantar está decidido. Com o que você já tem na geladeira.
          </p>
        </div>

        <div className="relative h-72" aria-hidden>
          <div className="animate-float absolute top-0 left-0 w-64 rotate-[-4deg] [--r:-4deg]">
            <TeaserCard title="Strogonoff de frango" time="30 min" badge="Você tem tudo" tone="ok" />
          </div>
          <div className="animate-float absolute top-24 left-48 w-64 [--r:3deg] [animation-delay:1.2s]">
            <TeaserCard title="Ovos mexidos cremosos" time="10 min" badge="Falta 1 item" tone="warn" />
          </div>
          <div className="absolute right-2 bottom-0 xl:right-10">
            <div className="rounded-[28px] border-2 border-[#2B2118] bg-[#FFF8EE] p-3 shadow-[6px_6px_0_0_#2B2118]">
              <LogoMark className="h-24 w-24" animated />
            </div>
            <p className="mt-3 text-center font-display text-sm font-bold">Oi, eu sou o {BRAND.mascot}!</p>
          </div>
        </div>
      </div>
    </aside>
  );
}

function TeaserCard({ title, time, badge, tone }: { title: string; time: string; badge: string; tone: "ok" | "warn" }) {
  return (
    <div className="rounded-2xl border-2 border-[#2B2118] bg-white p-4 text-[#2B2118] shadow-[4px_4px_0_0_#2B2118]">
      <p className="font-display text-lg leading-tight font-extrabold">{title}</p>
      <div className="mt-2 flex items-center gap-3 text-sm font-semibold text-[#6B5D51]">
        <span className="inline-flex items-center gap-1">
          <Clock className="h-4 w-4" /> {time}
        </span>
        <span className="inline-flex items-center gap-1">
          <ChefHat className="h-4 w-4" /> Fácil
        </span>
      </div>
      <span
        className={
          "mt-3 inline-flex items-center gap-1 rounded-full border-2 border-[#2B2118] px-2.5 py-0.5 text-xs font-bold " +
          (tone === "ok" ? "bg-[#2E7D32] text-white" : "bg-[#FFC145] text-[#2B2118]")
        }
      >
        <Check className="h-3.5 w-3.5" /> {badge}
      </span>
    </div>
  );
}
