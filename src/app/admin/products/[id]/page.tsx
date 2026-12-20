import { AdminProductFormPage } from "@/admin";
export const metadata={title:"Product Edit"};
export default async function Page({params}:{params:Promise<{id:string}>}){
  const {id}=await params; return <AdminProductFormPage id={id}/>; }
