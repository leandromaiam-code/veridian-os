import { dadosDoEmail, registrarEmail } from "@/lib/email-rastreio";

/* GET /api/email/abriu?l=<lead>&c=<campanha>&e=<n>: pixel de abertura. */
const GIF = Buffer.from("R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7", "base64");

export async function GET(request: Request) {
  await registrarEmail("email:abertura", dadosDoEmail(new URL(request.url)), request);
  return new Response(GIF, { headers: { "Content-Type": "image/gif", "Cache-Control": "no-store, no-cache, must-revalidate, max-age=0" } });
}
