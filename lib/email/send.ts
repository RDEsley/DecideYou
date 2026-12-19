import "server-only";
import { Resend } from "resend";
import { env } from "@/lib/env";
import { emailLayout } from "./templates";

type Mail = { to: string; subject: string; heading: string; body: string; cta: { label: string; url: string } };

/**
 * Envia e-mail transacional. Em desenvolvimento sem RESEND_API_KEY,
 * imprime só o link no terminal (nunca em produção, onde a chave é obrigatória).
 */
export async function sendMail({ to, subject, heading, body, cta }: Mail): Promise<void> {
  const { RESEND_API_KEY, EMAIL_FROM, NODE_ENV } = env();
  if (!RESEND_API_KEY) {
    if (NODE_ENV === "production") throw new Error("Envio de e-mail não configurado.");
    console.info(`\n[dev] E-mail "${subject}" — link: ${cta.url}\n`);
    return;
  }
  const resend = new Resend(RESEND_API_KEY);
  const { error } = await resend.emails.send({
    from: EMAIL_FROM,
    to,
    subject,
    html: emailLayout({ heading, body, cta }),
    text: `${heading}\n\n${body}\n\n${cta.label}: ${cta.url}`,
  });
  if (error) {
    // Sem dados pessoais no log: só o tipo do erro.
    console.error("[email] falha ao enviar", error.name);
    throw new Error("Não foi possível enviar o e-mail agora.");
  }
}
