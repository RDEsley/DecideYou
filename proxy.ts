import { getSessionCookie } from "better-auth/cookies";
import { NextResponse, type NextRequest } from "next/server";

/**
 * Checagem otimista: sem cookie de sessão, nem tenta renderizar a área logada.
 * A autorização de verdade acontece no servidor (lib/auth/session.ts) em cada página e ação.
 */
const AUTH_PAGES = ["/entrar", "/cadastrar"];

export function proxy(request: NextRequest) {
  const { pathname, search } = request.nextUrl;
  const hasSession = Boolean(getSessionCookie(request));

  if (!hasSession && !AUTH_PAGES.includes(pathname)) {
    const url = new URL("/entrar", request.url);
    url.searchParams.set("next", `${pathname}${search}`);
    return NextResponse.redirect(url);
  }
  // Cookie de sessão revogada ou vencida: sem esta exceção, /hoje e /entrar ficariam em loop.
  const expired = request.nextUrl.searchParams.get("sessao") === "expirada";
  if (hasSession && !expired && AUTH_PAGES.includes(pathname)) {
    return NextResponse.redirect(new URL("/hoje", request.url));
  }
  return NextResponse.next();
}

/**
 * Só a área logada e as telas de entrada passam por aqui: página pública sai direto da CDN, sem esperar o servidor
 * ligar (D-055). Hoje também fica de fora: é a primeira tela do app, e ela mesma confere a sessão (D-056).
 * Página nova que exija conta entra nesta lista.
 */
export const config = {
  matcher: [
    "/boas-vindas/:path*",
    "/decidir/:path*",
    "/despensa/:path*",
    "/favoritos/:path*",
    "/compras/:path*",
    "/plano/:path*",
    "/metas/:path*",
    "/perfil/:path*",
    "/admin/:path*",
    "/entrar",
    "/cadastrar",
  ],
};
