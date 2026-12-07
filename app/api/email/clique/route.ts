import { dadosDoEmail, registrarEmail } from "@/lib/email-rastreio";

/* GET /api/email/clique?l=<lead>&c=<campanha>&e=<n>&u=/pt/imersao: registra o clique
 * e leva para a página do Studio com as UTMs do e-mail. Só aceita caminho interno. */
export async function GET(request: Request) {
  const url = new URL(request.url);
  const d = dadosDoEmail(url);
  const bruto = url.searchParams.get("u") || "/pt/imersao";
  const caminho = /^\/[a-z0-9/_-]*$/i.test(bruto) && !bruto.startsWith("//") ? bruto : "/pt/imersao";
  await registrarEmail("email:clique", d, request, caminho);
  const destino = new URL(caminho, "https://studio.veriddan.com");
  destino.searchParams.set("utm_source", "email");
  destino.searchParams.set("utm_medium", "email");
  destino.searchParams.set("utm_campaign", `${d.campanha}-${d.email}`);
  return Response.redirect(destino.toString(), 302);
}
