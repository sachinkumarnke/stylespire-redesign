import { supabaseConfigured, supa } from "@/server";
export async function GET() {
  let rows:any[] = [];
  if (supabaseConfigured()) {
    try { rows = await supa("orders?select=order_no,customer_name,customer_phone,total,status,payment,created_at&order=created_at.desc"); } catch { rows = []; }
  }
  const header = "order_no,customer_name,customer_phone,total,status,payment,created_at";
  const csv = [header, ...rows.map((r:any)=>[r.order_no,r.customer_name,r.customer_phone,r.total,r.status,r.payment,r.created_at]
    .map((v:any)=>`"${String(v??"").replace(/"/g,'""')}"`).join(","))].join("\n");
  return new Response(csv, { headers: { "content-type":"text/csv",
    "content-disposition":"attachment; filename=stylespire-orders.csv" } });
}
