"use client";

import { Check, Heart, X } from "lucide-react";
import { AnimatePresence, motion, MotionConfig, useMotionValue, useTransform, type PanInfo } from "motion/react";
import { useRouter } from "next/navigation";
import { useLayoutEffect, useState } from "react";
import { favoriteAction, swipeAction } from "@/app/(app)/decidir/actions";
import { BADGE_TONE, PantryBadge } from "@/components/recipe/recipe-card";
import { Badge, Difficulty, Duration, RecipeImage, TIER_LABEL } from "@/components/recipe/recipe-meta";
import { Alert } from "@/components/ui/alert";
import { Button, ButtonLink } from "@/components/ui/button";
import { EmptyState } from "@/components/ui/empty-state";
import { IconButton } from "@/components/ui/icon-button";
import { REASONS, reorderDeck, type DeckCard, type ReasonCode } from "@/lib/engine/gosto";

export type SwipeCard = DeckCard & {
  slug: string;
  title: string;
  subtitle: string | null;
  imageUrl: string | null;
  imageAlt: string | null;
  tier: "classic" | "simple_special";
  difficulty: number;
  label: string;
  challenge: boolean;
  favorite: boolean;
};

type Direction = "left" | "right" | "up";
const EXIT = { left: { x: -420, rotate: -12 }, right: { x: 420, rotate: 12 }, up: { y: -520 } };
const THRESHOLD = 110;
const favoritesIn = (cards: SwipeCard[]) => new Set(cards.filter((c) => c.favorite).map((c) => c.id));

export function SwipeDeck({ cards }: { cards: SwipeCard[] }) {
  const router = useRouter();
  const [deck, setDeck] = useState(cards);
  const [exit, setExit] = useState<Direction>("left");
  const [refused, setRefused] = useState<SwipeCard[]>([]);
  const [asking, setAsking] = useState(false);
  const [favorites, setFavorites] = useState(() => favoritesIn(cards));
  const [message, setMessage] = useState("");
  const [failed, setFailed] = useState(false);
  const top = deck[0];

  // Baralho novo só ao voltar para a tela: trocar as cartas no meio do jogo confundiria.
  const [seen, setSeen] = useState(cards);
  const [left, setLeft] = useState(false);
  useLayoutEffect(() => () => setLeft(true), []);
  if (cards !== seen) {
    setSeen(cards);
    if (left) {
      setLeft(false);
      setDeck(cards);
      setFavorites(favoritesIn(cards));
      setRefused([]);
      setAsking(false);
      setFailed(false);
    }
  }

  const track = (promise: Promise<{ ok: boolean }>) =>
    promise.then(
      (r) => setFailed(!r.ok),
      () => setFailed(true),
    );

  function accept(card: SwipeCard) {
    setExit("right");
    setDeck((d) => d.slice(1));
    setMessage(`Escolhida: ${card.title}`);
    void track(swipeAction({ recipeId: card.id, action: "accepted", reason: null }));
    router.push(`/receita/${card.slug}`);
  }

  function refuse(card: SwipeCard) {
    setExit("left");
    setDeck((d) => d.slice(1));
    setMessage(`Hoje não: ${card.title}`);
    const streak = [...refused, card];
    setRefused(streak);
    if (streak.length >= 3 && deck.length > 1) setAsking(true);
    void track(swipeAction({ recipeId: card.id, action: "skipped", reason: null }));
  }

  /** Favoritar não gasta a carta: a pessoa ainda decide se é para hoje. */
  function favorite(card: SwipeCard) {
    const on = !favorites.has(card.id);
    setFavorites((prev) => {
      const next = new Set(prev);
      if (on) next.add(card.id);
      else next.delete(card.id);
      return next;
    });
    setMessage(on ? `${card.title} está nos favoritos` : `${card.title} saiu dos favoritos`);
    void track(favoriteAction({ recipeId: card.id, on }));
  }

  function answer(reason: ReasonCode | null) {
    const last = refused.at(-1);
    if (reason && last) {
      setDeck((d) => reorderDeck(d, reason, refused));
      void track(swipeAction({ recipeId: last.id, action: "skipped", reason }));
    }
    setRefused([]);
    setAsking(false);
  }

  return (
    <MotionConfig reducedMotion="user">
      <div className="mx-auto max-w-sm space-y-5">
        <p role="status" className="sr-only">
          {message}
        </p>
        {failed ? <Alert tone="error">Não consegui salvar sua última escolha. Confira a internet.</Alert> : null}

        {asking ? (
          <section className="space-y-3 rounded-card bg-surface p-6 text-center cartoon" aria-labelledby="motivo">
            <h2 id="motivo" className="font-display text-2xl font-extrabold">
              Nada agradou? Por quê?
            </h2>
            <p className="text-muted">Um toque e eu ajusto as próximas.</p>
            {REASONS.map((r) => (
              <Button key={r.code} variant="outline" block onClick={() => answer(r.code)}>
                {r.label}
              </Button>
            ))}
            <Button variant="ghost" size="sm" onClick={() => answer(null)}>
              Só continuar
            </Button>
          </section>
        ) : top ? (
          <>
            <div className="relative grid grid-cols-[minmax(0,1fr)]">
              {deck[1] ? (
                <div
                  aria-hidden
                  className="col-start-1 row-start-1 translate-y-2 scale-95 rounded-card bg-surface-2 cartoon"
                />
              ) : null}
              <AnimatePresence custom={exit} mode="popLayout" initial={false}>
                <Card
                  key={top.id}
                  card={top}
                  favorite={favorites.has(top.id)}
                  onSwipe={(d) => (d === "right" ? accept(top) : d === "left" ? refuse(top) : favorite(top))}
                />
              </AnimatePresence>
            </div>
            <div className="grid grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] items-center gap-2 sm:gap-3">
              <Button variant="outline" className="px-2 max-sm:gap-1 max-sm:text-sm" onClick={() => refuse(top)}>
                <X className="h-5 w-5 shrink-0" aria-hidden /> Hoje não
              </Button>
              <IconButton
                label="Favoritar"
                outline
                aria-pressed={favorites.has(top.id)}
                onClick={() => favorite(top)}
                className="h-12 w-12"
              >
                <Heart className={favorites.has(top.id) ? "h-6 w-6 fill-brand text-brand" : "h-6 w-6"} aria-hidden />
              </IconButton>
              <Button className="px-2 max-sm:gap-1 max-sm:text-sm" onClick={() => accept(top)}>
                <Check className="h-5 w-5 shrink-0" aria-hidden /> Quero esse
              </Button>
            </div>
            <p className="text-center text-sm text-muted">
              Arraste: direita quero, esquerda hoje não, para cima favorita. {deck.length}{" "}
              {deck.length > 1 ? "cartas" : "carta"} na pilha.
            </p>
          </>
        ) : (
          <EmptyState as="h2" title="Acabaram as cartas" text="Tente outra refeição ou deixe a sorte escolher em Hoje.">
            <ButtonLink href="/hoje">Voltar para Hoje</ButtonLink>
          </EmptyState>
        )}
      </div>
    </MotionConfig>
  );
}

const variants = {
  enter: { scale: 0.95, opacity: 0 },
  center: { scale: 1, opacity: 1, x: 0, y: 0, rotate: 0 },
  exit: (direction: Direction) => ({ ...EXIT[direction], opacity: 0 }),
};

function Card({
  card,
  favorite,
  onSwipe,
  ref,
}: {
  card: SwipeCard;
  favorite: boolean;
  onSwipe: (d: Direction) => void;
  ref?: React.Ref<HTMLElement>;
}) {
  const x = useMotionValue(0);
  const rotate = useTransform(x, [-200, 200], [-12, 12]);
  const yes = useTransform(x, [30, THRESHOLD], [0, 1]);
  const no = useTransform(x, [-THRESHOLD, -30], [1, 0]);

  function end(_: unknown, { offset, velocity }: PanInfo) {
    const power = offset.x + velocity.x * 0.15;
    if (Math.abs(offset.x) > Math.abs(offset.y)) {
      if (power > THRESHOLD) onSwipe("right");
      else if (power < -THRESHOLD) onSwipe("left");
    } else if (offset.y + velocity.y * 0.15 < -THRESHOLD) onSwipe("up");
  }

  return (
    <motion.article
      ref={ref}
      variants={variants}
      initial="enter"
      animate="center"
      exit="exit"
      transition={{ type: "spring", stiffness: 320, damping: 30 }}
      style={{ x, rotate }}
      drag
      dragSnapToOrigin
      dragElastic={0.8}
      onDragEnd={end}
      className="relative z-10 col-start-1 row-start-1 cursor-grab touch-none overflow-hidden rounded-card bg-surface cartoon select-none active:cursor-grabbing"
    >
      <div className="pointer-events-none">
        <RecipeImage
          src={card.imageUrl}
          alt={card.imageAlt}
          title={card.title}
          priority
          className="aspect-[4/3] border-b-2 border-line"
          sizes="(min-width: 640px) 24rem, 100vw"
        />
        <motion.span
          style={{ opacity: yes }}
          aria-hidden
          className={`${stamp} left-4 -rotate-6 bg-accent text-accent-ink`}
        >
          Quero!
        </motion.span>
        <motion.span style={{ opacity: no }} aria-hidden className={`${stamp} right-4 rotate-6 bg-surface-2 text-ink`}>
          Hoje não
        </motion.span>
      </div>
      <div className="space-y-2 p-4">
        <div className="flex flex-wrap gap-1.5">
          <Badge tone={card.tier === "classic" ? "accent" : "neutral"}>{TIER_LABEL[card.tier]}</Badge>
          {card.challenge ? <Badge tone="accent">Desafio</Badge> : null}
          {favorite ? <Badge>Favorita</Badge> : null}
        </div>
        {/* Duas linhas reservadas para cada texto: a carta não muda de altura e os botões ficam no lugar. */}
        <h2 className="line-clamp-2 min-h-[2lh] font-display text-2xl leading-tight font-extrabold">{card.title}</h2>
        <p className="line-clamp-2 min-h-[2lh] text-muted">{card.subtitle}</p>
        <PantryBadge label={card.label} tone={BADGE_TONE[card.badge.kind]} />
        <div className="flex flex-wrap gap-x-4 gap-y-1 text-sm font-semibold">
          <Duration minutes={card.totalMinutes} />
          <Difficulty level={card.difficulty} />
        </div>
      </div>
    </motion.article>
  );
}

const stamp = "absolute top-4 rounded-xl border-2 border-line px-3 py-1 font-display text-xl font-extrabold";
