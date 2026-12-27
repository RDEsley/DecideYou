import { APP_VERSION } from "@/lib/version";

/** Versão que está no ar. O app aberto compara com a dele para saber se ficou para trás. */
export function GET() {
  return Response.json({ version: APP_VERSION });
}
