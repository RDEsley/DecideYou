import "server-only";
import { createAuthEndpoint, formCsrfMiddleware, getSessionFromCtx } from "better-auth/api";
import { setSessionCookie } from "better-auth/cookies";
import type { BetterAuthPlugin } from "better-auth";
import { and, inArray, like, lt } from "drizzle-orm";
import { db, schema } from "@/lib/db/client";
import { uuidv7 } from "@/lib/db/uuid";
import { upsertPantryItems } from "@/lib/kitchen/pantry";
import { savePreferences } from "@/lib/preferences/repo";
import { GUEST_PANTRY, GUEST_PREFERENCES, guestCutoff, guestEmail, guestExpiry } from "./guest";

/** Cozinha pronta: sem isto o visitante cairia no onboarding e numa despensa vazia. */
async function stockKitchen(userId: string, now: Date) {
  const found = await db()
    .select({ id: schema.ingredient.id, slug: schema.ingredient.slug })
    .from(schema.ingredient)
    .where(inArray(schema.ingredient.slug, [...GUEST_PANTRY]));
  if (found.length) {
    await upsertPantryItems(
      userId,
      found.map((i) => ({
        ingredientId: i.id,
        hasIt: true,
        alwaysHave: false,
        expiresOn: guestExpiry(i.slug, now),
      })),
    );
  }
  await savePreferences(userId, GUEST_PREFERENCES);
}

/** Apaga visitantes vencidos; o resto dos dados sai junto (cascade). */
async function removeExpiredGuests(now: Date) {
  await db()
    .delete(schema.user)
    .where(and(like(schema.user.email, guestEmail("%")), lt(schema.user.createdAt, guestCutoff(now))));
}

/** POST /api/auth/sign-in/guest: abre uma sessão temporária sem pedir dados. O limite por IP fica no servidor. */
export const guestPlugin = () =>
  ({
    id: "guest",
    endpoints: {
      signInGuest: createAuthEndpoint("/sign-in/guest", { method: "POST", use: [formCsrfMiddleware] }, async (ctx) => {
        // Quem já está em uma conta continua nela.
        if (await getSessionFromCtx(ctx)) return ctx.json({ ok: true });

        const now = new Date();
        await removeExpiredGuests(now).catch((error) => console.error("[guest] limpeza falhou", error));

        const user = await ctx.context.internalAdapter.createUser(
          { email: guestEmail(uuidv7()), emailVerified: false, name: "Visitante", createdAt: now, updatedAt: now },
          { method: "guest" },
        );
        await stockKitchen(user.id, now);
        const session = await ctx.context.internalAdapter.createSession(user.id);
        await setSessionCookie(ctx, { session, user });
        return ctx.json({ ok: true });
      }),
    },
  }) satisfies BetterAuthPlugin;
