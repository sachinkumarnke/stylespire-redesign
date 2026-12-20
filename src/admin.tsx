"use client";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { money, catName } from "./data";
import { useStore } from "./store";
import { Empty, useTitle, imgFallback } from "./components";
import { resolveImage } from "./images";
import { Icon } from "./icons";
import { api } from "./api";

// Emerald Noir admin. Data-source sach: server env se computed
// (/api/settings/public -> dataSource). Supabase mode me har read/write
// /api/admin/* se asal DB me jata hai; failure par honest error toast,
// localStorage par chup-chaap fallback nahi. Demo mode (env nahi, sirf
// local dev) me edits is browser ke localStorage me rehte hain aur chip
// par wahi likha hota hai. No preloader / 3D / custom cursor in admin.

type DataSource = "loading" | "supabase" | "demo" | "error";
let dsPromise: Promise<DataSource> | null = null;
function fetchDataSource(): Promise<DataSource> {
  if (!dsPromise) dsPromise = api("/api/settings/public").then((r: any) =>
    r?.ok ? (r.data?.dataSource === "supabase" || r.dataSource === "supabase" ? "supabase" : "demo") : "error");
  return dsPromise;
}
function useDataSource(): DataSource {
  const [ds, setDs] = useState<DataSource>("loading");
  useEffect(() => { let live = true; fetchDataSource().then(v => { if (live) setDs(v); }); return () => { live = false; }; }, []);
  return ds;
}
// Supabase mode me endpoint se data; demo mode me data=null (caller local store use karta hai).
function useRemote(path: string) {
  const ds = useDataSource();
  const [state, setState] = useState<any>({ loading: true, data: null, error: "" });
  const reload = useCallback(async () => {
    if (ds !== "supabase") { setState({ loading: ds === "loading", data: null, error: "" }); return; }
    setState((s: any) => ({ ...s, loading: true, error: "" }));
    const r: any = await api(path);
    if (r?.ok) setState({ loading: false, data: r.data, error: "" });
    else setState({ loading: false, data: null, error: r?.error || "Data load nahi hua" });
  }, [ds, path]);
  useEffect(() => { reload(); }, [reload]);
  return { ds, ...state, reload, setData: (data: any) => setState((s: any) => ({ ...s, data })) };
}
// Write helper: supabase mode me API, fail = error toast + false (local apply nahi).
// Demo mode me demoApply() localStorage me, toast me "(local demo)" sach ke saath.
function useAdminWrite(ds: DataSource) {
  const { setToast } = useStore();
  return useCallback(async (path: string, method: string, body: any,
    opts: { demoApply?: () => void; success: string }): Promise<any> => {
    if (ds === "demo") { opts.demoApply?.(); setToast(`${opts.success} (local demo — sirf is browser me)`); return { demo: true }; }
    if (ds !== "supabase") { setToast("Data source check ho raha hai — ek second ruken"); return null; }
    const r: any = await api(path, { method, body: body ? JSON.stringify(body) : undefined });
    if (r?.ok) { setToast(opts.success); return r.data ?? { saved: true }; }
    setToast(`Save nahi hua: ${r?.error || "server error"}`);
    return null;
  }, [ds, setToast]);
}

export function DataSourceChip({ ds }: { ds: DataSource }) {
  if (ds === "loading") return <span className="data-chip is-loading">Data source check ho raha hai…</span>;
  if (ds === "supabase") return <span className="data-chip is-supabase"><span className="data-chip-dot" />Supabase connected</span>;
  if (ds === "demo") return <span className="data-chip is-demo"><span className="data-chip-dot" />Local demo data: changes stay in this browser</span>;
  return <span className="data-chip is-error"><span className="data-chip-dot" />Server se data source confirm nahi hua</span>;
}
const STATUS_LABEL: any = { pending: "Pending", confirmed: "Confirmed", packed: "Packed", shipped: "Shipped", delivered: "Delivered", cancelled: "Cancelled" };
export function StatusBadge({ status }: { status: string }) {
  return <span className={`status-badge status-${status}`}>{STATUS_LABEL[status] || status}</span>;
}
function LocalIcon({ d, size = 19 }: { d: string; size?: number }) {
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.75} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={d} /></svg>;
}
const PATHS = {
  eye: "M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12Z M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z",
  eyeOff: "M4 4l16 16M9.9 6.2A9.6 9.6 0 0 1 12 5.5c6 0 9.5 6.5 9.5 6.5a17.6 17.6 0 0 1-3 3.7M6.1 8A16.9 16.9 0 0 0 2.5 12S6 18.5 12 18.5c1.2 0 2.3-.3 3.3-.7",
  logout: "M9 21H6a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h3M16 17l5-5-5-5M21 12H9",
  external: "M14 4h6v6M20 4L11 13M19 13.5V19a1.5 1.5 0 0 1-1.5 1.5h-12A1.5 1.5 0 0 1 4 19V7a1.5 1.5 0 0 1 1.5-1.5H11",
  download: "M12 4v11m0 0 4.5-4.5M12 15 7.5 10.5M4 20h16",
  plus: "M12 5v14M5 12h14",
  pencil: "M16.5 4.5 19.5 7.5 9 18l-4 1 1-4Z",
  chevL: "m14.5 6-6 6 6 6",
  chevR: "m9.5 6 6 6-6 6",
  up: "m6 14.5 6-6 6 6",
  down: "m6 9.5 6 6 6-6",
};
function LoadingRows() {
  return <div className="admin-loading" aria-busy="true">{[1, 2, 3].map(i => <div key={i} className="admin-skeleton" />)}</div>;
}
function ErrorPanel({ error, reload }: { error: string; reload: () => void }) {
  return <div className="panel admin-error" role="alert">
    <Icon name="alert" size={22} /><div><b>Data load nahi hua</b><p className="muted">{error}</p></div>
    <button className="btn btn-outline btn-sm" onClick={reload}>Dobara Try Karein</button></div>;
}
function ConfirmModal({ text, onYes, onNo }: { text: string; onYes: () => void; onNo: () => void }) {
  return <div className="admin-modal-backdrop" role="dialog" aria-modal="true">
    <div className="admin-modal glass"><p>{text}</p>
      <div style={{ display: "flex", gap: 10, justifyContent: "flex-end" }}>
        <button className="btn btn-outline btn-sm" onClick={onNo}>Cancel</button>
        <button className="btn btn-sm" onClick={onYes}>Haan, Pakka</button>
      </div></div></div>;
}

const NAV = [["/admin", "chart", "Dashboard"], ["/admin/products", "shirt", "Products"], ["/admin/categories", "grid", "Categories"],
["/admin/orders", "box", "Orders"], ["/admin/stock", "tag", "Stock"], ["/admin/coupons", "ticket", "Coupons"],
["/admin/customers", "users", "Customers"], ["/admin/reviews", "star", "Reviews"], ["/admin/settings", "settings", "Settings"]] as const;
const TITLES: any = { "/admin": "Dashboard", "/admin/products": "Products", "/admin/categories": "Categories", "/admin/orders": "Orders", "/admin/stock": "Stock", "/admin/coupons": "Coupons", "/admin/customers": "Customers", "/admin/reviews": "Reviews", "/admin/settings": "Settings" };

export function AdminShell({ children }: { children: any }) {
  const pathname = usePathname(); const router = useRouter();
  const ds = useDataSource();
  const { setAdminAuthed, theme, setTheme } = useStore();
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [email, setEmail] = useState("");
  useEffect(() => {
    try {
      setCollapsed(localStorage.getItem("ss-admin-collapsed") === "1");
      setEmail(localStorage.getItem("ss-admin-email") || "");
    } catch {}
  }, []);
  useEffect(() => { setMobileOpen(false); }, [pathname]);
  const toggleCollapsed = () => setCollapsed(c => { try { localStorage.setItem("ss-admin-collapsed", c ? "0" : "1"); } catch {} return !c; });
  const logout = async () => {
    await api("/api/admin/login", { method: "DELETE" });
    setAdminAuthed(false);
    try { localStorage.removeItem("ss-admin-email"); } catch {}
    dsPromise = null;
    router.push("/admin/login");
  };
  const title = TITLES[pathname] || (pathname.startsWith("/admin/orders/") ? "Order Detail"
    : pathname.startsWith("/admin/products/") ? "Product" : "Admin");
  return <div className={`admin${collapsed ? " admin-collapsed" : ""}`}>
    {mobileOpen && <button className="admin-scrim" aria-label="Menu band karein" onClick={() => setMobileOpen(false)} />}
    <aside className={`admin-side${mobileOpen ? " open" : ""}${collapsed ? " collapsed" : ""}`}>
      <span className="logo admin-logo"><span className="logo-mark">S</span>
        <span className="admin-nav-label">StyleSpire<small>ADMIN</small></span></span>
      <nav className="admin-nav" aria-label="Admin">
        {NAV.map(([href, icon, label]) => {
          const active = pathname === href || (href !== "/admin" && pathname.startsWith(href));
          return <Link key={href} href={href} className={`admin-nav-link${active ? " active" : ""}`} title={label}>
            <Icon name={icon} size={19} /><span className="admin-nav-label">{label}</span></Link>;
        })}
      </nav>
      <div className="admin-side-foot">
        <DataSourceChip ds={ds} />
        <button className="admin-nav-link admin-collapse-btn" onClick={toggleCollapsed} title="Sidebar chhota/bada karein">
          <LocalIcon d={collapsed ? PATHS.chevR : PATHS.chevL} /><span className="admin-nav-label">Collapse</span></button>
        <button className="admin-nav-link" onClick={logout}>
          <LocalIcon d={PATHS.logout} /><span className="admin-nav-label">Logout</span></button>
      </div>
    </aside>
    <div className="admin-main">
      <header className="admin-topbar glass">
        <button className="icon-btn admin-menu-btn" aria-label="Menu kholein" onClick={() => setMobileOpen(true)}><Icon name="menu" size={21} /></button>
        <h2 className="admin-topbar-title">{title}</h2>
        <DataSourceChip ds={ds} />
        <span style={{ flex: 1 }} />
        <Link className="btn btn-outline btn-sm" href="/"><LocalIcon d={PATHS.external} size={16} /> View Store</Link>
        <button className="icon-btn" aria-label="Dark light mode" onClick={() => setTheme(theme === "dark" ? "light" : "dark")}>
          <Icon name={theme === "dark" ? "sun" : "moon"} size={20} /></button>
        <span className="admin-user" title={email || "Admin"}><Icon name="user" size={18} />
          <span className="admin-user-email">{email || "Admin"}</span></span>
      </header>
      {children}
    </div>
  </div>;
}

export function AdminLoginPage() {
  useTitle("Admin Login");
  const router = useRouter(); const { setAdminAuthed } = useStore();
  const ds = useDataSource();
  const [email, setEmail] = useState(""); const [password, setPassword] = useState("");
  const [show, setShow] = useState(false); const [busy, setBusy] = useState(false); const [error, setError] = useState("");
  const submit = async (e: any) => {
    e.preventDefault(); setBusy(true); setError("");
    const r: any = await api("/api/admin/login", { method: "POST", body: JSON.stringify({ email, password }) });
    setBusy(false);
    if (r?.ok) {
      setAdminAuthed(true);
      try { localStorage.setItem("ss-admin-email", email.trim().toLowerCase()); } catch {}
      const next = new URLSearchParams(window.location.search).get("next") || "/admin";
      router.push(next.startsWith("/admin") ? next : "/admin");
    } else setError(r?.error || "Login nahi hua — dobara try karein");
  };
  return <main className="admin-login">
    <div className="admin-login-aurora" aria-hidden="true" />
    <div className="admin-login-card glass">
      <span className="logo" style={{ justifyContent: "center" }}><span className="logo-mark admin-monogram">S</span>
        <span>StyleSpire<small>COLLECTION · ADMIN</small></span></span>
      <h1 style={{ textAlign: "center", marginTop: 18 }}>Admin <span style={{ color: "var(--emerald)" }}>Login</span></h1>
      <p className="muted" style={{ textAlign: "center" }}>Store manage karne ke liye login karein.</p>
      <div style={{ display: "flex", justifyContent: "center", marginTop: 10 }}><DataSourceChip ds={ds} /></div>
      <form onSubmit={submit} style={{ marginTop: 18 }}>
        <div className="field"><label htmlFor="admin-email">Email</label>
          <input id="admin-email" type="email" value={email} onChange={e => setEmail(e.target.value)}
            autoComplete="username" placeholder="admin email" required /></div>
        <div className="field"><label htmlFor="admin-password">Password</label>
          <div className="admin-password-wrap">
            <input id="admin-password" type={show ? "text" : "password"} value={password}
              onChange={e => setPassword(e.target.value)} autoComplete="current-password" placeholder="password" required />
            <button type="button" className="icon-btn admin-eye" aria-label={show ? "Password chhupayein" : "Password dikhayein"}
              onClick={() => setShow(s => !s)}><LocalIcon d={show ? PATHS.eyeOff : PATHS.eye} /></button>
          </div></div>
        {error && <p className="err" role="alert">{error}</p>}
        <button className="btn btn-block" style={{ minHeight: 54 }} disabled={busy}>
          {busy ? "Login ho raha hai…" : "Login Karein"}</button>
        {ds === "supabase" && <p className="muted" style={{ fontSize: ".88rem", textAlign: "center" }}>
          Supabase Authentication me banaya gaya admin email use karein.</p>}
        {ds === "demo" && process.env.NODE_ENV !== "production" &&
          <p className="muted" style={{ fontSize: ".88rem", textAlign: "center" }}>Local dev demo login README me diya hai.</p>}
        {ds === "error" && <p className="err" style={{ textAlign: "center" }}>Server se jawab nahi aaya — page refresh karein.</p>}
      </form>
      <p style={{ textAlign: "center" }}><Link href="/" style={{ color: "var(--emerald)" }}>← Store par wapas</Link></p>
    </div></main>;
}

function SalesChart({ days }: { days: { label: string; total: number }[] }) {
  const [hover, setHover] = useState<number | null>(null);
  const max = Math.max(100, ...days.map(d => d.total));
  const W = 560, H = 200, base = 168;
  const x = (i: number) => 34 + i * ((W - 68) / Math.max(1, days.length - 1));
  const y = (v: number) => base - (v / max) * 128;
  const line = days.map((d, i) => `${i === 0 ? "M" : "L"}${x(i)},${y(d.total)}`).join(" ");
  const area = `${line} L${x(days.length - 1)},${base} L${x(0)},${base} Z`;
  return <div className="admin-chart">
    <svg viewBox={`0 0 ${W} ${H}`} style={{ width: "100%", height: "auto" }} role="img" aria-label="Last 7 din sales chart">
      <defs><linearGradient id="ss-area" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="var(--emerald)" stopOpacity="0.45" />
        <stop offset="100%" stopColor="var(--emerald)" stopOpacity="0.02" /></linearGradient></defs>
      {[0.25, 0.5, 0.75, 1].map(f => <g key={f}>
        <line x1="34" x2={W - 20} y1={y(max * f)} y2={y(max * f)} stroke="var(--border)" strokeDasharray="3 5" />
        <text x="30" y={y(max * f) + 4} textAnchor="end" fill="var(--muted)" fontSize="10">{Math.round(max * f)}</text></g>)}
      <path d={area} fill="url(#ss-area)" />
      <path d={line} fill="none" stroke="var(--emerald)" strokeWidth="3" strokeLinecap="round" />
      {days.map((d, i) => <g key={i}>
        <circle cx={x(i)} cy={y(d.total)} r={hover === i ? 7 : 5} fill="var(--emerald)"
          onMouseEnter={() => setHover(i)} onMouseLeave={() => setHover(null)}>
          <title>{`${d.label}: ${money(d.total)}`}</title></circle>
        <text x={x(i)} y={H - 8} textAnchor="middle" fill="var(--muted)" fontSize="12">{d.label}</text></g>)}
    </svg>
    {hover !== null && <div className="admin-chart-tip">{days[hover].label} · <b>{money(days[hover].total)}</b></div>}
    <table className="admin-chart-table"><caption className="muted">Chart data (table)</caption>
      <thead><tr>{days.map((d, i) => <th key={i}>{d.label}</th>)}</tr></thead>
      <tbody><tr>{days.map((d, i) => <td key={i}>{money(d.total)}</td>)}</tr></tbody></table>
  </div>;
}

export function AdminDashboard() {
  useTitle("Admin Dashboard");
  const store = useStore();
  const remote = useRemote("/api/admin/stats");
  const ds = remote.ds;
  const local = useMemo(() => {
    const orders = store.orders, products = store.products;
    const revenue = orders.filter((o: any) => o.status !== "cancelled").reduce((a: number, o: any) => a + o.total, 0);
    const days = [...Array(7)].map((_, i) => {
      const d = new Date(Date.now() - (6 - i) * 86400000);
      const total = orders.filter((o: any) => o.status !== "cancelled" && new Date(o.createdAt).toDateString() === d.toDateString())
        .reduce((a: number, o: any) => a + o.total, 0);
      const prevTotal = orders.filter((o: any) => o.status !== "cancelled" &&
        new Date(o.createdAt).toDateString() === new Date(d.getTime() - 7 * 86400000).toDateString())
        .reduce((a: number, o: any) => a + o.total, 0);
      return { label: d.toLocaleDateString("en-GB", { weekday: "short" }), total, prevTotal };
    });
    return { revenue, orders: orders.length, products: products.length,
      lowStock: products.filter((p: any) => p.stock <= 5).length,
      lowStockList: products.filter((p: any) => p.stock <= 5).slice(0, 5),
      pendingReviews: store.reviews.filter((r: any) => !r.approved).length,
      messages: store.messages.length, subscribers: store.subscribers.length,
      recentOrders: orders.slice(0, 5), sales7d: days };
  }, [store]);
  const s = ds === "supabase" ? remote.data : local;
  const exportCsv = () => {
    if (ds === "supabase") { window.location.href = "/api/admin/export?type=orders"; return; }
    const rows = [["order_no", "customer", "phone", "total", "status"],
      ...store.orders.map((o: any) => [o.orderNo, o.customer.name, o.customer.phone, o.total, o.status])];
    const blob = new Blob([rows.map(r => r.map(v => `"${String(v ?? "").replace(/"/g, '""')}"`).join(",")).join("\n")], { type: "text/csv" });
    const a = document.createElement("a"); a.href = URL.createObjectURL(blob); a.download = "stylespire-orders.csv"; a.click();
    URL.revokeObjectURL(a.href);
  };
  const week = s?.sales7d || [], weekTotal = week.reduce((a: number, d: any) => a + d.total, 0);
  const prevWeek = week.reduce((a: number, d: any) => a + (d.prevTotal || 0), 0);
  const delta = prevWeek > 0 ? Math.round(((weekTotal - prevWeek) / prevWeek) * 100) : null;
  const kpis = s ? [
    ["cash", money(s.revenue), "Total Sales", delta !== null ? `${delta >= 0 ? "+" : ""}${delta}% pichhle 7 din se` : null],
    ["box", s.orders, "Orders", null],
    ["shirt", s.products, "Products", null],
    ["alert", s.lowStock, "Low Stock (5 ya kam)", null],
  ] : [];
  return <AdminShell>
    <div className="admin-page-head"><h1>Dashboard</h1><DataSourceChip ds={ds} /></div>
    {ds === "supabase" && remote.loading && <LoadingRows />}
    {ds === "supabase" && remote.error && <ErrorPanel error={remote.error} reload={remote.reload} />}
    {s && <>
      <div className="kpis">
        {kpis.map(([icon, value, label, note]: any) => <div className="kpi" key={label}>
          <span className="kpi-icon"><Icon name={icon} size={20} /></span>
          <b>{value}</b>{label}{note && <div className="kpi-delta">{note}</div>}</div>)}
      </div>
      <div className="admin-quick-actions">
        <Link className="btn btn-sm" href="/admin/products/new"><LocalIcon d={PATHS.plus} size={16} /> Naya Product</Link>
        <Link className="btn btn-outline btn-sm" href="/admin/orders">Orders Dekhein</Link>
        <Link className="btn btn-outline btn-sm" href="/admin/stock">Stock Update</Link>
        <button className="btn btn-outline btn-sm" onClick={exportCsv}><LocalIcon d={PATHS.download} size={16} /> Orders CSV</button>
      </div>
      <div className="panel"><h3>Last 7 Din Sales</h3>
        {weekTotal === 0 ? <p className="muted">Abhi koi sale nahi — pehla order aate hi chart yahan dikhega.</p>
          : <SalesChart days={week} />}</div>
      <div className="two-col" style={{ marginTop: 18 }}>
        <div className="panel"><h3>Recent Orders</h3>
          {s.recentOrders.length === 0 ? <p className="muted">Abhi order nahi aaya. Store se test order karke dekhein.</p>
            : s.recentOrders.map((o: any) => <div className="summary-row" key={o.orderNo}>
              <Link href={`/admin/orders/${o.orderNo}`}>{o.orderNo}</Link><span>{o.customer.name}</span>
              <b>{money(o.total)}</b><StatusBadge status={o.status} /></div>)}
          <Link className="btn btn-outline btn-sm" href="/admin/orders">Saare Orders</Link></div>
        <div className="panel"><h3>Low Stock</h3>
          {s.lowStockList.length === 0 ? <p className="muted">Sab products ka stock theek hai.</p>
            : s.lowStockList.map((p: any) => <div className="summary-row" key={p.id}>
              <span>{p.name}</span><b className="low">{p.stock} bache</b></div>)}
          <Link className="btn btn-outline btn-sm" href="/admin/stock">Stock Manage Karein</Link></div>
      </div>
      <div className="panel" style={{ marginTop: 18 }}><h3>Jaankari</h3>
        <div className="summary-row"><span>Pending reviews</span><b>{s.pendingReviews}</b>
          <Link href="/admin/reviews">Dekhein</Link></div>
        <div className="summary-row"><span>Contact messages</span><b>{s.messages}</b>
          <Link href="/admin/customers">Dekhein</Link></div>
        <div className="summary-row"><span>Newsletter subscribers</span><b>{s.subscribers}</b>
          <Link href="/admin/customers">Dekhein</Link></div>
        <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginTop: 10 }}>
          <button className="btn btn-outline btn-sm" onClick={exportCsv}>Orders CSV Export</button>
          {ds === "supabase" && <a className="btn btn-outline btn-sm" href="/api/admin/export?type=products">Products CSV</a>}
          {ds === "supabase" && <a className="btn btn-outline btn-sm" href="/api/admin/export?type=customers">Customers CSV</a>}
        </div></div>
    </>}
  </AdminShell>;
}

export function AdminProductsPage() {
  useTitle("Admin Products");
  const store = useStore();
  const remote = useRemote("/api/admin/products");
  const write = useAdminWrite(remote.ds);
  const [q, setQ] = useState(""); const [cat, setCat] = useState("all"); const [stockF, setStockF] = useState("all");
  const [confirmId, setConfirmId] = useState<string | null>(null);
  const products = remote.ds === "supabase" ? (remote.data || []) : store.products;
  const list = products.filter((p: any) =>
    p.name.toLowerCase().includes(q.toLowerCase()) &&
    (cat === "all" || p.category === cat) &&
    (stockF === "all" || (stockF === "low" ? p.stock <= 5 : p.stock > 5)));
  const del = async (p: any) => {
    setConfirmId(null);
    const r = await write(`/api/admin/products?id=${encodeURIComponent(p.id)}`, "DELETE", null, {
      success: "Product delete ho gaya",
      demoApply: () => store.setProducts(store.products.filter((x: any) => x.id !== p.id)) });
    if (r && remote.ds === "supabase") remote.reload();
  };
  const inlineStock = async (p: any, value: string) => {
    const stock = Math.max(0, Math.floor(+value || 0));
    if (stock === p.stock) return;
    const r = await write("/api/admin/stock", "PATCH", { id: p.id, stock }, {
      success: "Stock update ho gaya",
      demoApply: () => store.setProducts(store.products.map((x: any) => x.id === p.id ? { ...x, stock } : x)) });
    if (r && remote.ds === "supabase") remote.setData(products.map((x: any) => x.id === p.id ? { ...x, stock } : x));
  };
  return <AdminShell>
    <div className="admin-page-head"><h1>Products ({products.length})</h1>
      <Link className="btn" href="/admin/products/new"><LocalIcon d={PATHS.plus} size={17} /> Naya Product</Link></div>
    <div className="admin-filters">
      <input placeholder="Product search…" value={q} onChange={e => setQ(e.target.value)} aria-label="Product search" />
      <select value={cat} onChange={e => setCat(e.target.value)} aria-label="Category filter">
        <option value="all">Saari Categories</option>
        {store.categories.map((c: any) => <option key={c.slug} value={c.slug}>{c.name}</option>)}</select>
      <select value={stockF} onChange={e => setStockF(e.target.value)} aria-label="Stock filter">
        <option value="all">Saara Stock</option><option value="low">Low Stock</option><option value="ok">Stock Theek</option></select>
    </div>
    {remote.ds === "supabase" && remote.loading && <LoadingRows />}
    {remote.ds === "supabase" && remote.error && <ErrorPanel error={remote.error} reload={remote.reload} />}
    {list.length === 0 && !remote.loading ? <Empty icon="shirt" text="Koi product nahi mila" cta="Naya Product" href="/admin/products/new" />
    : <>
      <div className="table-wrap admin-table-wrap"><table className="admin-table">
        <thead><tr><th>Photo</th><th>Naam</th><th>Category</th><th>Price</th><th>Stock</th><th>Action</th></tr></thead>
        <tbody>{list.map((p: any) => <tr key={p.id}>
          <td><img decoding="async" loading="lazy" src={resolveImage(p.image)} alt="" style={{ width: 48, height: 58, objectFit: "cover", borderRadius: 8 }} onError={imgFallback} /></td>
          <td><b>{p.name}</b><div className="muted">{p.sku}</div></td><td>{catName(p.category)}</td>
          <td>{money(p.price)}</td>
          <td><input type="number" defaultValue={p.stock} key={`${p.id}-${p.stock}`} className={p.stock <= 5 ? "low admin-stock-input" : "admin-stock-input"}
            aria-label={`${p.name} stock`} onBlur={e => inlineStock(p, e.target.value)} /></td>
          <td><Link className="btn btn-outline btn-sm" href={`/admin/products/${p.id}`}><LocalIcon d={PATHS.pencil} size={15} /> Edit</Link>{" "}
            <button className="btn btn-outline btn-sm" onClick={() => setConfirmId(p.id)}>Delete</button></td>
        </tr>)}</tbody></table></div>
      <div className="admin-cards">{list.map((p: any) => <div className="admin-card panel" key={p.id}>
        <img decoding="async" loading="lazy" src={resolveImage(p.image)} alt="" onError={imgFallback} />
        <div><b>{p.name}</b><div className="muted">{catName(p.category)} · {money(p.price)}</div>
          <div className={p.stock <= 5 ? "low" : "muted"}>Stock: {p.stock}</div>
          <div style={{ display: "flex", gap: 8, marginTop: 8 }}>
            <Link className="btn btn-outline btn-sm" href={`/admin/products/${p.id}`}>Edit</Link>
            <button className="btn btn-outline btn-sm" onClick={() => setConfirmId(p.id)}>Delete</button></div></div>
      </div>)}</div>
    </>}
    {confirmId && <ConfirmModal text="Product delete karein? Ye wapas nahi aayega."
      onNo={() => setConfirmId(null)} onYes={() => del(products.find((p: any) => p.id === confirmId))} />}
  </AdminShell>;
}

export function AdminProductFormPage({ id }: { id?: string }) {
  useTitle(id ? "Product Edit" : "Naya Product");
  const router = useRouter();
  const store = useStore();
  const remote = useRemote("/api/admin/products");
  const write = useAdminWrite(remote.ds);
  const [saving, setSaving] = useState(false);
  const [form, setForm] = useState<any>(null);
  const [variantStock, setVariantStock] = useState<Record<string, number>>({});
  const [newImage, setNewImage] = useState("");
  const products = remote.ds === "supabase" ? (remote.data || []) : store.products;
  const existing = id ? products.find((p: any) => p.id === id) : null;
  useEffect(() => {
    if (form || remote.ds === "loading" || (remote.ds === "supabase" && remote.loading)) return;
    const base = existing || { name: "", category: store.categories[0]?.slug || "panjabi", sub: "", price: 1100, compareAt: 1350,
      stock: 20, image: "/images/img-01.jpg", rawImages: ["/images/img-01.jpg"], sizes: ["M", "L", "XL"],
      colours: ["Black"], description: "", tags: [], variants: [] };
    setForm({ ...base, rawImages: base.rawImages?.length ? base.rawImages : [base.image || "/images/img-01.jpg"] });
    const vs: Record<string, number> = {};
    (base.variants || []).forEach((v: any) => { vs[`${v.size}|${v.colour}`] = v.stock; });
    setVariantStock(vs);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [remote.ds, remote.loading, existing?.id]);
  if (id && remote.ds !== "loading" && !remote.loading && !existing && !form)
    return <AdminShell><Empty text="Product nahi mila" cta="Products" href="/admin/products" /></AdminShell>;
  if (!form) return <AdminShell><LoadingRows /></AdminShell>;
  const set = (k: string, v: any) => setForm({ ...form, [k]: v });
  const cat = store.categories.find((c: any) => c.slug === form.category);
  const images: string[] = form.rawImages || [];
  const moveImage = (i: number, dir: number) => {
    const next = [...images]; const j = i + dir;
    if (j < 0 || j >= next.length) return;
    [next[i], next[j]] = [next[j], next[i]]; set("rawImages", next);
  };
  const matrixTotal = Object.values(variantStock).reduce((a, b) => a + (+b || 0), 0);
  const save = async (e: any) => {
    e.preventDefault();
    if (!form.name.trim() || !(+form.price > 0)) { store.setToast("Naam aur sahi price dein"); return; }
    const slug = existing ? existing.slug
      : form.name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
    const variants = (form.sizes?.length && form.colours?.length)
      ? form.sizes.flatMap((size: string) => form.colours.map((colour: string) =>
          ({ size, colour, stock: Math.max(0, Math.floor(+variantStock[`${size}|${colour}`] || 0)) })))
      : [];
    const product = { ...form, price: +form.price, compareAt: +form.compareAt || +form.price,
      stock: Math.max(0, Math.floor(+form.stock || 0)), slug, image: images[0], images,
      features: form.features?.length ? form.features : ["Premium quality", "Quality checked packing", "7 din easy return", "Cash on Delivery"],
      sku: form.sku || "SS-" + Math.floor(1000 + Math.random() * 9000), variants };
    setSaving(true);
    const r = await write("/api/admin/products", existing ? "PATCH" : "POST",
      existing ? { ...product, id } : product, {
        success: "Product save ho gaya — storefront par dikhega",
        demoApply: () => {
          if (existing) store.setProducts(store.products.map((p: any) => p.id === id ? { ...product, id } : p));
          else store.setProducts([{ ...product, id: "p" + Date.now(), rating: 4.8, reviewsCount: 0, sold: 0, createdAt: new Date().toISOString().slice(0, 10) }, ...store.products]);
        } });
    setSaving(false);
    if (r) router.push("/admin/products");
  };
  return <AdminShell><div className="admin-page-head"><h1>{id ? "Product Edit" : "Naya Product"}</h1><DataSourceChip ds={remote.ds} /></div>
    {remote.ds === "supabase" && remote.error && <ErrorPanel error={remote.error} reload={remote.reload} />}
    <form className="panel" style={{ marginTop: 18 }} onSubmit={save}>
      <div className="form-grid">
        <div className="field"><label>Naam *</label><input value={form.name} onChange={e => set("name", e.target.value)} /></div>
        <div className="field"><label>Category</label><select value={form.category} onChange={e => { set("category", e.target.value); setForm((f: any) => ({ ...f, category: e.target.value, sub: "" })); }}>
          {store.categories.map((c: any) => <option key={c.slug} value={c.slug}>{c.name}</option>)}</select></div>
        <div className="field"><label>Subcategory</label><select value={form.sub || ""} onChange={e => set("sub", e.target.value)}>
          <option value="">—</option>{cat?.subs.map((s: any) => <option key={s.slug} value={s.slug}>{s.name}</option>)}</select></div>
        <div className="field"><label>SKU</label><input value={form.sku || ""} onChange={e => set("sku", e.target.value)} placeholder="SS-0001" /></div>
        <div className="field"><label>Price (৳) *</label><input type="number" value={form.price} onChange={e => set("price", e.target.value)} /></div>
        <div className="field"><label>Compare Price (৳)</label><input type="number" value={form.compareAt} onChange={e => set("compareAt", e.target.value)} /></div>
        <div className="field"><label>Total Stock</label><input type="number" value={form.stock} onChange={e => set("stock", e.target.value)} /></div>
        <div className="field"><label>Sizes (comma se)</label>
          <input value={(form.sizes || []).join(",")} onChange={e => set("sizes", e.target.value.split(",").map((s: string) => s.trim()).filter(Boolean))} /></div>
        <div className="field"><label>Colours (comma se)</label>
          <input value={(form.colours || []).join(",")} onChange={e => set("colours", e.target.value.split(",").map((s: string) => s.trim()).filter(Boolean))} /></div>
        <div className="field"><label>Tags (comma se)</label>
          <input value={(form.tags || []).join(",")} onChange={e => set("tags", e.target.value.split(",").map((s: string) => s.trim()).filter(Boolean))} /></div>
      </div>
      <div className="field"><label>Description</label>
        <textarea rows={3} value={form.description || ""} onChange={e => set("description", e.target.value)} /></div>
      <h3>Photos</h3>
      <p className="muted">Pehli photo cover hai. Path (/images/img-01.jpg) ya poora URL dein — upar/neeche se order badlein.
        Supabase Storage bucket product-images me upload karke uska public URL yahan paste kar sakte hain.</p>
      <div className="admin-image-list">
        {images.map((img: string, i: number) => <div className="admin-image-item" key={`${img}-${i}`}>
          <img decoding="async" loading="lazy" src={resolveImage(img)} alt="" onError={imgFallback} />
          <span className="muted">{i === 0 ? "Cover" : `#${i + 1}`}</span>
          <div style={{ display: "flex", gap: 4 }}>
            <button type="button" className="icon-btn" aria-label="Photo upar" onClick={() => moveImage(i, -1)}><LocalIcon d={PATHS.up} size={16} /></button>
            <button type="button" className="icon-btn" aria-label="Photo neeche" onClick={() => moveImage(i, 1)}><LocalIcon d={PATHS.down} size={16} /></button>
            <button type="button" className="icon-btn" aria-label="Photo hatayein" disabled={images.length <= 1}
              onClick={() => set("rawImages", images.filter((_: string, j: number) => j !== i))}><Icon name="trash" size={16} /></button>
          </div></div>)}
      </div>
      <div style={{ display: "flex", gap: 8, margin: "10px 0 18px", flexWrap: "wrap" }}>
        <input placeholder="Photo path ya URL" value={newImage} onChange={e => setNewImage(e.target.value)} style={{ flex: 1, minWidth: 220 }} />
        <button type="button" className="btn btn-outline btn-sm" onClick={() => {
          if (!newImage.trim()) return; set("rawImages", [...images, newImage.trim()]); setNewImage(""); }}>Photo Jodein</button>
      </div>
      <h3>Variant Stock (Size × Colour)</h3>
      {form.sizes?.length && form.colours?.length ? <>
        <div className="table-wrap admin-table-wrap"><table className="admin-table admin-variant-matrix">
          <thead><tr><th>Size \ Colour</th>{form.colours.map((c: string) => <th key={c}>{c}</th>)}</tr></thead>
          <tbody>{form.sizes.map((size: string) => <tr key={size}><th>{size}</th>
            {form.colours.map((colour: string) => <td key={colour}>
              <input type="number" min="0" aria-label={`${size} ${colour} stock`}
                value={variantStock[`${size}|${colour}`] ?? 0}
                onChange={e => setVariantStock({ ...variantStock, [`${size}|${colour}`]: Math.max(0, Math.floor(+e.target.value || 0)) })} />
            </td>)}</tr>)}</tbody></table></div>
        <p className="muted">Matrix total: {matrixTotal} · Total Stock field: {form.stock}.{" "}
          <button type="button" className="btn btn-outline btn-sm" onClick={() => set("stock", matrixTotal)}>
            Matrix total ko Total Stock banayein</button></p>
      </> : <p className="muted">Sizes aur colours dono dein to variant matrix dikhega.</p>}
      <div style={{ display: "flex", gap: 10, marginTop: 14 }}>
        <button className="btn" disabled={saving}>{saving ? "Save ho raha hai…" : "Save Karein"}</button>
        <Link className="btn btn-outline" href="/admin/products">Cancel</Link></div>
    </form></AdminShell>;
}

export function AdminCategoriesPage() {
  useTitle("Admin Categories");
  const store = useStore();
  const remote = useRemote("/api/admin/categories");
  const write = useAdminWrite(remote.ds);
  const [name, setName] = useState(""); const [q, setQ] = useState("");
  const [confirmSlug, setConfirmSlug] = useState<string | null>(null);
  const categories = remote.ds === "supabase" ? (remote.data || []) : store.categories;
  const list = categories.filter((c: any) => c.name.toLowerCase().includes(q.toLowerCase()));
  const add = async () => {
    if (!name.trim()) return;
    const slug = name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
    if (categories.find((c: any) => c.slug === slug)) { store.setToast("Ye category pehle se hai"); return; }
    const r = await write("/api/admin/categories", "POST", { name: name.trim(), slug }, {
      success: "Category add ho gayi",
      demoApply: () => store.setCategories([...store.categories, { slug, name: name.trim(), image: "/images/img-01.jpg", subs: [] }]) });
    if (r) { setName(""); if (remote.ds === "supabase") remote.reload(); }
  };
  const del = async (slug: string) => {
    setConfirmSlug(null);
    const r = await write(`/api/admin/categories?slug=${encodeURIComponent(slug)}`, "DELETE", null, {
      success: "Category delete ho gayi",
      demoApply: () => store.setCategories(store.categories.filter((x: any) => x.slug !== slug)) });
    if (r && remote.ds === "supabase") remote.reload();
  };
  return <AdminShell><div className="admin-page-head"><h1>Categories</h1><DataSourceChip ds={remote.ds} /></div>
    <div className="admin-filters">
      <input placeholder="Nayi category ka naam" value={name} onChange={e => setName(e.target.value)} />
      <button className="btn" onClick={add}><LocalIcon d={PATHS.plus} size={16} /> Add</button>
      <input placeholder="Search…" value={q} onChange={e => setQ(e.target.value)} aria-label="Category search" />
    </div>
    {remote.ds === "supabase" && remote.loading && <LoadingRows />}
    {remote.ds === "supabase" && remote.error && <ErrorPanel error={remote.error} reload={remote.reload} />}
    <div className="table-wrap admin-table-wrap"><table className="admin-table">
      <thead><tr><th>Naam</th><th>Slug</th><th>Subcategories</th><th>Action</th></tr></thead>
      <tbody>{list.map((c: any) => <tr key={c.slug}><td><b>{c.name}</b></td><td>/{c.slug}</td>
        <td>{c.subs.map((s: any) => s.name).join(", ") || "—"}</td>
        <td><Link className="btn btn-outline btn-sm" href={`/category/${c.slug}`}>Dekhein</Link>{" "}
          <button className="btn btn-outline btn-sm" onClick={() => setConfirmSlug(c.slug)}>Delete</button></td></tr>)}</tbody></table></div>
    <div className="admin-cards">{list.map((c: any) => <div className="admin-card panel" key={c.slug}>
      <div><b>{c.name}</b><div className="muted">/{c.slug} · {c.subs.map((s: any) => s.name).join(", ") || "koi subcategory nahi"}</div>
        <div style={{ display: "flex", gap: 8, marginTop: 8 }}>
          <Link className="btn btn-outline btn-sm" href={`/category/${c.slug}`}>Dekhein</Link>
          <button className="btn btn-outline btn-sm" onClick={() => setConfirmSlug(c.slug)}>Delete</button></div></div>
    </div>)}</div>
    {confirmSlug && <ConfirmModal text="Category delete karein? Iske products pehle dusri category me karein, warna delete fail hoga."
      onNo={() => setConfirmSlug(null)} onYes={() => del(confirmSlug)} />}
  </AdminShell>;
}

export function AdminOrdersPage() {
  useTitle("Admin Orders");
  const store = useStore();
  const remote = useRemote("/api/admin/orders");
  const [filter, setFilter] = useState("all"); const [q, setQ] = useState("");
  const orders = remote.ds === "supabase" ? (remote.data || []) : store.orders;
  const list = orders.filter((o: any) => (filter === "all" || o.status === filter) &&
    (o.orderNo + " " + o.customer.name + " " + o.customer.phone).toLowerCase().includes(q.toLowerCase()));
  return <AdminShell><div className="admin-page-head"><h1>Orders ({orders.length})</h1><DataSourceChip ds={remote.ds} /></div>
    <div className="admin-filters">
      <input placeholder="Order number / naam / mobile search…" value={q} onChange={e => setQ(e.target.value)} aria-label="Order search" />
    </div>
    <div className="chips">{["all", "pending", "confirmed", "packed", "shipped", "delivered", "cancelled"].map(s =>
      <button key={s} className={`chip ${filter === s ? "active" : ""}`} onClick={() => setFilter(s)}>
        {s === "all" ? "Saare" : STATUS_LABEL[s]} ({s === "all" ? orders.length : orders.filter((o: any) => o.status === s).length})</button>)}</div>
    {remote.ds === "supabase" && remote.loading && <LoadingRows />}
    {remote.ds === "supabase" && remote.error && <ErrorPanel error={remote.error} reload={remote.reload} />}
    {list.length === 0 && !remote.loading ? <Empty icon="box" text="Is status me koi order nahi" cta="Store Dekhein" href="/" />
    : <>
      <div className="table-wrap admin-table-wrap"><table className="admin-table">
        <thead><tr><th>Order</th><th>Customer</th><th>Mobile</th><th>Total</th><th>Payment</th><th>Status</th></tr></thead>
        <tbody>{list.map((o: any) => <tr key={o.orderNo}>
          <td><Link href={`/admin/orders/${o.orderNo}`} style={{ color: "var(--emerald)", fontWeight: 700 }}>{o.orderNo}</Link>
            <div className="muted">{new Date(o.createdAt).toLocaleString()}</div></td>
          <td>{o.customer.name}</td><td>{o.customer.phone}</td><td>{money(o.total)}</td>
          <td>{String(o.payment).toUpperCase()}</td><td><StatusBadge status={o.status} /></td></tr>)}</tbody></table></div>
      <div className="admin-cards">{list.map((o: any) => <div className="admin-card panel" key={o.orderNo}>
        <div><Link href={`/admin/orders/${o.orderNo}`} style={{ color: "var(--emerald)", fontWeight: 700 }}>{o.orderNo}</Link>
          <div className="muted">{o.customer.name} · {o.customer.phone}</div>
          <div><b>{money(o.total)}</b> · {String(o.payment).toUpperCase()} <StatusBadge status={o.status} /></div></div>
      </div>)}</div>
    </>}
  </AdminShell>;
}

const ORDER_FLOW = ["pending", "confirmed", "packed", "shipped", "delivered"];
export function AdminOrderDetailPage({ id }: { id: string }) {
  useTitle("Order Detail");
  const store = useStore();
  const remote = useRemote("/api/admin/orders");
  const write = useAdminWrite(remote.ds);
  const orders = remote.ds === "supabase" ? (remote.data || []) : store.orders;
  const order = orders.find((o: any) => o.orderNo === id);
  if (remote.ds === "supabase" && remote.loading) return <AdminShell><LoadingRows /></AdminShell>;
  if (remote.ds === "supabase" && remote.error) return <AdminShell><ErrorPanel error={remote.error} reload={remote.reload} /></AdminShell>;
  if (!order) return <AdminShell><Empty text="Order nahi mila" cta="Orders" href="/admin/orders" /></AdminShell>;
  const setStatus = async (status: string) => {
    const r = await write("/api/admin/orders", "PATCH", { orderNo: id, status }, {
      success: `Order status: ${STATUS_LABEL[status]}`,
      demoApply: () => store.updateOrder(id, { status, events: [...(order.events || []), { status, label: STATUS_LABEL[status], at: new Date().toISOString() }] }) });
    if (r && remote.ds === "supabase") remote.reload();
  };
  const flowIdx = ORDER_FLOW.indexOf(order.status);
  const waText = encodeURIComponent(`Assalamu alaikum ${order.customer.name}, aapka StyleSpire order ${order.orderNo} ab "${STATUS_LABEL[order.status]}" hai. Total ${money(order.total)} (Cash on Delivery).`);
  return <AdminShell>
    <div className="admin-page-head"><h1>{order.orderNo}</h1><StatusBadge status={order.status} /><DataSourceChip ds={remote.ds} /></div>
    <ol className="admin-stepper" aria-label="Order progress">
      {ORDER_FLOW.map((s, i) => <li key={s} className={order.status === "cancelled" ? "cancelled" : i < flowIdx ? "done" : i === flowIdx ? "current" : ""}>
        <span className="admin-step-dot">{i < flowIdx ? <Icon name="check" size={14} /> : i + 1}</span>{STATUS_LABEL[s]}</li>)}
    </ol>
    {order.status === "cancelled" && <p className="err">Ye order cancel ho chuka hai.</p>}
    <div className="two-col" style={{ marginTop: 18 }}>
      <div className="panel admin-invoice"><h3>Invoice — {order.orderNo}</h3>
        {order.items.map((l: any, i: number) => <div className="cart-line" key={i}>
          <img decoding="async" loading="lazy" src={resolveImage(l.image)} alt="" onError={imgFallback} />
          <div><b>{l.name}</b><div className="muted">{l.size && `Size ${l.size} · `}{l.colour} · ×{l.qty}</div>
            <b>{money(l.price * l.qty)}</b></div></div>)}
        <div className="summary-row"><span>Subtotal</span><b>{money(order.subtotal)}</b></div>
        {order.discount > 0 && <div className="summary-row"><span>Discount</span><b>−{money(order.discount)}</b></div>}
        <div className="summary-row"><span>Delivery</span><b>{money(order.delivery)}</b></div>
        <div className="summary-row" style={{ fontSize: "1.15rem" }}><span>Total</span><b>{money(order.total)}</b></div>
        <button className="btn btn-outline no-print" onClick={() => window.print()}>
          <Icon name="printer" size={17} /> Invoice Print</button></div>
      <div>
        <div className="panel"><h3>Customer</h3>
          <p>{order.customer.name}<br />{order.customer.phone}<br />
            {order.customer.address}, {order.customer.area}, {order.customer.district}<br />
            Payment: {String(order.payment).toUpperCase()}{order.trxId && ` · TrxID ${order.trxId}`}
            {order.note && <><br />Note: {order.note}</>}</p>
          <a className="btn btn-outline btn-sm" target="_blank" rel="noreferrer"
            href={`https://wa.me/88${order.customer.phone}?text=${waText}`}>
            <Icon name="whatsapp" size={16} /> WhatsApp Karein</a></div>
        <div className="panel" style={{ marginTop: 16 }}><h3>Status Badlein</h3>
          <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
            {[...ORDER_FLOW, "cancelled"].map(s =>
              <button key={s} className={`chip ${order.status === s ? "active" : ""}`} onClick={() => setStatus(s)}>{STATUS_LABEL[s]}</button>)}
          </div>
          <ul className="timeline">{(order.events || []).map((e: any, i: number) =>
            <li key={i} className="done"><b>{e.label || STATUS_LABEL[e.status] || e.status}</b>
              <div className="muted" style={{ fontSize: ".88rem" }}>{new Date(e.at).toLocaleString()}</div></li>)}</ul>
        </div>
      </div>
    </div></AdminShell>;
}

export function AdminStockPage() {
  useTitle("Admin Stock");
  const store = useStore();
  const remote = useRemote("/api/admin/stock");
  const write = useAdminWrite(remote.ds);
  const [q, setQ] = useState(""); const [lowOnly, setLowOnly] = useState(false);
  const products = remote.ds === "supabase" ? (remote.data || []) : store.products;
  const list = products.filter((p: any) => p.name.toLowerCase().includes(q.toLowerCase()) && (!lowOnly || p.stock <= 5));
  const saveStock = async (p: any, value: string) => {
    const stock = Math.max(0, Math.floor(+value || 0));
    if (stock === p.stock) return;
    const r = await write("/api/admin/stock", "PATCH", { id: p.id, stock }, {
      success: "Stock update ho gaya",
      demoApply: () => store.setProducts(store.products.map((x: any) => x.id === p.id ? { ...x, stock } : x)) });
    if (r && remote.ds === "supabase") remote.setData(products.map((x: any) => x.id === p.id ? { ...x, stock } : x));
  };
  const saveVariant = async (p: any, v: any, value: string) => {
    const stock = Math.max(0, Math.floor(+value || 0));
    const r = await write("/api/admin/stock", "PATCH", { variantStocks: [{ id: v.id, stock }] }, {
      success: "Variant stock update ho gaya", demoApply: () => {} });
    if (r && remote.ds === "supabase") remote.reload();
  };
  return <AdminShell><div className="admin-page-head"><h1>Stock</h1><DataSourceChip ds={remote.ds} /></div>
    <p className="muted">5 ya kam stock laal dikhega. Number badal kar bahar click karein, save ho jayega.</p>
    <div className="admin-filters">
      <input placeholder="Product search…" value={q} onChange={e => setQ(e.target.value)} aria-label="Stock search" />
      <label className="admin-check"><input type="checkbox" checked={lowOnly} onChange={e => setLowOnly(e.target.checked)} /> Sirf low stock</label>
    </div>
    {remote.ds === "supabase" && remote.loading && <LoadingRows />}
    {remote.ds === "supabase" && remote.error && <ErrorPanel error={remote.error} reload={remote.reload} />}
    <div className="table-wrap admin-table-wrap"><table className="admin-table">
      <thead><tr><th>Product</th><th>SKU</th><th>Price</th><th>Stock</th><th>Variants</th></tr></thead>
      <tbody>{list.map((p: any) => <tr key={p.id}><td><b>{p.name}</b></td><td>{p.sku}</td><td>{money(p.price)}</td>
        <td><input type="number" defaultValue={p.stock} key={`${p.id}-${p.stock}`}
          className={p.stock <= 5 ? "low admin-stock-input" : "admin-stock-input"}
          aria-label={`${p.name} stock`} onBlur={e => saveStock(p, e.target.value)} /></td>
        <td>{p.variants?.length ? p.variants.map((v: any) => <label key={v.id} className="admin-variant-stock">
            {v.size}/{v.colour} <input type="number" defaultValue={v.stock} key={`${v.id}-${v.stock}`}
              aria-label={`${p.name} ${v.size} ${v.colour} stock`} onBlur={e => saveVariant(p, v, e.target.value)} /></label>)
          : <span className="muted">—</span>}</td></tr>)}</tbody></table></div>
    <div className="admin-cards">{list.map((p: any) => <div className="admin-card panel" key={p.id}>
      <div><b>{p.name}</b><div className="muted">{p.sku} · {money(p.price)}</div>
        <label>Stock <input type="number" defaultValue={p.stock} key={`${p.id}-${p.stock}`}
          className={p.stock <= 5 ? "low admin-stock-input" : "admin-stock-input"}
          onBlur={e => saveStock(p, e.target.value)} /></label></div>
    </div>)}</div>
  </AdminShell>;
}

export function AdminCouponsPage() {
  useTitle("Admin Coupons");
  const store = useStore();
  const remote = useRemote("/api/admin/coupons");
  const write = useAdminWrite(remote.ds);
  const [code, setCode] = useState(""); const [percent, setPercent] = useState(10); const [q, setQ] = useState("");
  const [confirmCode, setConfirmCode] = useState<string | null>(null);
  const coupons = remote.ds === "supabase" ? (remote.data || []) : store.coupons;
  const list = coupons.filter((c: any) => c.code.toLowerCase().includes(q.toLowerCase()));
  const refresh = () => { if (remote.ds === "supabase") remote.reload(); };
  const add = async () => {
    if (!code.trim() || percent < 1 || percent > 90) { store.setToast("Sahi code aur percent dein"); return; }
    const r = await write("/api/admin/coupons", "POST", { code, percent, active: true }, {
      success: "Coupon save ho gaya",
      demoApply: () => store.setCoupons([...store.coupons.filter((c: any) => c.code !== code), { code, percent, active: true }]) });
    if (r) { setCode(""); refresh(); }
  };
  const toggle = async (c: any) => {
    const r = await write("/api/admin/coupons", "PATCH", { code: c.code, active: !c.active }, {
      success: c.active ? "Coupon band ho gaya" : "Coupon chalu ho gaya",
      demoApply: () => store.setCoupons(store.coupons.map((x: any) => x.code === c.code ? { ...x, active: !x.active } : x)) });
    if (r) refresh();
  };
  const del = async (c: any) => {
    setConfirmCode(null);
    const r = await write(`/api/admin/coupons?code=${encodeURIComponent(c.code)}`, "DELETE", null, {
      success: "Coupon delete ho gaya",
      demoApply: () => store.setCoupons(store.coupons.filter((x: any) => x.code !== c.code)) });
    if (r) refresh();
  };
  return <AdminShell><div className="admin-page-head"><h1>Coupons</h1><DataSourceChip ds={remote.ds} /></div>
    <div className="admin-filters">
      <input placeholder="CODE" value={code} onChange={e => setCode(e.target.value.toUpperCase())} style={{ flex: 1, minWidth: 160 }} />
      <input type="number" value={percent} onChange={e => setPercent(+e.target.value)} style={{ width: 110 }} aria-label="Percent" />
      <button className="btn" onClick={add}><LocalIcon d={PATHS.plus} size={16} /> Add</button>
      <input placeholder="Search…" value={q} onChange={e => setQ(e.target.value)} aria-label="Coupon search" />
    </div>
    {remote.ds === "supabase" && remote.loading && <LoadingRows />}
    {remote.ds === "supabase" && remote.error && <ErrorPanel error={remote.error} reload={remote.reload} />}
    <div className="table-wrap admin-table-wrap"><table className="admin-table">
      <thead><tr><th>Code</th><th>Discount</th><th>Active</th><th>Action</th></tr></thead>
      <tbody>{list.map((c: any) => <tr key={c.code}><td><b>{c.code}</b></td><td>{c.percent}%</td>
        <td><span className={`status-badge ${c.active ? "status-delivered" : "status-cancelled"}`}>{c.active ? "Chalu" : "Band"}</span></td>
        <td><button className="btn btn-outline btn-sm" onClick={() => toggle(c)}>{c.active ? "Band Karein" : "Chalu Karein"}</button>{" "}
          <button className="btn btn-outline btn-sm" onClick={() => setConfirmCode(c.code)}>Delete</button></td></tr>)}</tbody></table></div>
    <div className="admin-cards">{list.map((c: any) => <div className="admin-card panel" key={c.code}>
      <div><b>{c.code}</b> · {c.percent}% <span className={`status-badge ${c.active ? "status-delivered" : "status-cancelled"}`}>{c.active ? "Chalu" : "Band"}</span>
        <div style={{ display: "flex", gap: 8, marginTop: 8 }}>
          <button className="btn btn-outline btn-sm" onClick={() => toggle(c)}>{c.active ? "Band Karein" : "Chalu Karein"}</button>
          <button className="btn btn-outline btn-sm" onClick={() => setConfirmCode(c.code)}>Delete</button></div></div>
    </div>)}</div>
    {confirmCode && <ConfirmModal text={`Coupon ${confirmCode} delete karein?`}
      onNo={() => setConfirmCode(null)} onYes={() => del(coupons.find((c: any) => c.code === confirmCode))} />}
  </AdminShell>;
}

export function AdminCustomersPage() {
  useTitle("Admin Customers");
  const store = useStore();
  const remote = useRemote("/api/admin/customers");
  const write = useAdminWrite(remote.ds);
  const [q, setQ] = useState("");
  const localCustomers = useMemo(() => {
    const map = new Map();
    store.orders.forEach((o: any) => {
      const c = map.get(o.customer.phone) || { ...o.customer, orders: 0, spent: 0 };
      c.orders++; c.spent += o.total; map.set(o.customer.phone, c);
    });
    return [...map.values()];
  }, [store.orders]);
  const customers = remote.ds === "supabase" ? (remote.data?.customers || []) : localCustomers;
  const messages = remote.ds === "supabase" ? (remote.data?.messages || []) : store.messages;
  const subscribers = remote.ds === "supabase"
    ? (remote.data?.subscribers || []).map((s: any) => s.email || s) : store.subscribers;
  const list = customers.filter((c: any) => (c.name + " " + c.phone).toLowerCase().includes(q.toLowerCase()));
  const delMessage = async (m: any) => {
    const r = await write(`/api/admin/customers?type=message&id=${encodeURIComponent(m.id)}`, "DELETE", null, {
      success: "Message delete ho gaya", demoApply: () => {} });
    if (r && remote.ds === "supabase") remote.reload();
  };
  return <AdminShell><div className="admin-page-head"><h1>Customers</h1><DataSourceChip ds={remote.ds} /></div>
    <div className="admin-filters">
      <input placeholder="Naam / mobile search…" value={q} onChange={e => setQ(e.target.value)} aria-label="Customer search" />
      {remote.ds === "supabase" && <a className="btn btn-outline btn-sm" href="/api/admin/export?type=customers">
        <LocalIcon d={PATHS.download} size={15} /> Customers CSV</a>}
    </div>
    {remote.ds === "supabase" && remote.loading && <LoadingRows />}
    {remote.ds === "supabase" && remote.error && <ErrorPanel error={remote.error} reload={remote.reload} />}
    {list.length === 0 && !remote.loading ? <Empty icon="users" text="Abhi customer nahi hai — order aate hi yahan dikhenge" />
    : <>
      <div className="table-wrap admin-table-wrap"><table className="admin-table">
        <thead><tr><th>Naam</th><th>Mobile</th><th>Address</th><th>Orders</th><th>Total Kharcha</th><th></th></tr></thead>
        <tbody>{list.map((c: any) => <tr key={c.phone}><td><b>{c.name}</b></td><td>{c.phone}</td>
          <td>{c.address ? `${c.address}, ${c.district || ""}` : "—"}</td><td>{c.orders}</td><td>{money(c.spent)}</td>
          <td><a className="btn btn-outline btn-sm" target="_blank" rel="noreferrer" href={`https://wa.me/88${c.phone}`}>
            <Icon name="whatsapp" size={15} /> WhatsApp</a></td></tr>)}</tbody></table></div>
      <div className="admin-cards">{list.map((c: any) => <div className="admin-card panel" key={c.phone}>
        <div><b>{c.name}</b><div className="muted">{c.phone} · {c.orders} orders · {money(c.spent)}</div>
          <a className="btn btn-outline btn-sm" target="_blank" rel="noreferrer" href={`https://wa.me/88${c.phone}`}>WhatsApp</a></div>
      </div>)}</div>
    </>}
    <div className="two-col" style={{ marginTop: 18 }}>
      <div className="panel"><h3>Contact Messages ({messages.length})</h3>
        {messages.length === 0 ? <p className="muted">Koi message nahi</p> : messages.map((m: any, i: number) =>
          <div key={m.id || i} className="admin-message"><p><b>{m.name}</b> ({m.phone})<br />
            <span className="muted">{m.message}</span></p>
            {remote.ds === "supabase" && m.id &&
              <button className="btn btn-outline btn-sm" onClick={() => delMessage(m)}>Delete</button>}</div>)}</div>
      <div className="panel"><h3>Newsletter ({subscribers.length})</h3>
        {subscribers.length === 0 ? <p className="muted">Koi subscriber nahi</p>
          : subscribers.map((s: string) => <p key={s}>{s}</p>)}</div>
    </div></AdminShell>;
}

export function AdminReviewsPage() {
  useTitle("Admin Reviews");
  const store = useStore();
  const remote = useRemote("/api/admin/reviews");
  const write = useAdminWrite(remote.ds);
  const [filter, setFilter] = useState("all");
  const reviews = remote.ds === "supabase" ? (remote.data || []) : store.reviews;
  const list = reviews.filter((r: any) => filter === "all" || (filter === "pending" ? !r.approved : r.approved));
  const refresh = () => { if (remote.ds === "supabase") remote.reload(); };
  const approve = async (r: any) => {
    const res = await write("/api/admin/reviews", "PATCH", { id: r.id, approved: true }, {
      success: "Review approve ho gaya",
      demoApply: () => store.setReviews(store.reviews.map((x: any) => x.id === r.id ? { ...x, approved: true } : x)) });
    if (res) refresh();
  };
  const del = async (r: any) => {
    const res = await write(`/api/admin/reviews?id=${encodeURIComponent(r.id)}`, "DELETE", null, {
      success: "Review delete ho gaya",
      demoApply: () => store.setReviews(store.reviews.filter((x: any) => x.id !== r.id)) });
    if (res) refresh();
  };
  return <AdminShell><div className="admin-page-head"><h1>Reviews</h1><DataSourceChip ds={remote.ds} /></div>
    <div className="chips">{[["all", "Saare"], ["pending", "Pending"], ["approved", "Approved"]].map(([v, label]) =>
      <button key={v} className={`chip ${filter === v ? "active" : ""}`} onClick={() => setFilter(v)}>{label}</button>)}</div>
    {remote.ds === "supabase" && remote.loading && <LoadingRows />}
    {remote.ds === "supabase" && remote.error && <ErrorPanel error={remote.error} reload={remote.reload} />}
    {list.length === 0 && !remote.loading && <Empty icon="star" text="Is filter me koi review nahi" />}
    {list.map((r: any) => <div key={r.id} className="panel" style={{ marginTop: 14 }}>
      <b>{r.name}</b> · {r.rating}/5 rating ·{" "}
      <span className={`status-badge ${r.approved ? "status-delivered" : "status-pending"}`}>{r.approved ? "Approved" : "Pending"}</span>
      <p>“{r.text}”</p><p className="muted">{r.product}</p>
      <div style={{ display: "flex", gap: 8 }}>
        {!r.approved && <button className="btn btn-sm" onClick={() => approve(r)}>Approve</button>}
        <button className="btn btn-outline btn-sm" onClick={() => del(r)}>Delete</button>
      </div></div>)}
  </AdminShell>;
}

export function AdminSettingsPage() {
  useTitle("Admin Settings");
  const store = useStore();
  const remote = useRemote("/api/admin/settings");
  const write = useAdminWrite(remote.ds);
  const [form, setForm] = useState<any>(null);
  const [saving, setSaving] = useState(false);
  useEffect(() => {
    if (form || remote.ds === "loading" || (remote.ds === "supabase" && remote.loading)) return;
    setForm(remote.ds === "supabase" && remote.data ? remote.data : store.settings);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [remote.ds, remote.loading, remote.data]);
  if (!form) return <AdminShell><LoadingRows /></AdminShell>;
  const save = async (e: any) => {
    e.preventDefault(); setSaving(true);
    const payload = { announcement: form.announcement, deliveryDhaka: +form.deliveryDhaka || 0,
      deliveryOutside: +form.deliveryOutside || 0, freeDeliveryAbove: +form.freeDeliveryAbove || 999 };
    const r = await write("/api/admin/settings", "POST", payload, {
      success: "Settings save ho gayi — storefront par dikhegi",
      demoApply: () => store.setSettings(payload) });
    setSaving(false);
    if (r && remote.ds === "supabase") store.setSettings(payload);
  };
  return <AdminShell><div className="admin-page-head"><h1>Settings</h1><DataSourceChip ds={remote.ds} /></div>
    {remote.ds === "supabase" && remote.error && <ErrorPanel error={remote.error} reload={remote.reload} />}
    <form className="panel" style={{ marginTop: 18, maxWidth: 640 }} onSubmit={save}>
      <div className="field"><label>Announcement Bar Text</label>
        <input value={form.announcement || ""} onChange={e => setForm({ ...form, announcement: e.target.value })} /></div>
      <div className="form-grid">
        <div className="field"><label>Delivery Charge — Dhaka (৳)</label>
          <input type="number" value={form.deliveryDhaka} onChange={e => setForm({ ...form, deliveryDhaka: e.target.value })} /></div>
        <div className="field"><label>Delivery Charge — Dhaka Bahar (৳)</label>
          <input type="number" value={form.deliveryOutside} onChange={e => setForm({ ...form, deliveryOutside: e.target.value })} /></div>
        <div className="field"><label>Free Delivery Isse Upar (৳)</label>
          <input type="number" value={form.freeDeliveryAbove ?? 999} onChange={e => setForm({ ...form, freeDeliveryAbove: e.target.value })} /></div>
      </div>
      <p className="muted">Brand naam, phone, WhatsApp aur currency <code>src/data.ts</code> ke CONFIG me hai — wahan se badlein (README me steps hain).</p>
      <button className="btn" disabled={saving}>{saving ? "Save ho raha hai…" : "Save Karein"}</button>
    </form></AdminShell>;
}
