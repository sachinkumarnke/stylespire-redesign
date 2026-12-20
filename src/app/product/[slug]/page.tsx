import { ProductPage } from "@/pages";
import { PRODUCTS, money } from "@/data";
export function generateStaticParams(){ return PRODUCTS.map((p:any)=>({slug:p.slug})); }
export async function generateMetadata({params}:{params:Promise<{slug:string}>}){
  const {slug}=await params; const p=PRODUCTS.find((x:any)=>x.slug===slug);
  if(!p) return { title:"Product" };
  return { title:p.name, description:`${p.name} — ${money(p.price)}. Cash on Delivery pure Bangladesh me.`,
    openGraph:{ title:p.name, description:p.description, images: typeof p.image==="string" && p.image.startsWith("http") ? [p.image] : [] } }; }
export default async function Page({params}:{params:Promise<{slug:string}>}){
  const {slug}=await params; return <ProductPage slug={slug}/>; }
