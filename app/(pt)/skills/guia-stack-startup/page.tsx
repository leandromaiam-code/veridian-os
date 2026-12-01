import type { Metadata } from "next";
import { GuiaStackStartup } from "@/components/skills/guia-stack-startup";

export const metadata: Metadata = {
  title: "A stack da sua startup no Claude Code · Veriddan",
  description: "Como conectar Supabase, Vercel, Stripe, GitHub e as outras ferramentas da stack no Claude Code, com o comando de cada uma.",
  alternates: { canonical: "/skills/guia-stack-startup" },
};

export default function Page() {
  return <GuiaStackStartup />;
}
