const number = new Intl.NumberFormat("pt-BR");

/** Quanto do dia já foi. Passou da meta: a barra fica cheia, sem cor de alarme. É registro, não cobrança. */
export function Meter({ label, unit, value, goal }: { label: string; unit: string; value: number; goal: number }) {
  const text = `${number.format(value)} de ${number.format(goal)} ${unit}`;
  return (
    <div>
      <p className="flex items-baseline justify-between gap-2">
        <span className="font-display font-extrabold">{label}</span>
        <span className="tabular-nums">{text}</span>
      </p>
      <div
        role="progressbar"
        aria-label={label}
        aria-valuemin={0}
        aria-valuemax={goal}
        aria-valuenow={Math.min(value, goal)}
        aria-valuetext={text}
        className="mt-1 h-3.5 overflow-hidden rounded-full border-2 border-line bg-bg"
      >
        <div className="h-full bg-accent" style={{ width: `${Math.min(100, (value / goal) * 100)}%` }} />
      </div>
    </div>
  );
}
