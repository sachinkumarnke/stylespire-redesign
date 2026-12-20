import { ok, fail, supabaseConfigured, supa, dataSource } from "@/server";

// Admin login flow:
// - Supabase mode (production + dev dono): email/password server par Supabase
//   Auth REST (auth/v1/token?grant_type=password, anon key) se verify hota
//   hai, phir email `admins` table me check hota hai. Access token httpOnly
//   cookie (ss_admin_token) me jata hai — JS use padh nahi sakta. Har
//   /api/admin/* route us token ko auth/v1/user + admins table se dobara
//   verify karta hai (requireAdmin).
// - Demo mode (Supabase env nahi): demo login SIRF local dev
//   (NODE_ENV!=="production") me. Production me demo login band hai.
const cookie = (name: string, value: string, maxAge: number) =>
  `${name}=${encodeURIComponent(value)}; Path=/; HttpOnly; SameSite=Lax; Max-Age=${maxAge}` +
  (process.env.NODE_ENV === "production" ? "; Secure" : "");

export async function POST(req: Request) {
  const { email, password } = await req.json().catch(() => ({}));
  const mail = String(email || "").trim().toLowerCase();
  if (!mail || !password) return fail("Email aur password dein");

  if (!supabaseConfigured()) {
    if (process.env.NODE_ENV === "production")
      return fail("Supabase env set nahi hai — production me demo login band hai. Netlify env vars check karein.", 503);
    if (mail === "admin@stylespire.local" && password === "admin123") {
      const res = ok({ email: mail, dataSource: "demo" }, true);
      res.headers.append("Set-Cookie", cookie("ss_demo_admin", "1", 86400));
      return res;
    }
    return fail("Email ya password galat hai", 401);
  }

  const url = process.env.NEXT_PUBLIC_SUPABASE_URL || process.env.SUPABASE_URL;
  const anon = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  if (!anon) return fail("NEXT_PUBLIC_SUPABASE_ANON_KEY env set nahi hai — Netlify env vars me dalen", 503);
  try {
    const authRes = await fetch(`${url}/auth/v1/token?grant_type=password`, {
      method: "POST", cache: "no-store",
      headers: { apikey: anon, "Content-Type": "application/json" },
      body: JSON.stringify({ email: mail, password }),
    });
    const auth = await authRes.json().catch(() => null);
    if (!authRes.ok || !auth?.access_token)
      return fail("Email ya password galat hai — Supabase Authentication me banaya user use karein", 401);
    const admins = await supa(`admins?email=eq.${encodeURIComponent(mail)}&select=email`);
    if (!admins?.length)
      return fail(`Login sahi hai par ye email admins table me nahi hai. SQL Editor me chalayein: insert into admins (email) values ('${mail}') on conflict (email) do nothing;`, 403);
    const res = ok({ email: mail, dataSource: "supabase" });
    res.headers.append("Set-Cookie", cookie("ss_admin_token", auth.access_token, auth.expires_in || 3600));
    return res;
  } catch (e: any) {
    return fail(`Login nahi hua: ${e?.message || "network error"}`, 502);
  }
}

// Logout: dono cookies saaf.
export async function DELETE() {
  const res = ok({ loggedOut: true, dataSource: dataSource() });
  res.headers.append("Set-Cookie", cookie("ss_admin_token", "", 0));
  res.headers.append("Set-Cookie", cookie("ss_admin_refresh", "", 0));
  res.headers.append("Set-Cookie", cookie("ss_demo_admin", "", 0));
  return res;
}
