import { NextResponse } from "next/server";
import { nota, rotulo, servicoDe } from "@/lib/links";

/* -----------------------------------------------------------------------------
 * POST /api/servicos — formulários da página de links (/pt/links).
 *
 * Cria o lead do Growth Project "Veriddan AI Studio" no Vortex (`vortex_leads`)
 * com o serviço escolhido e as respostas de qualificação, e avisa o Leandro no
 * WhatsApp. Mesmas chaves do funil Empreenda (só no servidor):
 * LEADS_SUPABASE_URL, LEADS_SUPABASE_SERVICE_KEY, LEADS_EVOLUTION_* e
 * LEADS_NOTIFY_NUMBER.
 * --------------------------------------------------------------------------- */

const COMPANY_ID = process.env.EMPREENDA_VORTEX_COMPANY_ID || "b4d016b3-3747-4259-8a5c-27522a865381";
const TENANT_ID = process.env.EMPREENDA_VORTEX_TENANT_ID || "e3155f9e-989c-4705-87f7-19a00d8fae10";

const limpa = (v: unknown, max: number) => (typeof v === "string" ? v.trim().slice(0, max) : "");

function telefone(v: string): string | null {
  const d = v.replace(/\D/g, "");
  if (d.length === 10 || d.length === 11) return `+55${d}`;
  if (d.length >= 12 && d.length <= 13) return `+${d}`;
  return null;
}

export async function POST(request: Request) {
  let body: Record<string, unknown>;
  try { body = await request.json(); } catch { return NextResponse.json({ ok: false, error: "invalid_json" }, { status: 400 }); }
  if (limpa(body.website, 200)) return NextResponse.json({ ok: true }); // honeypot

  const servico = servicoDe(limpa(body.servico, 40));
  const nome = limpa(body.nome, 120);
  const phone = telefone(limpa(body.whatsapp, 40));
  const emailBruto = limpa(body.email, 160).toLowerCase();
  const email = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailBruto) ? emailBruto : null;
  if (!servico || !nome || !phone || !email) return NextResponse.json({ ok: false, error: "missing_fields" }, { status: 400 });

  const url = process.env.LEADS_SUPABASE_URL;
  const key = process.env.LEADS_SUPABASE_SERVICE_KEY;
  if (!url || !key) return NextResponse.json({ ok: false, error: "storage_unavailable" }, { status: 503 });

  // Só as respostas que existem no formulário do serviço.
  const r: Record<string, string> = {};
  const bruto = (body.respostas && typeof body.respostas === "object" ? body.respostas : {}) as Record<string, unknown>;
  for (const p of servico.perguntas) {
    const v = limpa(bruto[p.campo], 40);
    if (p.opcoes.some((o) => o.v === v)) r[p.campo] = v;
  }
  const linhas = servico.perguntas.filter((p) => r[p.campo]).map((p) => `${p.titulo} ${rotulo(servico, p.campo, r[p.campo])}`);
  const teste = /^\[teste\]/i.test(nome);
  const utm = (body.utm && typeof body.utm === "object" ? body.utm : {}) as Record<string, unknown>;
  const pagina = servico.pagina ?? "/pt/links";
  const notes = `${servico.pagina ? "Registro de interesse" : "Página de links"}: ${servico.titulo}\n\n${linhas.join("\n")}`;

  const res = await fetch(`${url}/rest/v1/vortex_leads`, {
    method: "POST",
    headers: { apikey: key, Authorization: `Bearer ${key}`, "Content-Type": "application/json", Prefer: "return=minimal" },
    body: JSON.stringify({
      company_id: COMPANY_ID, tenant_id: TENANT_ID, name: nome, email, phone, segment: servico.titulo,
      source: "website", bucket: "captacao", score: nota(r), notes,
      tags: [servico.tag ?? `Links · ${servico.titulo}`, ...(teste ? ["teste"] : [])],
      metadata: {
        origem: servico.pagina ? servico.slug : `links-${servico.slug}`,
        servico: servico.titulo,
        landing_page: `https://studio.veriddan.com${pagina}`,
        utm_source: limpa(utm.utm_source, 120) || null,
        utm_medium: limpa(utm.utm_medium, 120) || null,
        utm_campaign: limpa(utm.utm_campaign, 120) || null,
        utm_content: limpa(utm.utm_content, 120) || null,
        respostas: r,
      },
    }),
  }).catch(() => null);
  if (!res || !res.ok) return NextResponse.json({ ok: false, error: "storage_failed" }, { status: 503 });

  const evoUrl = process.env.LEADS_EVOLUTION_URL, evoKey = process.env.LEADS_EVOLUTION_APIKEY, inst = process.env.LEADS_EVOLUTION_INSTANCE, numero = process.env.LEADS_NOTIFY_NUMBER;
  if (!teste && evoUrl && evoKey && inst && numero) {
    const text = `${servico.pagina ? "Novo interessado" : "Novo lead na página de links"}: ${servico.titulo}\n\n${nome}\nWhatsApp: ${phone}${email ? `\nE-mail: ${email}` : ""}\n\n${linhas.join("\n")}`.slice(0, 3500);
    await fetch(`${evoUrl.replace(/\/$/, "")}/message/sendText/${inst}`, {
      method: "POST", headers: { apikey: evoKey, "Content-Type": "application/json" },
      body: JSON.stringify({ number: numero, text }), signal: AbortSignal.timeout(8000),
    }).catch(() => null);
  }
  return NextResponse.json({ ok: true });
}
