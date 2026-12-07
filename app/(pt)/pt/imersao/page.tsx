import type { Metadata } from "next";
import { PaginaImersao } from "@/components/imersao/pagina";

export const metadata: Metadata = {
  title: "Imersão · Projeto real de AI Agent na indústria — Veriddan",
  description: "7, 8 e 9 de janeiro, ao vivo no Zoom. Comece o ano preparado para essa nova era.",
  alternates: { canonical: "/pt/imersao" },
  openGraph: {
    title: "Imersão · Projeto real de AI Agent na indústria",
    description: "7, 8 e 9 de janeiro, ao vivo no Zoom. Comece o ano preparado para essa nova era.",
    url: "https://studio.veriddan.com/pt/imersao",
    locale: "pt_BR",
  },
};

export default function ImersaoPage() {
  return <PaginaImersao />;
}
