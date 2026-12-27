/** De qual lista a pessoa abriu a receita, para o botão de voltar levar ao lugar certo. Vale só nesta aba. */
const LISTS = new Map([
  ["/hoje", "Hoje"],
  ["/receitas", "Receitas"],
  ["/favoritos", "Favoritos"],
  ["/plano", "Plano"],
]);
const KEY = "decideyou:origem";

export function parseOrigin(href: string | null): { href: string; label: string } {
  const label = LISTS.get(href?.split("?")[0] ?? "");
  return href && label ? { href, label } : { href: "/receitas", label: "Receitas" };
}

export function rememberOrigin(href: string): void {
  try {
    sessionStorage.setItem(KEY, href);
  } catch {
    // Sem armazenamento: o botão volta para Receitas.
  }
}

export function savedOrigin(): string | null {
  try {
    return sessionStorage.getItem(KEY);
  } catch {
    return null;
  }
}
