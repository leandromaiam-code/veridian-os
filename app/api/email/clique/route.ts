import { dadosDoEmail, registrarEmail } from "@/lib/email-rastreio";
import { AGENDA_URL } from "@/lib/empreenda";

/* Destinos fora do Studio, só pelo nome: nunca um endereço livre, para o link não servir de desvio. */
const DESTINOS: Record<string, string> = {
  agenda: AGENDA_URL,
  site: "https://veriddan.com",
};

/* GET /api/email/clique?l=<lead>&c=<campanha>&e=<n>&u=/pt/imersao: registra o clique
 * e leva para a página do Studio com as UTMs do e-mail. `u` aceita caminho interno
 * ou um nome de DESTINOS (agenda, site). */
export async function GET(request: Request) {
  const url = new URL(request.url);
  const d = dadosDoEmail(url);
  const bruto = url.searchParams.get("u") || "/pt/imersao";
  const externo = Object.hasOwn(DESTINOS, bruto) ? DESTINOS[bruto] : null;
  if (externo) {
    await registrarEmail("email:clique", d, request, bruto);
    return new Response(null, { status: 302, headers: { Location: externo, "Cache-Control": "no-store" } });
  }
  const caminho = /^\/[a-z0-9/_-]*$/i.test(bruto) && !bruto.startsWith("//") ? bruto : "/pt/imersao";
  await registrarEmail("email:clique", d, request, caminho);
  const destino = new URL(caminho, "https://studio.veriddan.com");
  destino.searchParams.set("utm_source", "email");
  destino.searchParams.set("utm_medium", "email");
  destino.searchParams.set("utm_campaign", `${d.campanha}-${d.email}`);
  return Response.redirect(destino.toString(), 302);
}
