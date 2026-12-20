import { CategoryPage } from "@/pages";
import { CATEGORIES } from "@/data";
export function generateStaticParams(){ return CATEGORIES.map(c=>({slug:c.slug})); }
export async function generateMetadata({params}:{params:Promise<{slug:string}>}){
  const {slug}=await params; const c=CATEGORIES.find(x=>x.slug===slug);
  return { title: c?c.name:"Category", description: c?`${c.name} collection — Cash on Delivery pure Bangladesh me.`:"" }; }
export default async function Page({params}:{params:Promise<{slug:string}>}){
  const {slug}=await params; return <CategoryPage slug={slug}/>; }
