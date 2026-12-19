"use client";

import { useEffect, useRef, useState } from "react";
import type { CookTimer } from "@/lib/kitchen/cook-session";

/** Mantém a tela acesa enquanto o modo cozinha está aberto. Sem suporte, não faz nada. */
export function useWakeLock() {
  useEffect(() => {
    if (!("wakeLock" in navigator)) return;
    let lock: WakeLockSentinel | null = null;
    let active = true;
    const acquire = async () => {
      if (document.visibilityState !== "visible") return;
      try {
        const next = await navigator.wakeLock.request("screen");
        if (active) lock = next;
        else void next.release();
      } catch {
        // Bateria fraca ou bloqueio do sistema: segue sem manter a tela acesa.
      }
    };
    void acquire();
    // O sistema solta a trava quando a aba some; pede de novo na volta.
    document.addEventListener("visibilitychange", acquire);
    return () => {
      active = false;
      document.removeEventListener("visibilitychange", acquire);
      void lock?.release();
    };
  }, []);
}

/** Relógio dos timers. Usa a hora de término, então continua certo depois de recarregar ou bloquear a tela. */
export function useTimers(timers: readonly CookTimer[]) {
  const [now, setNow] = useState(() => Date.now());
  const audio = useRef<AudioContext | null>(null);
  const rung = useRef(new Set<string>());

  useEffect(() => {
    if (!timers.length) return;
    const tick = () => {
      const t = Date.now();
      setNow(t);
      for (const timer of timers) {
        if (timer.endsAt > t || rung.current.has(timer.id)) continue;
        rung.current.add(timer.id);
        navigator.vibrate?.([300, 150, 300, 150, 300]);
        if (audio.current) beep(audio.current);
      }
    };
    const first = setTimeout(tick, 0);
    const id = setInterval(tick, 500);
    return () => {
      clearTimeout(first);
      clearInterval(id);
    };
  }, [timers]);

  /** Chamar dentro do toque que inicia o timer: o navegador só libera som depois de um gesto. */
  function unlockSound() {
    audio.current ??= new AudioContext();
    void audio.current.resume();
  }

  return { now, unlockSound };
}

function beep(ctx: AudioContext) {
  for (let i = 0; i < 4; i++) {
    const at = ctx.currentTime + i * 0.35;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.frequency.value = i % 2 ? 1046 : 784;
    gain.gain.setValueAtTime(0.0001, at);
    gain.gain.exponentialRampToValueAtTime(0.4, at + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.0001, at + 0.3);
    osc.connect(gain).connect(ctx.destination);
    osc.start(at);
    osc.stop(at + 0.32);
  }
}
