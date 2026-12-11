/* Same-origin health check for the analysis server. The browser asks this
   route instead of calling the API directly, so a sleeping server shows up as
   { ok: false } with a normal 200 reply rather than a red error in the
   browser console. */
export const dynamic = "force-dynamic";

const BACKEND = (process.env.BACKEND_URL || process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000").replace(/\/+$/, "");

export async function GET() {
  try {
    const res = await fetch(`${BACKEND}/healthz`, { cache: "no-store", signal: AbortSignal.timeout(5000) });
    return Response.json({ ok: res.ok }, { headers: { "Cache-Control": "no-store" } });
  } catch {
    return Response.json({ ok: false }, { headers: { "Cache-Control": "no-store" } });
  }
}
