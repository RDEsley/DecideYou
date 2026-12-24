import type { Metadata } from "next";
import { Suspense } from "react";
import { PantryEditor, type PantryEntry } from "@/components/kitchen/pantry-editor";
import { PageHeader } from "@/components/ui/page-header";
import { dateIn, TIMEZONE } from "@/lib/engine/datas";
import { requireUser } from "@/lib/auth/session";
import { loadEngineCatalog } from "@/lib/catalog/engine-data";
import { getPantryRows } from "@/lib/kitchen/pantry";
import { Skeleton } from "@/components/ui/skeleton";

export const metadata: Metadata = { title: "Despensa" };

/** A "Mercearia" do mercado tem itens demais para uma gaveta só; seções pequenas se juntam. */
const DRAWER: Record<string, string> = {
  massas: "Massas e grãos",
  graos: "Massas e grãos",
  leguminosas: "Massas e grãos",
  farinhas: "Farinhas e doces",
  acucares: "Farinhas e doces",
  fermentos: "Farinhas e doces",
  temperos: "Temperos e molhos",
  molhos: "Temperos e molhos",
  caldos: "Temperos e molhos",
  gorduras: "Temperos e molhos",
  conservas: "Enlatados",
  sementes: "Castanhas e petiscos",
  salgadinhos: "Castanhas e petiscos",
  laticinios: "Ovos e laticínios",
};
const SECTION: Record<string, string> = {
  Açougue: "Carnes e peixes",
  Peixaria: "Carnes e peixes",
  Padaria: "Pães e bebidas",
  Bebidas: "Pães e bebidas",
};

export default function PantryPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        title="Minha despensa"
        text="Marque o que tem em casa. As sugestões usam isso para dizer o que falta e o que dá para trocar."
      />
      <Suspense fallback={<Skeleton />}>
        <Pantry />
      </Suspense>
    </div>
  );
}

async function Pantry() {
  const user = await requireUser();
  const [catalog, rows] = await Promise.all([loadEngineCatalog(), getPantryRows(user.id)]);
  const byId = new Map(rows.map((r) => [r.ingredientId, r]));
  const entries: PantryEntry[] = catalog.ingredients.map((i) => {
    const row = byId.get(i.id);
    return {
      id: i.id,
      name: i.name,
      section: (i.marketSection === "Mercearia" ? DRAWER[i.category] : SECTION[i.marketSection]) ?? i.marketSection,
      basic: i.isHouseholdBasic,
      hasIt: row ? row.hasIt : false,
      alwaysHave: row ? row.alwaysHave : i.isHouseholdBasic,
      expiresOn: row?.expiresOn ?? null,
      custom: Boolean(row),
    };
  });
  return <PantryEditor entries={entries} today={dateIn(TIMEZONE, new Date())} />;
}
