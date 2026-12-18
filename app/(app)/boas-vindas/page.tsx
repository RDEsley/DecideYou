import { redirect } from "next/navigation";

/** Destino após confirmar o e-mail. O onboarding completo entra nesta rota. */
export default function WelcomePage() {
  redirect("/hoje");
}
