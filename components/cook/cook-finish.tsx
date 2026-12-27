"use client";

import { Star } from "lucide-react";
import { useState } from "react";
import { LogoMark } from "@/components/brand/logo";
import { Alert } from "@/components/ui/alert";
import { Button, ButtonLink } from "@/components/ui/button";
import { Chip } from "@/components/ui/chip";
import { control } from "@/components/ui/control";
import type { RecipeIngredientView } from "@/lib/catalog/queries";
import { sendReport } from "@/lib/kitchen/outbox";
import type { SwapInfo } from "@/lib/kitchen/swaps";
import { labelOf, MEALS, type MealCode } from "@/lib/preferences/options";
import { cn } from "@/lib/utils";

const RATINGS = ["Ruim", "Mais ou menos", "Bom", "Muito bom", "Incrível"];

export function CookFinish({
  recipe,
  account,
  userId,
  diaryMeal,
  servings,
  swaps,
  pantryItems,
  onBack,
  onDone,
}: {
  recipe: { id: string; items: RecipeIngredientView[]; platingTip: string | null };
  /** A sessão ainda está sendo lida, ou não deu para ler: convidar a criar conta seria engano. */
  account: "checking" | "ready" | "failed";
  userId: string | null;
  diaryMeal: MealCode | null;
  servings: number;
  swaps: Record<string, SwapInfo>;
  pantryItems: RecipeIngredientView[];
  onBack: () => void;
  onDone: () => void;
}) {
  // Um id por conclusão: salvar duas vezes ou reenviar da fila não duplica o histórico.
  const [id] = useState(() => crypto.randomUUID());
  const [rating, setRating] = useState<number | null>(null);
  const [again, setAgain] = useState<boolean | null>(null);
  const [notes, setNotes] = useState("");
  const [usedUp, setUsedUp] = useState<string[]>([]);
  // Desligado até a pessoa pedir: cozinhar não quer dizer que ela comeu, nem quanto.
  const [portions, setPortions] = useState(0);
  const [status, setStatus] = useState<"idle" | "saving" | "sent" | "queued" | "failed">("idle");

  async function save() {
    if (!userId) return;
    setStatus("saving");
    const result = await sendReport({
      id,
      userId,
      recipeId: recipe.id,
      cookedAt: new Date().toISOString(),
      servings,
      rating,
      wouldRepeat: again,
      notes: notes.trim(),
      substitutions: Object.entries(swaps).map(([lineId, swap]) => ({
        from: recipe.items.find((i) => i.id === lineId)?.name ?? "",
        to: swap.name,
      })),
      usedUp,
      diary: diaryMeal && portions ? { meal: diaryMeal, portions } : null,
    });
    setStatus(result);
    if (result !== "failed") onDone();
  }

  const done = status === "sent" || status === "queued";
  const pantry = [...new Map(pantryItems.map((i) => [i.ingredientId, i.name])).entries()];

  return (
    <div className="space-y-6">
      <div className="text-center">
        <LogoMark className="mx-auto h-24 w-24 motion-safe:animate-bounce motion-safe:[animation-iteration-count:3]" />
        <h1 className="mt-4 font-display text-4xl font-extrabold">Prato pronto!</h1>
        {recipe.platingTip ? <p className="mt-2 text-lg">{recipe.platingTip}</p> : null}
      </div>

      {done ? (
        <div className="space-y-4">
          <Alert tone={status === "sent" ? "success" : "info"}>
            {status === "sent"
              ? "Anotado no seu histórico. Bom apetite!"
              : "Sem conexão agora. Guardei neste aparelho e envio quando a internet voltar e você abrir o app."}
          </Alert>
          <ButtonLink href="/hoje" block size="lg">
            Voltar para Hoje
          </ButtonLink>
        </div>
      ) : account !== "ready" ? (
        <Alert tone={account === "failed" ? "error" : "info"}>
          {account === "failed"
            ? "Não consegui abrir sua conta para salvar no histórico. Recarregue a página: seu preparo está guardado neste aparelho."
            : "Abrindo sua conta para salvar no histórico…"}
        </Alert>
      ) : !userId ? (
        <div className="space-y-4 rounded-card bg-surface p-5 text-center cartoon">
          <p className="text-lg">Crie uma conta para guardar seu histórico e receber sugestões do seu gosto.</p>
          <ButtonLink href="/cadastrar" block size="lg" onClick={onDone}>
            Criar conta
          </ButtonLink>
        </div>
      ) : (
        <div className="space-y-6 rounded-card bg-surface p-5 cartoon">
          <fieldset>
            <legend className="font-display text-xl font-extrabold">Como ficou?</legend>
            <div className="mt-2 flex gap-1">
              {RATINGS.map((label, i) => (
                <label
                  key={label}
                  className="relative grid h-12 w-12 cursor-pointer place-items-center rounded-full has-[:focus-visible]:outline-3 has-[:focus-visible]:outline-accent"
                >
                  <input
                    type="radio"
                    name="rating"
                    className="sr-only"
                    checked={rating === i + 1}
                    onChange={() => setRating(i + 1)}
                  />
                  <span className="sr-only">
                    {i + 1} de 5: {label}
                  </span>
                  <Star className={cn("h-9 w-9", i < (rating ?? 0) && "fill-accent")} aria-hidden />
                </label>
              ))}
            </div>
            <p className="min-h-6 font-bold">{rating ? RATINGS[rating - 1] : ""}</p>
          </fieldset>

          <fieldset>
            <legend className="mb-2 font-display text-xl font-extrabold">Faria de novo?</legend>
            <div className="flex gap-2">
              {([true, false] as const).map((v) => (
                <Chip key={String(v)} on={again === v} onClick={() => setAgain(again === v ? null : v)}>
                  {v ? "Sim" : "Não"}
                </Chip>
              ))}
            </div>
          </fieldset>

          {pantry.length ? (
            <fieldset>
              <legend className="font-display text-xl font-extrabold">Acabou algum ingrediente?</legend>
              <p className="mb-2 text-sm text-muted">O que você marcar sai da sua despensa.</p>
              <div className="flex flex-wrap gap-2">
                {pantry.map(([ingredientId, name]) => {
                  const on = usedUp.includes(ingredientId);
                  return (
                    <Chip
                      key={ingredientId}
                      on={on}
                      onClick={() =>
                        setUsedUp((l) => (on ? l.filter((x) => x !== ingredientId) : [...l, ingredientId]))
                      }
                    >
                      {name}
                    </Chip>
                  );
                })}
              </div>
            </fieldset>
          ) : null}

          {diaryMeal ? (
            <fieldset>
              <legend className="font-display text-xl font-extrabold">Anotar no diário de metas?</legend>
              <p className="mb-2 text-sm text-muted">
                Quantas porções você comeu ({labelOf(MEALS, diaryMeal).toLowerCase()}).
              </p>
              <div className="flex flex-wrap gap-2">
                {[0, 0.5, 1, 1.5, 2].map((n) => (
                  <Chip key={n} on={portions === n} onClick={() => setPortions(n)}>
                    {n ? String(n).replace(".", ",") : "Não anotar"}
                  </Chip>
                ))}
              </div>
            </fieldset>
          ) : null}

          <label className="block">
            <span className="font-display text-xl font-extrabold">Anotação</span>
            <textarea
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              maxLength={500}
              rows={3}
              placeholder="Ex.: pôr menos sal da próxima vez"
              className={cn(control, "mt-2")}
            />
          </label>

          {status === "failed" ? (
            <Alert tone="error">
              Não consegui salvar este registro. Confira a internet e tente de novo. Se continuar, a receita pode ter
              saído do ar.
            </Alert>
          ) : null}
          <Button block size="lg" onClick={save} disabled={status === "saving"}>
            {status === "saving" ? "Salvando…" : "Salvar no histórico"}
          </Button>
          <div className="flex flex-wrap justify-between gap-2">
            <Button variant="ghost" size="sm" onClick={onBack}>
              Voltar ao último passo
            </Button>
            <ButtonLink href="/hoje" variant="ghost" size="sm" onClick={onDone}>
              Sair sem salvar
            </ButtonLink>
          </div>
        </div>
      )}
    </div>
  );
}
