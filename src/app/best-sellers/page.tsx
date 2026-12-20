import { CollectionPage } from "@/pages";
export const metadata={title:"Best Sellers"};
export const revalidate=60;
export default async function Page({searchParams}:{searchParams:Promise<Record<string,string|string[]|undefined>>}){
  const sp=await searchParams; return <CollectionPage kind="best-sellers" params={sp}/>; }
