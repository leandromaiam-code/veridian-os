import type { Metadata } from "next";
import { Pagina2027 } from "@/components/ano-2027/pagina";

export const metadata: Metadata = {
  title: "2027 · Agentes de IA — Veriddan",
  description: "Como começar 2027 à frente da concorrência com agentes de IA.",
  alternates: { canonical: "/pt/2027" },
  robots: { index: false },
};

export default function Ano2027Page() {
  return <Pagina2027 />;
}
