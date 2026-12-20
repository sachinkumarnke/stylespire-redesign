import { SubCategoryPage } from "@/pages";
import { CATEGORIES } from "@/data";
export const revalidate=60;
export function generateStaticParams(){ return CATEGORIES.flatMap(c=>c.subs.map(s=>({slug:c.slug,subSlug:s.slug}))); }
export async function generateMetadata({params,searchParams}:{params:Promise<{slug:string;subSlug:string}>;searchParams:Promise<Record<string,string|string[]|undefined>>}){
  const {slug,subSlug}=await params;
  const sub=CATEGORIES.find(c=>c.slug===slug)?.subs.find(s=>s.slug===subSlug);
  return { title: sub?sub.name:"Category" }; }
export default async function Page({params,searchParams}:{params:Promise<{slug:string;subSlug:string}>;searchParams:Promise<Record<string,string|string[]|undefined>>}){
  const {slug,subSlug}=await params; const sp=await searchParams; return <SubCategoryPage slug={slug} subSlug={subSlug} params={sp}/>; }
