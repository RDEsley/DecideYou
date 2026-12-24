import { unstable_rethrow } from "next/navigation";

export const OFFLINE = "Não deu certo agora. Confira a internet e tente de novo.";

export type Failure = { ok: false; error: string };

/**
 * Chama uma ação do servidor sem deixar a tela presa: queda de internet vira uma resposta de erro
 * igual às outras. Redirecionamentos do Next (sessão vencida) seguem o caminho deles.
 */
export async function attempt<T extends { ok: boolean }>(action: () => Promise<T>): Promise<T | Failure> {
  try {
    return await action();
  } catch (error) {
    unstable_rethrow(error);
    return { ok: false, error: OFFLINE };
  }
}
