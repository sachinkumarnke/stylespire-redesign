import { SearchPage } from "@/pages";
export const metadata={title:"Search"};
export const revalidate=60;
export default async function Page({searchParams}:{searchParams:Promise<Record<string,string|string[]|undefined>>}){
  const sp=await searchParams; return <SearchPage params={sp}/>; }
