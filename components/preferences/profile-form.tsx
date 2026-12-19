"use client";

import { useState, useTransition } from "react";
import { savePreferencesAction } from "@/app/(app)/actions";
import { Alert } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { Field } from "@/components/ui/field";
import type { PreferencesInput } from "@/lib/validators/preferences";
import { AllergySection, DietSection, EquipmentSection, LevelSection, MealsSection, ThemeSection } from "./sections";

export function ProfileForm({ initial }: { initial: PreferencesInput }) {
  const [value, setValue] = useState(initial);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<{ tone: "success" | "error"; text: string } | null>(null);
  const [pending, startTransition] = useTransition();
  const onChange = (patch: Partial<PreferencesInput>) => {
    setValue((v) => ({ ...v, ...patch }));
    setStatus(null);
  };
  const props = { value, onChange, errors };

  return (
    <form
      className="space-y-6"
      onSubmit={(e) => {
        e.preventDefault();
        startTransition(async () => {
          const result = await savePreferencesAction(value);
          setErrors(result.ok ? {} : (result.fieldErrors ?? {}));
          setStatus(result.ok ? { tone: "success", text: "Tudo salvo!" } : { tone: "error", text: result.error });
        });
      }}
    >
      <Card>
        <Field
          label="Como prefere ser chamado?"
          maxLength={40}
          value={value.displayName ?? ""}
          onChange={(e) => onChange({ displayName: e.target.value || null })}
          error={errors.displayName}
        />
      </Card>
      <Card>
        <LevelSection {...props} />
      </Card>
      <Card>
        <MealsSection {...props} />
      </Card>
      <Card>
        <DietSection {...props} />
      </Card>
      <Card>
        <AllergySection {...props} />
      </Card>
      <Card>
        <EquipmentSection {...props} />
      </Card>
      <Card>
        <ThemeSection {...props} />
      </Card>
      <div className="sticky bottom-4 z-10 flex flex-wrap items-center justify-end gap-3 rounded-card border-2 border-ink bg-bg/95 p-3 backdrop-blur">
        {status ? (
          <Alert tone={status.tone} className="flex-1">
            {status.text}
          </Alert>
        ) : null}
        <Button type="submit" size="lg" disabled={pending}>
          {pending ? "Salvando…" : "Salvar alterações"}
        </Button>
      </div>
    </form>
  );
}

function Card({ children }: { children: React.ReactNode }) {
  return <div className="cartoon rounded-card bg-surface p-5 sm:p-6">{children}</div>;
}
