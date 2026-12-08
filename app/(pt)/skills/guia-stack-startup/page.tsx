import type { Metadata } from "next";
import { GuiaStackStartup } from "@/components/skills/guia-stack-startup";

export const metadata: Metadata = {
  title: "Guia STARTUP: 20 itens do site real e a stack no Claude Code · Veriddan",
  description: "Os 20 itens que fazem um site feito com IA parecer real e como conectar Supabase, Vercel, Stripe, GitHub e o resto da stack no Claude Code.",
  alternates: { canonical: "/skills/guia-stack-startup" },
};

export default function Page() {
  return <GuiaStackStartup />;
}
