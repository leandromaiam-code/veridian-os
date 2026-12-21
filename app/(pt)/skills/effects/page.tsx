import type { Metadata } from "next";
import { SkillEffects } from "@/components/skills/effects";

const descricao = "Um clipe, 7 edições. A skill do Claude Code que edita o seu vídeo com um comando.";

export const metadata: Metadata = {
  title: "/effects — skill de edição de vídeo para o Claude Code · Veriddan",
  description: descricao,
  alternates: { canonical: "/skills/effects" },
  openGraph: {
    title: "/effects: 7 edições de vídeo no Claude Code",
    description: descricao,
    url: "https://studio.veriddan.com/skills/effects",
    images: ["https://studio.veriddan.com/skills/effects/spotlight.jpg"],
    locale: "pt_BR",
    type: "website",
  },
};

export default function Page() {
  return <SkillEffects />;
}
