import { CategoryPage } from "@/pages";
import { CATEGORIES } from "@/data";
export const revalidate=60;
export function generateStaticParams(){ return CATEGORIES.map(c=>({slug:c.slug})); }
export async function generateMetadata({params,searchParams}:{params:Promise<{slug:string}>;searchParams:Promise<Record<string,string|string[]|undefined>>}){
  const {slug}=await params; const c=CATEGORIES.find(x=>x.slug===slug);
  return { title: c?c.name:"Category", description: c?`${c.name} collection — Cash on Delivery pure Bangladesh me.`:"" }; }
export default async function Page({params,searchParams}:{params:Promise<{slug:string}>;searchParams:Promise<Record<string,string|string[]|undefined>>}){
  const {slug}=await params; const sp=await searchParams; return <CategoryPage slug={slug} params={sp}/>; }
