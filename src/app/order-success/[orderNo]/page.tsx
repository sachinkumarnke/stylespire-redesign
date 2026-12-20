import { OrderSuccessPage } from "@/checkout";
export const metadata={title:"Order Ho Gaya"};
export default async function Page({params}:{params:Promise<{orderNo:string}>}){
  const {orderNo}=await params; return <OrderSuccessPage orderNo={orderNo}/>; }
