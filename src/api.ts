// Client API helper. Server ka asal error message caller ko milta hai —
// failure ko chhupakar "saved" nahi dikhate. Network fail ho to
// {ok:false, error:"api_unavailable"} aur caller local/demo fallback sambhalta hai.
export async function api(path: string, options: any = {}) {
  try {
    const res = await fetch(path, { headers: { "Content-Type": "application/json" }, ...options });
    const json = await res.json().catch(() => null);
    if (!json) return { ok: false, error: `api_unavailable (${res.status})`, status: res.status };
    return { ...json, status: res.status };
  } catch {
    return { ok: false, error: "api_unavailable", status: 0 };
  }
}
