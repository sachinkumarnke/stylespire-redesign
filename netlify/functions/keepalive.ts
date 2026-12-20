// Scheduled keepalive: Supabase free project ko pause hone se bachata hai.
// Env set na ho to no-op 200 (demo mode).
export default async () => {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL || process.env.SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !key) return new Response(JSON.stringify({ ok: true, demo: true, note: "Supabase env not set, keepalive skipped" }), { status: 200, headers: { "content-type": "application/json" } });
  try {
    const res = await fetch(`${url}/rest/v1/settings?select=key&limit=1`, { headers: { apikey: key, Authorization: `Bearer ${key}` } });
    return new Response(JSON.stringify({ ok: res.ok, status: res.status }), { status: 200, headers: { "content-type": "application/json" } });
  } catch (e:any) {
    return new Response(JSON.stringify({ ok: false, error: String(e?.message || e) }), { status: 200, headers: { "content-type": "application/json" } });
  }
};
export const config = { schedule: "0 6 */3 * *" };
