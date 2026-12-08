// Link curto de convite mandado no Direct: /convite/<post> abre o funil já com a UTM do post.
// A página intermediária tem título neutro, para a prévia do link não mostrar o nome do projeto.
const CONVITES: Record<string, string> = { next: "next-ai-startups", take: "take-ia" };

export async function GET(request: Request, { params }: { params: Promise<{ post: string }> }) {
  const { post } = await params;
  const campanha = Object.hasOwn(CONVITES, post) ? CONVITES[post] : null;
  if (!campanha) return new Response("Convite não encontrado", { status: 404, headers: { "Content-Type": "text/plain; charset=utf-8" } });
  const ig = (new URL(request.url).searchParams.get("ig") || "").replace(/[^a-z0-9._]/gi, "").slice(0, 40);
  const destino = `/pt/empreenda?utm_source=instagram&utm_medium=direct&utm_campaign=${campanha}${ig ? `&ig=${ig}` : ""}`;
  const html = `<!doctype html><html lang="pt-BR"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Seu convite</title><meta name="description" content="Toque para abrir o seu convite."><meta name="robots" content="noindex">
<meta property="og:title" content="Seu convite"><meta property="og:description" content="Toque para abrir o seu convite."><meta property="og:type" content="website">
<script>location.replace(${JSON.stringify(destino)})</script></head>
<body style="font-family:system-ui,sans-serif;text-align:center;padding:30vh 24px"><a href="${destino.replace(/&/g, "&amp;")}">Abrir o meu convite</a></body></html>`;
  return new Response(html, { headers: { "Content-Type": "text/html; charset=utf-8", "Cache-Control": "no-store" } });
}
