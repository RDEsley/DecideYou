"use client";

import { ArrowLeft, ArrowRight } from "lucide-react";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState, useTransition, type ComponentType } from "react";
import { savePreferencesAction } from "@/app/(app)/actions";
import { attempt } from "@/lib/attempt";
import { LogoMark } from "@/components/brand/logo";
import { Alert } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { Field } from "@/components/ui/field";
import { BRAND } from "@/lib/brand";
import type { PreferencesInput } from "@/lib/validators/preferences";
import {
  AllergySection,
  DietSection,
  EquipmentSection,
  LevelSection,
  MealsSection,
  type SectionProps,
} from "./sections";

function WelcomeStep({ value, onChange, firstName }: SectionProps & { firstName: string }) {
  return (
    <div className="space-y-6 text-center">
      <LogoMark className="mx-auto h-24 w-24" animated />
      <div className="space-y-2">
        <h2 className="font-display text-3xl font-extrabold">
          Oi, {firstName}! Eu sou o {BRAND.mascot}.
        </h2>
        <p className="text-lg text-muted">{BRAND.promise} Em 1 minuto deixo o app com a sua cara.</p>
      </div>
      <div className="mx-auto max-w-sm text-left">
        <Field
          label="Como prefere ser chamado?"
          hint="Opcional. Usamos só na saudação."
          maxLength={40}
          autoComplete="nickname"
          value={value.displayName ?? ""}
          placeholder={firstName}
          onChange={(e) => onChange({ displayName: e.target.value || null })}
        />
      </div>
    </div>
  );
}

const STEPS = [
  { title: "Boas-vindas", Body: WelcomeStep, skippable: false },
  { title: "Nível", Body: LevelSection, skippable: true },
  { title: "Refeições", Body: MealsSection, skippable: true },
  { title: "Dieta e metas", Body: DietSection, skippable: true },
  { title: "Alergias", Body: AllergySection, skippable: true },
  { title: "Equipamentos", Body: EquipmentSection, skippable: true },
] as const;

export function OnboardingWizard({ initial, firstName }: { initial: PreferencesInput; firstName: string }) {
  const router = useRouter();
  const [step, setStep] = useState(0);
  const [value, setValue] = useState(initial);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [message, setMessage] = useState<string | null>(null);
  const [pending, startTransition] = useTransition();
  const headingRef = useRef<HTMLHeadingElement>(null);
  const isLast = step === STEPS.length - 1;
  const current = STEPS[step]!;

  // Leva o foco para o título a cada passo (leitor de tela anuncia a troca).
  useEffect(() => {
    if (step > 0) headingRef.current?.focus();
  }, [step]);

  const onChange = (patch: Partial<PreferencesInput>) => setValue((v) => ({ ...v, ...patch }));

  function finish(data: PreferencesInput) {
    setMessage(null);
    startTransition(async () => {
      const result = await attempt(() => savePreferencesAction(data));
      if (result.ok) {
        router.replace("/hoje");
        return;
      }
      setErrors(("fieldErrors" in result && result.fieldErrors) || {});
      setMessage(result.error);
    });
  }

  function next(skip = false) {
    let data = value;
    // Pular um passo sensível nunca guarda nada dele.
    if (skip && current.title === "Alergias") data = { ...value, allergens: [], healthConsent: false };
    if (skip && current.title === "Dieta e metas") data = { ...value, kcalTarget: null, proteinTargetG: null };
    setValue(data);
    if (isLast) finish(data);
    else setStep((s) => s + 1);
  }

  const Body = current.Body as ComponentType<SectionProps & { firstName: string }>;
  return (
    <div className="mx-auto max-w-2xl">
      <div className="mb-6 space-y-2">
        <div className="flex items-center justify-between text-sm font-bold text-muted">
          <span>
            Passo {step + 1} de {STEPS.length}
          </span>
          <span>{current.title}</span>
        </div>
        <div
          className="h-3 overflow-hidden rounded-full border-2 border-line bg-surface-2"
          role="progressbar"
          aria-label="Progresso do onboarding"
          aria-valuemin={1}
          aria-valuemax={STEPS.length}
          aria-valuenow={step + 1}
        >
          <div
            className="h-full bg-primary transition-[width] duration-300 motion-reduce:transition-none"
            style={{ width: `${((step + 1) / STEPS.length) * 100}%` }}
          />
        </div>
      </div>

      <section className="space-y-6 rounded-card bg-surface p-6 cartoon sm:p-8" aria-labelledby="onb-title">
        <h1 id="onb-title" ref={headingRef} tabIndex={-1} className="sr-only">
          {current.title}
        </h1>
        <Body value={value} onChange={onChange} errors={errors} firstName={firstName} />
        {message ? <Alert tone="error">{message}</Alert> : null}
      </section>

      <div className="mt-6 flex items-center justify-between gap-3">
        {step > 0 ? (
          <Button variant="ghost" onClick={() => setStep((s) => s - 1)} disabled={pending}>
            <ArrowLeft className="h-4 w-4" aria-hidden /> <span className="max-sm:sr-only">Voltar</span>
          </Button>
        ) : (
          <span />
        )}
        <div className="flex gap-3">
          {current.skippable ? (
            <Button variant="outline" onClick={() => next(true)} disabled={pending}>
              Pular
            </Button>
          ) : null}
          <Button onClick={() => next()} disabled={pending} size="lg">
            {isLast ? (pending ? "Salvando…" : "Bora cozinhar") : step === 0 ? "Começar" : "Continuar"}
            {!isLast ? <ArrowRight className="h-4 w-4" aria-hidden /> : null}
          </Button>
        </div>
      </div>
    </div>
  );
}
