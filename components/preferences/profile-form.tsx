"use client";

import { ChevronDown } from "lucide-react";
import { useState, useSyncExternalStore, useTransition } from "react";
import { savePreferencesAction, setThemeAction } from "@/app/(app)/actions";
import { attempt } from "@/lib/attempt";
import { Alert } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { Field } from "@/components/ui/field";
import { ALLERGENS, COOKING_LEVELS, DIETS, EQUIPMENT, MEALS, THEMES } from "@/lib/preferences/options";
import { useResetOnHide } from "@/lib/hooks/use-reset-on-hide";
import { useServerUpdate } from "@/lib/hooks/use-server-update";
import { applyTheme, onThemeChange, savedTheme } from "@/lib/theme";
import { changedFields } from "@/lib/preferences/changed-fields";
import type { PreferencesInput } from "@/lib/validators/preferences";
import { AllergySection, DietSection, EquipmentSection, LevelSection, MealsSection, ThemeSection } from "./sections";

export function ProfileForm({ initial }: { initial: PreferencesInput }) {
  const [dirty, setDirty] = useState(false);
  const [value, setValue] = useState(initial);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<{ tone: "success" | "error"; text: string } | null>(null);
  const [pending, startTransition] = useTransition();
  useResetOnHide(setStatus, null);
  // Só o que mudou no servidor é trocado; o que a pessoa editou e não salvou fica.
  // Sem isto, salvar depois de revogar o consentimento gravaria as alergias de novo.
  useServerUpdate(initial, pending, (fresh, old) => setValue((v) => ({ ...v, ...changedFields(old, fresh) })));
  const onChange = (patch: Partial<PreferencesInput>) => {
    setValue((v) => ({ ...v, ...patch }));
    setDirty(true);
    setStatus(null);
  };
  // O tema vale na hora e pode mudar pelo botão do cabeçalho: a fonte é o aparelho, não o formulário.
  const theme = useSyncExternalStore(onThemeChange, savedTheme, () => null) ?? value.theme;
  const props = { value, onChange, errors };

  return (
    <form
      className="space-y-3"
      onSubmit={(e) => {
        e.preventDefault();
        startTransition(async () => {
          const result = await attempt(() => savePreferencesAction({ ...value, theme }));
          if (result.ok) setDirty(false);
          setErrors(result.ok ? {} : ("fieldErrors" in result && result.fieldErrors) || {});
          setStatus(result.ok ? { tone: "success", text: "Tudo salvo!" } : { tone: "error", text: result.error });
        });
      }}
    >
      <Section title="Nome" now={value.displayName ?? "Não informado"} error={errors.displayName}>
        <Field
          label="Como prefere ser chamado?"
          maxLength={40}
          value={value.displayName ?? ""}
          onChange={(e) => onChange({ displayName: e.target.value || null })}
          error={errors.displayName}
        />
      </Section>
      <Section title="Nível na cozinha" now={labels(COOKING_LEVELS, [value.cookingLevel])}>
        <LevelSection {...props} />
      </Section>
      <Section
        title="Refeições"
        now={labels(
          MEALS,
          value.meals.map((m) => m.code),
        )}
        error={errors.meals}
      >
        <MealsSection {...props} />
      </Section>
      <Section
        title="Dieta e metas"
        now={labels(DIETS, value.dietTags) || "Sem restrição"}
        error={errors.dietTags ?? errors.kcalTarget ?? errors.proteinTargetG}
      >
        <DietSection {...props} />
      </Section>
      <Section
        title="Alergias"
        now={labels(ALLERGENS, value.allergens) || "Nenhuma informada"}
        error={errors.allergens ?? errors.healthConsent}
      >
        <AllergySection {...props} />
      </Section>
      <Section title="Equipamentos" now={labels(EQUIPMENT, value.equipment) || "Nenhum marcado"}>
        <EquipmentSection {...props} />
      </Section>
      <Section title="Tema" now={labels(THEMES, [theme])}>
        <ThemeSection
          value={{ ...value, theme }}
          onChange={(patch) => {
            if (!patch.theme) return;
            applyTheme(patch.theme);
            void setThemeAction(patch.theme).catch(() => {});
          }}
        />
      </Section>
      {dirty || status ? (
        <div className="sticky bottom-20 z-10 flex flex-wrap items-center justify-end gap-3 rounded-card border-2 border-line bg-bg p-3 sm:bottom-4">
          {status ? (
            <Alert tone={status.tone} className="flex-1">
              {status.text}
            </Alert>
          ) : null}
          {dirty ? (
            <Button type="submit" size="lg" disabled={pending}>
              {pending ? "Salvando…" : "Salvar alterações"}
            </Button>
          ) : null}
        </div>
      ) : null}
    </form>
  );
}

const labels = (options: readonly { code: string; label: string }[], codes: readonly string[]) =>
  options
    .filter((o) => codes.includes(o.code))
    .map((o) => o.label)
    .join(", ");

/** Seção recolhida, com o valor atual à vista: o perfil inteiro cabe numa tela. Com erro, abre sozinha. */
function Section({
  title,
  now,
  error,
  children,
}: {
  title: string;
  now: string;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <details open={Boolean(error)} className="group rounded-card bg-surface cartoon">
      <summary className="flex min-h-16 cursor-pointer list-none items-center gap-3 rounded-card px-4 [&::-webkit-details-marker]:hidden">
        <span className="min-w-0 flex-1">
          <span className="block font-display text-lg leading-tight font-extrabold">{title}</span>
          <span className="block truncate text-sm text-muted">{now}</span>
        </span>
        <ChevronDown className="h-5 w-5 shrink-0 transition-transform group-open:rotate-180" aria-hidden />
      </summary>
      <div className="px-4 pt-2 pb-5">{children}</div>
    </details>
  );
}
