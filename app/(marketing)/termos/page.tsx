import type { Metadata } from "next";
import { LegalPage } from "@/components/legal-page";

export const metadata: Metadata = { title: "Termos de uso" };

export default function TermsPage() {
  return (
    <LegalPage title="Termos de uso" updatedAt="18 de dezembro de 2026">
      <p>Ao criar uma conta no DecideYou, você concorda com estes termos. Eles são curtos de propósito.</p>

      <h2>O serviço</h2>
      <p>
        O DecideYou sugere refeições e guia o preparo de receitas. As receitas do acervo são escritas para o app, com
        apoio de ferramentas de inteligência artificial, e as que ninguém cozinhou ainda levam o selo “Ainda não
        testada”; sugestões geradas na hora por inteligência artificial, quando existirem, vêm sempre identificadas.
      </p>

      <h2>Sua conta</h2>
      <ul>
        <li>Use um e-mail válido e mantenha sua senha em segredo.</li>
        <li>Você é responsável pelo que acontece na sua conta.</li>
        <li>Você pode excluir sua conta quando quiser, direto no app.</li>
      </ul>

      <h2>Na cozinha, com cuidado</h2>
      <p>
        Cozinhar envolve fogo, facas e óleo quente. Siga os avisos de segurança das receitas, respeite os pontos de
        cozimento indicados e confira rótulos se você tem alergias. Valores nutricionais são estimativas.
      </p>

      <h2>Conteúdo</h2>
      <p>
        Textos, ilustrações e fotos do DecideYou são protegidos. Fotos que você enviar continuam suas; você nos permite
        exibi-las apenas para você dentro do app.
      </p>

      <h2>Mudanças</h2>
      <p>Se estes termos mudarem de forma importante, avisaremos no app antes de valer.</p>
    </LegalPage>
  );
}
