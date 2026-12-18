import { ArrowRight, ChefHat, Repeat2, Sparkles, Timer } from "lucide-react";
import { FoodPattern } from "@/components/brand/food-pattern";
import { LogoMark } from "@/components/brand/logo";
import { ButtonLink } from "@/components/ui/button";
import { BRAND } from "@/lib/brand";

const STEPS = [
  {
    verb: "Abre",
    text: "O app já sabe qual é a sua próxima refeição e mostra só 3 sugestões. Nada de catálogo infinito.",
  },
  {
    verb: "Decide",
    text: "Gostou de uma? Toca. Na dúvida, aperta “Decide pra mim” e o Dedê escolhe por você.",
  },
  {
    verb: "Cozinha",
    text: "Passo a passo com timers, tela sempre acesa e explicação de cada técnica, no seu ritmo.",
  },
] as const;

const FEATURES = [
  {
    Icon: Repeat2,
    title: "Falta ingrediente? A gente troca.",
    text: "Sem creme de leite? O app sugere a troca certa, na proporção certa. Trocar de prato só em último caso.",
  },
  {
    Icon: ChefHat,
    title: "Do “nunca fritei um ovo” ao chef",
    text: "Modo Iniciante explica tudo. Modo Já cozinho mostra só o essencial. Você escolhe.",
  },
  {
    Icon: Timer,
    title: "Porções que batem de verdade",
    text: "Mudou de 2 para 5 pessoas? Receita, lista de compras e nutrição mudam juntas.",
  },
  {
    Icon: Sparkles,
    title: "Receitas curadas, não infinitas",
    text: "Clássicos e pratos simples-mas-caprichados, com técnica, tempero explicado e um toque que impressiona.",
  },
] as const;

export default function HomePage() {
  return (
    <main>
      {/* Hero */}
      <section className="relative overflow-hidden border-b-2 border-ink">
        <FoodPattern className="[mask-image:linear-gradient(to_right,transparent_0%,transparent_45%,black_75%)] text-ink opacity-[var(--pattern-opacity)] max-md:[mask-image:linear-gradient(to_bottom,transparent_0%,transparent_55%,black_80%)]" />
        <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-4 py-16 sm:px-6 md:grid-cols-[1.2fr_1fr] md:py-24">
          <div>
            <p className="inline-flex items-center gap-2 rounded-full border-2 border-ink bg-accent px-3 py-1 font-display text-sm font-bold text-[#2B2118] shadow-cartoon-sm">
              {BRAND.promise}
            </p>
            <h1 className="mt-5 font-display text-5xl font-extrabold tracking-tight text-ink sm:text-6xl">
              {BRAND.tagline.split(",")[0]}, <span className="text-primary">{BRAND.tagline.split(",")[1]?.trim()}</span>
            </h1>
            <p className="mt-5 max-w-xl text-lg leading-relaxed text-muted">{BRAND.description}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <ButtonLink href="/cadastrar" size="lg">
                Começar grátis <ArrowRight className="h-5 w-5" aria-hidden />
              </ButtonLink>
              <ButtonLink href="/entrar" size="lg" variant="outline">
                Já tenho conta
              </ButtonLink>
            </div>
          </div>
          <div className="relative mx-auto w-full max-w-sm">
            <div className="rotate-2 rounded-[32px] border-2 border-ink bg-surface p-8 shadow-cartoon-lg">
              <LogoMark className="mx-auto h-40 w-40" animated title={`${BRAND.mascot}, o mascote do DecideYou`} />
              <p className="mt-4 text-center font-display text-2xl font-extrabold">“Hoje tem o quê?”</p>
              <p className="mt-1 text-center text-muted">Deixa comigo. Eu decido em 1 toque.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Como funciona */}
      <section aria-labelledby="como" className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <h2 id="como" className="font-display text-4xl font-extrabold tracking-tight">
          Como funciona
        </h2>
        <ol className="mt-8 grid gap-6 md:grid-cols-3">
          {STEPS.map((s, i) => (
            <li key={s.verb} className="cartoon rounded-card bg-surface p-6">
              <span className="grid h-10 w-10 place-items-center rounded-full border-2 border-ink bg-primary font-display text-lg font-extrabold text-primary-ink">
                {i + 1}
              </span>
              <h3 className="mt-4 font-display text-2xl font-extrabold">{s.verb}</h3>
              <p className="mt-2 text-muted">{s.text}</p>
            </li>
          ))}
        </ol>
      </section>

      {/* Diferenciais */}
      <section aria-labelledby="dif" className="border-y-2 border-ink bg-surface-2">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
          <h2 id="dif" className="font-display text-4xl font-extrabold tracking-tight">
            Feito para quem não quer perder tempo decidindo
          </h2>
          <div className="mt-8 grid gap-6 sm:grid-cols-2">
            {FEATURES.map(({ Icon, title, text }) => (
              <article key={title} className="cartoon rounded-card bg-surface p-6">
                <Icon className="h-8 w-8 text-secondary" aria-hidden />
                <h3 className="mt-3 font-display text-xl font-extrabold">{title}</h3>
                <p className="mt-2 text-muted">{text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="mx-auto max-w-6xl px-4 py-20 text-center sm:px-6">
        <h2 className="font-display text-4xl font-extrabold tracking-tight">Hoje você não precisa pensar no jantar.</h2>
        <p className="mt-3 text-lg text-muted">Crie sua conta e receba as 3 primeiras sugestões em segundos.</p>
        <ButtonLink href="/cadastrar" size="lg" className="mt-8">
          Quero decidir agora <ArrowRight className="h-5 w-5" aria-hidden />
        </ButtonLink>
      </section>
    </main>
  );
}
