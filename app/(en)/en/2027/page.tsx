import type { Metadata } from "next";
import { Pagina2027 } from "@/components/ano-2027/pagina";

export const metadata: Metadata = {
  title: "2027 · AI agents — Veriddan",
  description: "How to start 2027 ahead of the competition with AI agents.",
  alternates: { canonical: "/en/2027" },
  robots: { index: false },
};

export default function Year2027Page() {
  return <Pagina2027 en />;
}
