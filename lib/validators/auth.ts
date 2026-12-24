import { z } from "zod";
import { checkPassword, MAX_PASSWORD_LENGTH } from "@/lib/auth/password-policy";

const email = z
  .string()
  .trim()
  .toLowerCase()
  .min(1, "Informe seu e-mail.")
  .pipe(z.email({ message: "Esse e-mail não parece válido." }));

const strongPassword = z
  .string()
  .max(MAX_PASSWORD_LENGTH)
  .superRefine((value, ctx) => {
    const result = checkPassword(value);
    if (!result.ok) ctx.addIssue({ code: "custom", message: result.reason });
  });

export const signInSchema = z.object({
  email,
  password: z.string().min(1, "Informe sua senha."),
});

export const signUpSchema = z.object({
  name: z.string().trim().min(2, "Como podemos te chamar?").max(60, "Nome muito longo."),
  email,
  password: strongPassword,
  terms: z.literal(true, { message: "Para continuar, aceite os termos e a política de privacidade." }),
});

export const forgotSchema = z.object({ email });

export const resetSchema = z
  .object({ password: strongPassword, confirm: z.string() })
  .refine((v) => v.password === v.confirm, { message: "As senhas não são iguais.", path: ["confirm"] });

export const changePasswordSchema = z
  .object({ current: z.string().min(1, "Digite a senha atual."), password: strongPassword, confirm: z.string() })
  .refine((v) => v.password === v.confirm, { message: "As senhas não são iguais.", path: ["confirm"] })
  .refine((v) => v.password !== v.current, { message: "Escolha uma senha diferente da atual.", path: ["password"] });

export type FieldErrors<T> = Partial<Record<keyof T, string>>;

/** Converte erros do Zod em { campo: primeira mensagem }. */
export function fieldErrors<T>(error: z.ZodError<T>): FieldErrors<T> {
  const out: Record<string, string> = {};
  for (const issue of error.issues) {
    const key = String(issue.path[0] ?? "form");
    out[key] ??= issue.message;
  }
  return out as FieldErrors<T>;
}
