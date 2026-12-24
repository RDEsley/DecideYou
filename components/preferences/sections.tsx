"use client";

import { Check, ShieldAlert } from "lucide-react";
import { useId, type ReactNode } from "react";
import { cn } from "@/lib/utils";
import { ALLERGENS, COOKING_LEVELS, DIETS, EQUIPMENT, MEALS, THEMES } from "@/lib/preferences/options";
import type { PreferencesInput } from "@/lib/validators/preferences";

export type SectionProps = {
  value: PreferencesInput;
  onChange: (patch: Partial<PreferencesInput>) => void;
  errors?: Record<string, string>;
};

const chip =
  "inline-flex min-h-11 items-center gap-2 rounded-2xl border-2 border-line px-4 py-2 font-display font-bold " +
  "transition-[background-color,box-shadow] shadow-cartoon-sm has-[:focus-visible]:outline-3 " +
  "has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-accent cursor-pointer select-none";

/** Grupo de escolha (rádio ou checkbox) com visual de chip. Nativo = acessível por teclado. */
function ChoiceGroup<T extends string>({
  legend,
  description,
  type,
  options,
  selected,
  onToggle,
  error,
}: {
  legend: string;
  description?: ReactNode;
  type: "radio" | "checkbox";
  options: readonly { code: T; label: string; hint?: string }[];
  selected: readonly T[];
  onToggle: (code: T) => void;
  error?: string;
}) {
  const name = useId();
  return (
    <fieldset className="space-y-3">
      <legend className="font-display text-lg font-extrabold">{legend}</legend>
      {description ? <p className="-mt-1 text-sm text-muted">{description}</p> : null}
      <div className={cn("flex flex-wrap gap-2.5", options.some((o) => o.hint) && "grid gap-3 sm:grid-cols-3")}>
        {options.map((o) => {
          const on = selected.includes(o.code);
          return (
            <label
              key={o.code}
              className={cn(
                chip,
                o.hint && "flex-col items-start py-3",
                on ? "bg-accent text-accent-ink" : "bg-surface text-ink hover:bg-surface-2",
              )}
            >
              <input type={type} name={name} className="sr-only" checked={on} onChange={() => onToggle(o.code)} />
              <span className="flex items-center gap-2">
                {on ? <Check className="h-4 w-4" aria-hidden /> : null}
                {o.label}
              </span>
              {o.hint ? <span className="text-sm font-semibold opacity-80">{o.hint}</span> : null}
            </label>
          );
        })}
      </div>
      {error ? (
        <p className="text-sm font-semibold text-danger" role="alert">
          {error}
        </p>
      ) : null}
    </fieldset>
  );
}

const toggle = <T,>(list: readonly T[], item: T) =>
  list.includes(item) ? list.filter((x) => x !== item) : [...list, item];

export function LevelSection({ value, onChange }: SectionProps) {
  return (
    <ChoiceGroup
      legend="Como você se sai na cozinha?"
      description="Isso ajusta o tanto de explicação em cada receita. Dá para trocar depois."
      type="radio"
      options={COOKING_LEVELS}
      selected={[value.cookingLevel]}
      onToggle={(cookingLevel) => onChange({ cookingLevel })}
    />
  );
}

export function MealsSection({ value, onChange, errors }: SectionProps) {
  const byCode = new Map(value.meals.map((m) => [m.code, m]));
  return (
    <fieldset className="space-y-3">
      <legend className="font-display text-lg font-extrabold">Quais refeições você costuma fazer?</legend>
      <p className="-mt-1 text-sm text-muted">Com os horários, a tela Hoje já mostra a próxima refeição.</p>
      <ul className="space-y-2.5">
        {MEALS.map((meal) => {
          const current = byCode.get(meal.code);
          const on = Boolean(current);
          return (
            <li
              key={meal.code}
              className={cn(
                "flex items-center justify-between gap-2 rounded-2xl border-2 border-line px-3 py-1",
                on ? "bg-surface" : "bg-surface-2",
              )}
            >
              <label className="flex min-h-11 cursor-pointer items-center gap-3 font-display font-bold">
                <input
                  type="checkbox"
                  className="h-5 w-5 accent-[var(--brand)]"
                  checked={on}
                  onChange={() =>
                    onChange({
                      meals: on
                        ? value.meals.filter((m) => m.code !== meal.code)
                        : MEALS.filter((m) => m.code === meal.code || byCode.has(m.code)).map(
                            (m) => byCode.get(m.code) ?? { code: m.code, time: m.defaultTime },
                          ),
                    })
                  }
                />
                {meal.label}
              </label>
              {on ? (
                <label className="flex items-center gap-2 text-sm font-semibold text-muted">
                  <span className="max-sm:sr-only">por volta de</span>
                  <input
                    type="time"
                    className="rounded-xl border-2 border-line bg-surface px-2 py-1.5 font-semibold text-ink"
                    value={current?.time ?? ""}
                    aria-label={`Horário do ${meal.label.toLowerCase()}`}
                    onChange={(e) =>
                      onChange({
                        meals: value.meals.map((m) =>
                          m.code === meal.code ? { ...m, time: e.target.value || null } : m,
                        ),
                      })
                    }
                  />
                </label>
              ) : null}
            </li>
          );
        })}
      </ul>
      {errors?.meals ? (
        <p className="text-sm font-semibold text-danger" role="alert">
          {errors.meals}
        </p>
      ) : null}
    </fieldset>
  );
}

function NumberInput({
  label,
  unit,
  value,
  onChange,
  error,
}: {
  label: string;
  unit: string;
  value: number | null;
  onChange: (v: number | null) => void;
  error?: string;
}) {
  const id = useId();
  return (
    <div className="space-y-1.5">
      <label htmlFor={id} className="font-display text-sm font-bold">
        {label} <span className="font-semibold text-muted">(opcional)</span>
      </label>
      <div className="flex items-center gap-2">
        <input
          id={id}
          type="number"
          inputMode="numeric"
          className="w-36 rounded-2xl border-2 border-line bg-surface px-4 py-2.5 shadow-cartoon-sm aria-[invalid=true]:border-danger"
          value={value ?? ""}
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? `${id}-err` : undefined}
          onChange={(e) => onChange(e.target.value === "" ? null : Number(e.target.value))}
        />
        <span className="font-semibold text-muted">{unit}</span>
      </div>
      {error ? (
        <p id={`${id}-err`} className="text-sm font-semibold text-danger" role="alert">
          {error}
        </p>
      ) : null}
    </div>
  );
}

export function DietSection({ value, onChange, errors }: SectionProps) {
  return (
    <div className="space-y-6">
      <ChoiceGroup
        legend="Segue alguma dieta?"
        description="Opcional. Sem marcar nada, sugerimos de tudo."
        type="checkbox"
        options={DIETS}
        selected={value.dietTags}
        onToggle={(code) => onChange({ dietTags: toggle(value.dietTags, code) })}
      />
      <div className="space-y-3">
        <p className="font-display text-lg font-extrabold">Tem meta por dia?</p>
        <p className="-mt-1 text-sm text-muted">
          Se tiver, mostramos calorias e proteína das receitas e quanto falta no dia, sem julgamento.
        </p>
        <div className="flex flex-wrap gap-5">
          <NumberInput
            label="Calorias"
            unit="kcal"
            value={value.kcalTarget}
            onChange={(kcalTarget) => onChange({ kcalTarget })}
            error={errors?.kcalTarget}
          />
          <NumberInput
            label="Proteína"
            unit="g"
            value={value.proteinTargetG}
            onChange={(proteinTargetG) => onChange({ proteinTargetG })}
            error={errors?.proteinTargetG}
          />
        </div>
        <p className="text-xs text-muted">O DecideYou não substitui orientação de nutricionista ou médico.</p>
      </div>
    </div>
  );
}

export function AllergySection({ value, onChange, errors }: SectionProps) {
  const consentId = useId();
  return (
    <div className="space-y-5">
      <div className="rounded-2xl border-2 border-line bg-surface-2 p-4">
        <div className="flex gap-3">
          <ShieldAlert className="mt-0.5 h-5 w-5 shrink-0 text-brand" aria-hidden />
          <div className="space-y-2 text-sm">
            <p className="font-display text-base font-extrabold">Alergias são dado de saúde</p>
            <p>
              Pela LGPD, esse é um dado pessoal sensível. Só guardamos com a sua autorização, e só para{" "}
              <strong>esconder receitas que não são seguras para você</strong>. Não compartilhamos com ninguém. Você
              pode revogar quando quiser em Perfil › Privacidade, e aí apagamos esses dados.
            </p>
            <label htmlFor={consentId} className="flex min-h-11 cursor-pointer items-start gap-3 pt-1 font-semibold">
              <input
                id={consentId}
                type="checkbox"
                className="mt-0.5 h-5 w-5 shrink-0 accent-[var(--brand)]"
                checked={value.healthConsent}
                onChange={(e) =>
                  onChange(e.target.checked ? { healthConsent: true } : { healthConsent: false, allergens: [] })
                }
              />
              Autorizo o DecideYou a guardar minhas alergias para filtrar receitas.
            </label>
          </div>
        </div>
      </div>
      {value.healthConsent ? (
        <ChoiceGroup
          legend="Do que você precisa fugir?"
          type="checkbox"
          options={ALLERGENS}
          selected={value.allergens}
          onToggle={(code) => onChange({ allergens: toggle(value.allergens, code) })}
          error={errors?.healthConsent ?? errors?.allergens}
        />
      ) : (
        <p className="text-sm text-muted">Sem problema: o app funciona normalmente sem essa informação.</p>
      )}
      <p className="text-xs text-muted">Em caso de alergia grave, confira sempre o rótulo dos produtos.</p>
    </div>
  );
}

export function EquipmentSection({ value, onChange }: SectionProps) {
  return (
    <ChoiceGroup
      legend="O que tem na sua cozinha?"
      description="Só sugerimos receitas que dá para fazer com o que você tem."
      type="checkbox"
      options={EQUIPMENT}
      selected={value.equipment}
      onToggle={(code) => onChange({ equipment: toggle(value.equipment, code) })}
    />
  );
}

export function ThemeSection({ value, onChange }: SectionProps) {
  return (
    <ChoiceGroup
      legend="Tema"
      type="radio"
      options={THEMES}
      selected={[value.theme]}
      onToggle={(theme) => onChange({ theme })}
    />
  );
}
