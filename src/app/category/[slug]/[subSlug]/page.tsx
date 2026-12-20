import { SubCategoryPage } from "@/pages";
import { CATEGORIES } from "@/data";
export function generateStaticParams(){ return CATEGORIES.flatMap(c=>c.subs.map(s=>({slug:c.slug,subSlug:s.slug}))); }
export async function generateMetadata({params}:{params:Promise<{slug:string;subSlug:string}>}){
  const {slug,subSlug}=await params;
  const sub=CATEGORIES.find(c=>c.slug===slug)?.subs.find(s=>s.slug===subSlug);
  return { title: sub?sub.name:"Category" }; }
export default async function Page({params}:{params:Promise<{slug:string;subSlug:string}>}){
  const {slug,subSlug}=await params; return <SubCategoryPage slug={slug} subSlug={subSlug}/>; }
