import "server-only";
import { betterAuth } from "better-auth";
import { drizzleAdapter } from "better-auth/adapters/drizzle";
import { APIError, createAuthMiddleware, getSessionFromCtx } from "better-auth/api";
import { nextCookies } from "better-auth/next-js";
import { db, schema } from "@/lib/db/client";
import { uuidv7 } from "@/lib/db/uuid";
import { sendMail } from "@/lib/email/send";
import { env, isEmailReady, isGoogleEnabled } from "@/lib/env";
import { isGuestEmail } from "./guest";
import { guestPlugin } from "./guest-plugin";
import { checkPassword, MAX_PASSWORD_LENGTH, MIN_PASSWORD_LENGTH } from "./password-policy";

const PASSWORD_PATHS = new Set(["/sign-up/email", "/reset-password", "/change-password"]);

function createAuth() {
  const e = env();
  const emailReady = isEmailReady();
  return betterAuth({
    appName: "DecideYou",
    baseURL: e.BETTER_AUTH_URL,
    secret: e.BETTER_AUTH_SECRET,
    trustedOrigins: [e.NEXT_PUBLIC_APP_URL, e.BETTER_AUTH_URL],
    database: drizzleAdapter(db(), {
      provider: "pg",
      schema: {
        user: schema.user,
        session: schema.session,
        account: schema.account,
        verification: schema.verification,
        rateLimit: schema.rateLimit,
      },
    }),
    user: {
      additionalFields: {
        role: { type: "string", defaultValue: "user", input: false },
      },
      deleteUser: {
        enabled: true,
        // Sem envio de e-mail, quem confirma é a senha (ver o hook de /delete-user).
        sendDeleteAccountVerification: emailReady
          ? async ({ user, url }) => {
              await sendMail({
                to: user.email,
                subject: "Confirme a exclusão da sua conta",
                heading: "Quer mesmo excluir sua conta?",
                body: "Ao confirmar, apagamos seus dados pessoais do DecideYou. Isso não pode ser desfeito.",
                cta: { label: "Excluir minha conta", url },
              });
            }
          : undefined,
      },
    },
    emailAndPassword: {
      enabled: true,
      requireEmailVerification: emailReady,
      minPasswordLength: MIN_PASSWORD_LENGTH,
      maxPasswordLength: MAX_PASSWORD_LENGTH,
      revokeSessionsOnPasswordReset: true,
      sendResetPassword: async ({ user, url }) => {
        await sendMail({
          to: user.email,
          subject: "Redefinir sua senha do DecideYou",
          heading: "Bora criar uma senha nova?",
          body: "Recebemos um pedido para redefinir sua senha. O link vale por 1 hora.",
          cta: { label: "Criar nova senha", url },
        });
      },
    },
    emailVerification: {
      sendOnSignUp: emailReady,
      // Conta criada antes de haver envio de e-mail recebe o link ao entrar.
      sendOnSignIn: emailReady,
      autoSignInAfterVerification: true,
      sendVerificationEmail: async ({ user, url }) => {
        await sendMail({
          to: user.email,
          subject: "Confirme seu e-mail no DecideYou",
          heading: "Falta só um passo!",
          body: "Confirme seu e-mail para começar a decidir o que cozinhar em segundos.",
          cta: { label: "Confirmar e-mail", url },
        });
      },
    },
    socialProviders: isGoogleEnabled()
      ? {
          google: {
            clientId: e.GOOGLE_CLIENT_ID!,
            clientSecret: e.GOOGLE_CLIENT_SECRET!,
            prompt: "select_account",
          },
        }
      : {},
    rateLimit: {
      enabled: e.NODE_ENV === "production",
      storage: "database",
      window: 60,
      max: 100,
      customRules: {
        "/sign-in/email": { window: 10, max: 5 },
        "/sign-up/email": { window: 10, max: 3 },
        // Cada visita cria uma conta temporária no banco.
        "/sign-in/guest": { window: 60, max: 5 },
        "/request-password-reset": { window: 60, max: 3 },
        "/forget-password": { window: 60, max: 3 },
        "/send-verification-email": { window: 60, max: 3 },
        // Confirmam a senha: sem limite próprio, dariam para testar senhas com a sessão aberta.
        "/change-password": { window: 60, max: 5 },
        "/delete-user": { window: 60, max: 5 },
      },
    },
    session: {
      cookieCache: { enabled: true, maxAge: 5 * 60 },
    },
    advanced: {
      useSecureCookies: e.NODE_ENV === "production",
      // Na Vercel, este cabeçalho é sempre reescrito pela plataforma (o cliente não consegue forjar).
      ipAddress: { ipAddressHeaders: ["x-vercel-forwarded-for", "x-real-ip"] },
      database: { generateId: () => uuidv7() },
    },
    hooks: {
      before: createAuthMiddleware(async (ctx) => {
        const body = (ctx.body ?? {}) as { email?: unknown; password?: unknown; newPassword?: unknown };
        if (ctx.path === "/sign-up/email" && typeof body.email === "string" && isGuestEmail(body.email)) {
          throw new APIError("BAD_REQUEST", { message: "Esse e-mail não é válido.", code: "INVALID_EMAIL" });
        }
        if (ctx.path === "/delete-user" && !emailReady && !body.password) {
          const session = await getSessionFromCtx(ctx);
          const accounts = session ? await ctx.context.internalAdapter.findAccounts(session.user.id) : [];
          if (accounts.some((a) => a.providerId === "credential")) {
            throw new APIError("BAD_REQUEST", {
              message: "Digite sua senha para confirmar.",
              code: "PASSWORD_REQUIRED",
            });
          }
        }
        if (!PASSWORD_PATHS.has(ctx.path)) return;
        const candidate = typeof body.newPassword === "string" ? body.newPassword : body.password;
        if (typeof candidate !== "string") return;
        const check = checkPassword(candidate);
        if (!check.ok) {
          throw new APIError("BAD_REQUEST", { message: check.reason, code: "WEAK_PASSWORD" });
        }
      }),
    },
    plugins: [guestPlugin(), nextCookies()],
  });
}

type Auth = ReturnType<typeof createAuth>;
let instance: Auth | undefined;

/** Instância única e preguiçosa (não exige env no build). */
export function auth(): Auth {
  instance ??= createAuth();
  return instance;
}
