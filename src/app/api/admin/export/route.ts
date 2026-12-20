import { fail, supabaseConfigured, supa, requireAdmin } from "@/server";

// CSV export: ?type=orders (default) | products | customers. Admin-only.
const esc = (v: any) => `"${String(v ?? "").replace(/"/g, '""')}"`;
export async function GET(req: Request) {
  const auth = await requireAdmin(req); if (auth instanceof Response) return auth;
  const type = new URL(req.url).searchParams.get("type") || "orders";
  const spec: any = {
    orders: { q: "orders?select=order_no,customer_name,customer_phone,total,status,payment,created_at&order=created_at.desc",
      cols: ["order_no", "customer_name", "customer_phone", "total", "status", "payment", "created_at"] },
    products: { q: "products?select=slug,name,category_slug,price,compare_at,stock,sku,active&order=name",
      cols: ["slug", "name", "category_slug", "price", "compare_at", "stock", "sku", "active"] },
    customers: { q: "customers?select=name,phone,email,created_at&order=created_at.desc",
      cols: ["name", "phone", "email", "created_at"] },
  };
  const s = spec[type];
  if (!s) return fail("type orders|products|customers dein");
  let rows: any[] = [];
  if (supabaseConfigured()) {
    try { rows = await supa(s.q); }
    catch (e: any) { return fail(`Export nahi hua: ${e.message}`, 502); }
  }
  const csv = [s.cols.join(","), ...rows.map((r: any) => s.cols.map((c: string) => esc(r[c])).join(","))].join("\n");
  return new Response(csv, { headers: { "content-type": "text/csv; charset=utf-8",
    "content-disposition": `attachment; filename=stylespire-${type}.csv` } });
}
