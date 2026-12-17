import type { Metadata } from "next";
import { MatrizErp } from "@/components/skills/matriz-erp";

export const metadata: Metadata = {
  title: "Matriz comparativa de ERPs · Veriddan",
  description: "NetSuite, SAP, Dynamics, TOTVS, Senior, Sankhya, Odoo e a opção sob medida lado a lado: porte, prazo, investimento, fiscal brasileiro e agentes de IA.",
  alternates: { canonical: "/skills/matriz-erp" },
};

export default function Page() {
  return <MatrizErp />;
}
