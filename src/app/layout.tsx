import type { Metadata } from "next";
import { Playfair_Display, Inter } from "next/font/google";
import "./globals.css";
import { Header, Footer, BottomNav, Toast, WhatsAppFloat } from "@/components";
import { Suspense } from "react";
import { resolveImage } from "@/images";

const playfair = Playfair_Display({ subsets:["latin"], variable:"--font-serif", display:"swap" });
const inter = Inter({ subsets:["latin"], variable:"--font-sans", display:"swap" });

export const metadata: Metadata = {
  title: { default:"StyleSpire Collection — Men's Fashion, Cash on Delivery", template:"%s — StyleSpire Collection" },
  description:"Panjabi, gift combo, shirt, T-shirt, watch aur perfume — Cash on Delivery pure Bangladesh me. Dikhna hai royal, kharcha smart.",
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "https://stylespire-redesign.netlify.app"),
  openGraph: { title:"StyleSpire Collection", description:"Men's fashion, Cash on Delivery pure Bangladesh me.", type:"website", images:["/images/img-02.jpg"] },
  twitter: { card:"summary_large_image", title:"StyleSpire Collection", description:"Men's fashion, Cash on Delivery." },
  icons: { icon: resolveImage("/images/img-03.jpg") },
};
export default function RootLayout({ children }:{ children:React.ReactNode }) {
  return <html lang="en" data-theme="dark" suppressHydrationWarning>
    <head>
      <meta name="theme-color" content="#0B0B0D"/>
      <script dangerouslySetInnerHTML={{__html:`try{var t=localStorage.getItem('ss-theme');if(t)document.documentElement.dataset.theme=t}catch(e){}`}}/>
    </head>
    <body className={`${playfair.variable} ${inter.variable}`} style={{fontFamily:"var(--font-sans),Inter,system-ui,sans-serif"}}>
      <Suspense fallback={null}><Header/></Suspense>
      <Suspense fallback={<div className="wrap section"><div className="skeleton"/></div>}>{children}</Suspense>
      <Footer/><BottomNav/><WhatsAppFloat/><Toast/>
    </body></html>;
}
