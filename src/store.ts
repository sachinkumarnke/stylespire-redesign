"use client";
import { create } from "zustand";
import { persist } from "zustand/middleware";
import { PRODUCTS, CATEGORIES, COUPONS, REVIEWS, CONFIG } from "./data";

export type CartLine = { productId:string; slug:string; name:string; image:string; price:number; size:string; colour:string; qty:number };
type State = any;

export const useStore = create<State>()(persist((set,get)=>({
  cart: [] as CartLine[],
  wishlist: [] as string[],
  orders: [] as any[],
  user: null as any,
  users: [] as any[],
  theme: "dark",
  lang: "en",
  coupon: null as any,
  toast: "",
  products: PRODUCTS,
  categories: CATEGORIES,
  coupons: COUPONS,
  reviews: REVIEWS,
  messages: [] as any[],
  subscribers: [] as string[],
  settings: { announcement:"Cash on Delivery pure Bangladesh me · Coupon SPIRE10 = extra 10% OFF", deliveryDhaka:CONFIG.deliveryDhaka, deliveryOutside:CONFIG.deliveryOutside },
  adminAuthed: false,
  setToast:(t:string)=>{ set({toast:t}); setTimeout(()=>{ if(get().toast===t) set({toast:""}) },3200) },
  addToCart:(p:any,size="",colour="",qty=1)=>{
    const cart=[...get().cart];
    const i=cart.findIndex((l:CartLine)=>l.productId===p.id&&l.size===size&&l.colour===colour);
    if(i>=0) cart[i]={...cart[i],qty:Math.min(10,cart[i].qty+qty)};
    else cart.push({productId:p.id,slug:p.slug,name:p.name,image:p.image,price:p.price,size,colour:colour||p.colours?.[0]||"",qty});
    set({cart}); get().setToast("Cart me add ho gaya");
  },
  setQty:(idx:number,qty:number)=>{ const cart=[...get().cart]; if(qty<1) cart.splice(idx,1); else cart[idx]={...cart[idx],qty:Math.min(10,qty)}; set({cart}) },
  removeLine:(idx:number)=>{ const cart=[...get().cart]; cart.splice(idx,1); set({cart}) },
  clearCart:()=>set({cart:[],coupon:null}),
  toggleWish:(id:string)=>{ const w=get().wishlist.includes(id)?get().wishlist.filter((x:string)=>x!==id):[...get().wishlist,id]; set({wishlist:w}); get().setToast(get().wishlist.includes(id)?"Wishlist me add ho gaya":"Wishlist se hataya") },
  setTheme:(theme:string)=>set({theme}),
  setLang:(lang:string)=>set({lang}),
  setCoupon:(coupon:any)=>set({coupon}),
  addOrder:(o:any)=>set({orders:[o,...get().orders]}),
  updateOrder:(orderNo:string,patch:any)=>set({orders:get().orders.map((o:any)=>o.orderNo===orderNo?{...o,...patch}:o)}),
  setUser:(user:any)=>set({user}),
  registerUser:(u:any)=>set({users:[...get().users,u],user:u}),
  setProducts:(products:any)=>set({products}),
  setCategories:(categories:any)=>set({categories}),
  setCoupons:(coupons:any)=>set({coupons}),
  setReviews:(reviews:any)=>set({reviews}),
  addReview:(r:any)=>set({reviews:[r,...get().reviews]}),
  addMessage:(m:any)=>set({messages:[m,...get().messages]}),
  addSubscriber:(e:string)=>set({subscribers:[...new Set([...get().subscribers,e])]}),
  setSettings:(settings:any)=>set({settings:{...get().settings,...settings}}),
  setAdminAuthed:(v:boolean)=>set({adminAuthed:v}),
  catalogSource:"seed",
  hydrateCatalog:async()=>{
    try{
      const [pr,cr]=await Promise.all([fetch("/api/products",{cache:"no-store"}),fetch("/api/categories",{cache:"no-store"})]);
      const pj=await pr.json().catch(()=>null); const cj=await cr.json().catch(()=>null);
      const patch:any={};
      if(pj?.ok&&Array.isArray(pj.data?.products)&&pj.data.products.length) patch.products=pj.data.products;
      const cats=cj?.data?.categories||cj?.data;
      if(cj?.ok&&Array.isArray(cats)&&cats.length) patch.categories=cats;
      if(Object.keys(patch).length){ patch.catalogSource=pj?.dataSource||cj?.dataSource||"api"; set(patch); }
    }catch{}
  },
}),{ name:"stylespire-store-v2", partialize:(s:any)=>({cart:s.cart,wishlist:s.wishlist,orders:s.orders,user:s.user,users:s.users,theme:s.theme,lang:s.lang,coupon:s.coupon,messages:s.messages,subscribers:s.subscribers,settings:s.settings}) }));

export const cartCount = (cart:CartLine[]) => cart.reduce((a,l)=>a+l.qty,0);
export const cartSubtotal = (cart:CartLine[]) => cart.reduce((a,l)=>a+l.price*l.qty,0);

export const I18N:any = {
  en:{home:"Home",category:"Category",newArrivals:"New Arrivals",bestSellers:"Best Sellers",offers:"Offers",about:"About",contact:"Contact",search:"Search karein…",addCart:"Add to Cart",buyNow:"Buy Now",shop:"Shop",account:"Account",cart:"Cart",wishlist:"Wishlist",checkout:"Checkout"},
  bn:{home:"হোম",category:"ক্যাটাগরি",newArrivals:"নতুন এসেছে",bestSellers:"বেস্ট সেলার",offers:"অফার",about:"আমাদের সম্পর্কে",contact:"যোগাযোগ",search:"খুঁজুন…",addCart:"কার্টে যোগ করুন",buyNow:"এখনই কিনুন",shop:"শপ",account:"অ্যাকাউন্ট",cart:"কার্ট",wishlist:"উইশলিস্ট",checkout:"চেকআউট"},
  hi:{home:"होम",category:"कैटेगरी",newArrivals:"नया आया",bestSellers:"बेस्ट सेलर",offers:"ऑफ़र",about:"हमारे बारे में",contact:"संपर्क",search:"खोजें…",addCart:"कार्ट में डालें",buyNow:"अभी खरीदें",shop:"शॉप",account:"अकाउंट",cart:"कार्ट",wishlist:"विशलिस्ट",checkout:"चेकआउट"},
};
export const t = (lang:string,key:string) => I18N[lang]?.[key] || I18N.en[key] || key;
