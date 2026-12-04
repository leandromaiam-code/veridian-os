import type { Metadata } from "next";
import { SuperAgent } from "@/components/skills/superagent";

export const metadata: Metadata = {
  title: "SuperAgent: o guia de implantação · Veriddan",
  description: "A arquitetura de IA que usamos e implantamos nos clientes: Claude Code no computador, na nuvem e no celular, Codex de reserva, as skills self-learning-agent e governance-agent e o guia das ferramentas.",
  alternates: { canonical: "/skills/superagent" },
  openGraph: {
    title: "SuperAgent: o guia de implantação",
    description: "A arquitetura, o passo a passo, as skills e o comando de cada ferramenta.",
    url: "https://studio.veriddan.com/skills/superagent",
    images: [{ url: "https://studio.veriddan.com/skills/superagent.png", width: 1080, height: 1350 }],
    locale: "pt_BR",
    type: "website",
  },
};

export default function Page() {
  return <SuperAgent />;
}
