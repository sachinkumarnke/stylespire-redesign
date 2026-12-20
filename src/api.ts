// Client API helper: pehle /api try karo, fail ho to local/demo fallback caller sambhalta hai.
export async function api(path:string, options:any={}) {
  try {
    const res = await fetch(path, { headers:{"Content-Type":"application/json"}, ...options });
    const json = await res.json().catch(()=>null);
    if (!res.ok || !json) return { ok:false, error:"api_unavailable", demo:true };
    return json;
  } catch { return { ok:false, error:"api_unavailable", demo:true }; }
}
