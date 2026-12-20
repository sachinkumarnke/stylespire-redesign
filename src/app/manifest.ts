import type { MetadataRoute } from "next";
export default function manifest(): MetadataRoute.Manifest {
  return { name:"StyleSpire Collection", short_name:"StyleSpire", start_url:"/",
    display:"standalone", background_color:"#0B0B0D", theme_color:"#0B0B0D",
    icons:[{ src:"/images/img-03.jpg", sizes:"512x512", type:"image/jpeg" }] };
}
