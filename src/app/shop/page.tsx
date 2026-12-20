import { ShopPage } from "@/pages";
export const metadata={title:"Shop"};
export const revalidate=60;
export default async function Page({searchParams}:{searchParams:Promise<Record<string,string|string[]|undefined>>}){
  const sp=await searchParams; return <ShopPage params={sp}/>; }
