import type { MetadataRoute } from "next";
import { CATEGORIES, PRODUCTS } from "@/data";
export default function sitemap(): MetadataRoute.Sitemap {
  const base = process.env.NEXT_PUBLIC_SITE_URL || "https://stylespire-redesign.netlify.app";
  const paths = ["","/shop","/categories","/new-arrivals","/best-sellers","/offers","/gift-combo","/about","/contact","/size-guide","/faq",
    ...CATEGORIES.map(c=>`/category/${c.slug}`),
    ...CATEGORIES.flatMap(c=>c.subs.map(s=>`/category/${c.slug}/${s.slug}`)),
    ...PRODUCTS.map((p:any)=>`/product/${p.slug}`)];
  return paths.map(p=>({ url: base+p, changeFrequency:"weekly" as const, priority: p===""?1:0.7 }));
}
