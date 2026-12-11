/* Same-origin "who am I" check. Visitors who aren't logged in are normal, so
   this answers { user: null } with a 200 instead of the API's 401, which
   would show up as a red error in the browser console on every first visit. */
export const dynamic = "force-dynamic";

const BACKEND = (process.env.BACKEND_URL || process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000").replace(/\/+$/, "");
const headers = { "Cache-Control": "no-store" };

export async function GET(request: Request) {
  try {
    const res = await fetch(`${BACKEND}/auth/me`, {
      headers: { cookie: request.headers.get("cookie") ?? "" },
      cache: "no-store",
      signal: AbortSignal.timeout(8000),
    });
    if (res.status === 401) return Response.json({ user: null }, { headers });
    if (!res.ok) return Response.json({ error: "unavailable" }, { status: 502, headers });
    return Response.json(await res.json(), { headers });
  } catch {
    return Response.json({ error: "unavailable" }, { status: 502, headers });
  }
}
