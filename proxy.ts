import { getSessionCookie } from "better-auth/cookies";
import { NextResponse, type NextRequest } from "next/server";

/**
 * Checagem otimista: sem cookie de sessão, nem tenta renderizar a área logada.
 * A autorização de verdade acontece no servidor (lib/auth/session.ts) em cada página e ação.
 */
const PROTECTED = [
  "/hoje",
  "/boas-vindas",
  "/decidir",
  "/despensa",
  "/favoritos",
  "/compras",
  "/plano",
  "/metas",
  "/perfil",
  "/admin",
];
const AUTH_PAGES = ["/entrar", "/cadastrar"];

export function proxy(request: NextRequest) {
  const { pathname, search } = request.nextUrl;
  const hasSession = Boolean(getSessionCookie(request));

  if (!hasSession && PROTECTED.some((p) => pathname === p || pathname.startsWith(`${p}/`))) {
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

export const config = {
  matcher: [
    "/((?!api|_next/static|_next/image|favicon.ico|icon|apple-icon|manifest|images|.*\\.(?:svg|png|webp|avif|jpg)$).*)",
  ],
};
