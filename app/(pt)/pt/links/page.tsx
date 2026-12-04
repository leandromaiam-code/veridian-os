import type { Metadata } from "next";
import { PaginaLinks } from "@/components/links/pagina";

export const metadata: Metadata = {
  title: "Veriddan — Links",
  description: "Mentoria de IA para Negócios, treinamentos in company, CRM/ERP personalizado, aceleração de startups e Empreenda com IA.",
  alternates: { canonical: "/pt/links" },
  openGraph: {
    title: "Veriddan — AI Studio",
    description: "IA aplicada a negócios. Escolha por onde quer começar.",
    url: "https://studio.veriddan.com/pt/links",
    locale: "pt_BR",
  },
};

export default function LinksPage() {
  return <PaginaLinks />;
}
