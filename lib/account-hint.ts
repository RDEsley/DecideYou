/** De quem é o que está guardado neste aparelho: id da conta ou "guest". */
export const OWNER_KEY = "decideyou:owner";

/**
 * Roda no <head>: marca o aparelho que tem conta, para a página pronta (igual para todos) já reservar o lugar do que é
 * da pessoa. É só aparência: quem decide se há sessão é o servidor.
 */
export const ACCOUNT_SCRIPT = `try{var o=localStorage.getItem("${OWNER_KEY}");if(o&&o!=="guest")document.documentElement.setAttribute("data-account","")}catch(e){}`;

export function markAccount(signedIn: boolean): void {
  document.documentElement.toggleAttribute("data-account", signedIn);
}
