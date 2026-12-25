import type { Metadata } from "next";
import { LegalPage } from "@/components/legal-page";
import { POLICY_VERSION } from "@/lib/legal";

export const metadata: Metadata = { title: "Política de privacidade" };

export default function PrivacyPage() {
  return (
    <LegalPage title="Política de privacidade" updatedAt="25 de dezembro de 2026">
      <p>
        Esta política explica, em linguagem simples, quais dados o DecideYou usa, por quê e como você controla tudo
        isso. Seguimos a Lei Geral de Proteção de Dados (LGPD, Lei 13.709/2018).
      </p>

      <h2>O que coletamos</h2>
      <ul>
        <li>
          <strong>Conta:</strong> nome, e-mail e senha (guardada só como hash, nunca em texto).
        </li>
        <li>
          <strong>Preferências:</strong> nível na cozinha, horários das refeições, dieta escolhida, metas opcionais,
          equipamentos e o que você tem na despensa.
        </li>
        <li>
          <strong>Uso:</strong> receitas que você favoritou, cozinhou, avaliou ou recusou, para melhorar as sugestões.
        </li>
        <li>
          <strong>Alergias e restrições por saúde (dado sensível):</strong> só se você quiser informar, com um
          consentimento separado e específico. O app funciona sem isso.
        </li>
        <li>
          <strong>Modo visitante:</strong> não pedimos nome nem e-mail. O que você mexer fica em uma conta temporária,
          que passa a ser apagada depois de 7 dias.
        </li>
      </ul>

      <h2>O que não coletamos</h2>
      <p>
        Não pedimos data de nascimento, gênero, peso ou altura. Não vendemos dados. Não usamos cookies de publicidade:
        só os essenciais para manter você conectado.
      </p>

      <h2>Para que usamos</h2>
      <ul>
        <li>Sugerir refeições que combinam com você e com o que tem em casa.</li>
        <li>Filtrar receitas para a sua segurança, quando você informa alergias.</li>
        <li>Enviar e-mails da conta (confirmação e recuperação de senha).</li>
      </ul>

      <h2>Seus direitos</h2>
      <p>
        Na tela <strong>Perfil → Privacidade</strong> você pode, a qualquer momento: exportar todos os seus dados
        (JSON), corrigir informações, revogar consentimentos (o que apaga os dados de saúde na hora) e excluir sua
        conta.
      </p>

      <h2>Aviso importante</h2>
      <p>
        O DecideYou não substitui orientação de nutricionista ou médico. Em caso de alergia grave, confira sempre o
        rótulo dos produtos. Os valores nutricionais são estimativas baseadas em tabelas públicas (TACO/TBCA).
      </p>

      <h2>Contato</h2>
      <p>Dúvidas sobre seus dados: use o canal de contato indicado na página do projeto.</p>
      <p className="text-sm">Versão da política: {POLICY_VERSION}</p>
    </LegalPage>
  );
}
