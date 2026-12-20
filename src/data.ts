// Seed data + single config. Currency/phone/coupon/delivery yahin se badlein.
import { resolveImage } from "./images";
export const CONFIG = {
  brand: "StyleSpire Collection",
  tagline: "Dikhna hai royal, kharcha smart",
  currencySymbol: "৳",
  currencyCode: "BDT",
  phone: "01924315100",
  whatsapp: "8801924315100",
  email: "stylespirecollection@gmail.com",
  address: "House 09, Road 02, Mirpur 10, Dhaka 1216",
  couponCode: "SPIRE10",
  couponPercent: 10,
  deliveryDhaka: 70,
  deliveryOutside: 130,
  freeDeliveryAbove: 999,
  socials: {
    facebook: "https://facebook.com/stylespirecollection",
    instagram: "https://instagram.com/stylespirecollection",
    youtube: "https://youtube.com/@stylespire_official",
    tiktok: "https://tiktok.com/@stylespirecollection",
    telegram: "https://t.me/StyleSpireCollection",
  },
};
export const money = (n:number) => CONFIG.currencySymbol + Math.round(n).toLocaleString("en-IN");
export type Category = { slug:string; name:string; image:string; subs:{slug:string;name:string}[] };
export type Product = any;
export const CATEGORIES: Category[] = [
 {
  "slug": "panjabi",
  "name": "Panjabi",
  "image": "/images/img-01.jpg",
  "subs": [
   {
    "slug": "italian",
    "name": "Italian"
   },
   {
    "slug": "pakistani",
    "name": "Pakistani"
   }
  ]
 },
 {
  "slug": "gift-combo",
  "name": "Gift Combo",
  "image": "/images/img-02.jpg",
  "subs": [
   {
    "slug": "panjabi-gift-combo-set",
    "name": "Panjabi Gift Combo Set"
   },
   {
    "slug": "shirt-gift-combo-set",
    "name": "Shirt Gift Combo Set"
   }
  ]
 },
 {
  "slug": "shirt",
  "name": "Shirt",
  "image": "/images/img-06.jpg",
  "subs": [
   {
    "slug": "check",
    "name": "Check"
   },
   {
    "slug": "printed",
    "name": "Printed"
   },
   {
    "slug": "solid",
    "name": "Solid"
   }
  ]
 },
 {
  "slug": "t-shirt",
  "name": "T-shirt",
  "image": "/images/img-08.jpg",
  "subs": [
   {
    "slug": "drop-shoulder",
    "name": "Drop Shoulder"
   },
   {
    "slug": "half-sleeve",
    "name": "Half Sleeve"
   },
   {
    "slug": "long-sleeve",
    "name": "Long Sleeve"
   },
   {
    "slug": "polo",
    "name": "Polo"
   },
   {
    "slug": "printed",
    "name": "Printed"
   }
  ]
 },
 {
  "slug": "tracksuit",
  "name": "Tracksuit",
  "image": "/images/img-10.jpg",
  "subs": [
   {
    "slug": "t-shirt-and-trouser-set",
    "name": "T-Shirt & Trouser Set"
   },
   {
    "slug": "t-shirt-and-shorts-set",
    "name": "T-Shirt & Shorts Set"
   }
  ]
 },
 {
  "slug": "jersey",
  "name": "Jersey",
  "image": "/images/img-11.jpg",
  "subs": [
   {
    "slug": "argentina",
    "name": "Argentina"
   },
   {
    "slug": "brazil",
    "name": "Brazil"
   }
  ]
 },
 {
  "slug": "pant",
  "name": "Pant",
  "image": "/images/img-12.jpg",
  "subs": [
   {
    "slug": "denim-jeans",
    "name": "Denim Jeans"
   },
   {
    "slug": "trousers",
    "name": "Trousers"
   }
  ]
 },
 {
  "slug": "kids",
  "name": "Kids",
  "image": "/images/img-09.jpg",
  "subs": [
   {
    "slug": "kids-combo-set",
    "name": "Kids Combo Set"
   },
   {
    "slug": "kids-t-shirt",
    "name": "Kids T-shirt"
   }
  ]
 },
 {
  "slug": "watch",
  "name": "Watch",
  "image": "/images/img-03.jpg",
  "subs": []
 },
 {
  "slug": "perfume",
  "name": "Perfume",
  "image": "/images/img-13.jpg",
  "subs": [
   {
    "slug": "dior",
    "name": "Dior"
   },
   {
    "slug": "vampire-blood",
    "name": "Vampire Blood"
   }
  ]
 },
 {
  "slug": "mystery-box",
  "name": "Mystery Box",
  "image": "/images/img-14.jpg",
  "subs": []
 }
];
export const PRODUCTS: Product[] = [
 {
  "id": "p01",
  "name": "Shirt Gift Combo Set - Black",
  "slug": "shirt-gift-combo-set-black",
  "category": "gift-combo",
  "sub": "shirt-gift-combo-set",
  "price": 1100,
  "compareAt": 1350,
  "image": "/images/img-02.jpg",
  "images": [
   "/images/img-02.jpg"
  ],
  "sizes": [
   "M",
   "L",
   "XL"
  ],
  "colours": [
   "Black"
  ],
  "stock": 18,
  "sku": "SS-0001",
  "rating": 4.8,
  "reviewsCount": 126,
  "tags": [
   "best-seller",
   "gift",
   "deal"
  ],
  "description": "Shirt + Wallet + Watch gift combo set, sundar gift packing ke saath. Birthday, anniversary ya Eid gift ke liye perfect.",
  "features": [
   "Premium fabric / finishing",
   "Quality checked packing",
   "7 din easy return / size exchange",
   "Cash on Delivery available"
  ],
  "dealEndsAt": "rolling-midnight",
  "createdAt": "2026-12-10",
  "sold": 200
 },
 {
  "id": "p02",
  "name": "Shirt Gift Combo Set - Blue",
  "slug": "shirt-gift-combo-set-blue",
  "category": "gift-combo",
  "sub": "shirt-gift-combo-set",
  "price": 1100,
  "compareAt": 1350,
  "image": "/images/img-04.jpg",
  "images": [
   "/images/img-04.jpg"
  ],
  "sizes": [
   "M",
   "L",
   "XL"
  ],
  "colours": [
   "Blue"
  ],
  "stock": 18,
  "sku": "SS-0002",
  "rating": 4.8,
  "reviewsCount": 126,
  "tags": [
   "best-seller",
   "gift"
  ],
  "description": "Shirt + Wallet + Watch gift combo set, sundar gift packing ke saath. Birthday, anniversary ya Eid gift ke liye perfect.",
  "features": [
   "Premium fabric / finishing",
   "Quality checked packing",
   "7 din easy return / size exchange",
   "Cash on Delivery available"
  ],
  "dealEndsAt": null,
  "createdAt": "2026-12-11",
  "sold": 195
 },
 {
  "id": "p03",
  "name": "Shirt Gift Combo Set - Maroon",
  "slug": "shirt-gift-combo-set-maroon",
  "category": "gift-combo",
  "sub": "shirt-gift-combo-set",
  "price": 1100,
  "compareAt": 1350,
  "image": "/images/img-02.jpg",
  "images": [
   "/images/img-02.jpg"
  ],
  "sizes": [
   "M",
   "L",
   "XL"
  ],
  "colours": [
   "Maroon"
  ],
  "stock": 18,
  "sku": "SS-0003",
  "rating": 4.8,
  "reviewsCount": 126,
  "tags": [
   "best-seller",
   "gift"
  ],
  "description": "Shirt + Wallet + Watch gift combo set, sundar gift packing ke saath. Birthday, anniversary ya Eid gift ke liye perfect.",
  "features": [
   "Premium fabric / finishing",
   "Quality checked packing",
   "7 din easy return / size exchange",
   "Cash on Delivery available"
  ],
  "dealEndsAt": null,
  "createdAt": "2026-12-12",
  "sold": 190
 },
 {
  "id": "p04",
  "name": "Shirt Gift Combo Set - Green",
  "slug": "shirt-gift-combo-set-green",
  "category": "gift-combo",
  "sub": "shirt-gift-combo-set",
  "price": 1100,
  "compareAt": 1350,
  "image": "/images/img-04.jpg",
  "images": [
   "/images/img-04.jpg"
  ],
  "sizes": [
   "M",
   "L",
   "XL"
  ],
  "colours": [
   "Green"
  ],
  "stock": 18,
  "sku": "SS-0004",
  "rating": 4.8,
  "reviewsCount": 126,
  "tags": [
   "best-seller",
   "gift"
  ],
  "description": "Shirt + Wallet + Watch gift combo set, sundar gift packing ke saath. Birthday, anniversary ya Eid gift ke liye perfect.",
  "features": [
   "Premium fabric / finishing",
   "Quality checked packing",
   "7 din easy return / size exchange",
   "Cash on Delivery available"
  ],
  "dealEndsAt": null,
  "createdAt": "2026-12-13",
  "sold": 185
 },
 {
  "id": "p05",
  "name": "Shirt Gift Combo Set - Silver",
  "slug": "shirt-gift-combo-set-silver",
  "category": "gift-combo",
  "sub": "shirt-gift-combo-set",
  "price": 1100,
  "compareAt": 1350,
  "image": "/images/img-04.jpg",
  "images": [
   "/images/img-04.jpg"
  ],
  "sizes": [
   "M",
   "L",
   "XL"
  ],
  "colours": [
   "Silver"
  ],
  "stock": 18,
  "sku": "SS-0005",
  "rating": 4.8,
  "reviewsCount": 126,
  "tags": [
   "best-seller",
   "gift"
  ],
  "description": "Shirt + Wallet + Watch gift combo set, sundar gift packing ke saath. Birthday, anniversary ya Eid gift ke liye perfect.",
  "features": [
   "Premium fabric / finishing",
   "Quality checked packing",
   "7 din easy return / size exchange",
   "Cash on Delivery available"
  ],
  "dealEndsAt": null,
  "createdAt": "2026-12-14",
  "sold": 180
 },
 {
  "id": "p06",
  "name": "Shirt Gift Combo Set - Purple",
  "slug": "shirt-gift-combo-set-purple",
  "category": "gift-combo",
  "sub": "shirt-gift-combo-set",
  "price": 1100,
  "compareAt": 1350,
  "image": "/images/img-04.jpg",
  "images": [
   "/images/img-04.jpg"
  ],
  "sizes": [
   "M",
   "L",
   "XL"
  ],
  "colours": [
   "Purple"
  ],
  "stock": 18,
  "sku": "SS-0006",
  "rating": 4.8,
  "reviewsCount": 126,
  "tags": [
   "best-seller",
   "gift"
  ],
  "description": "Shirt + Wallet + Watch gift combo set, sundar gift packing ke saath. Birthday, anniversary ya Eid gift ke liye perfect.",
  "features": [
   "Premium fabric / finishing",
   "Quality checked packing",
   "7 din easy return / size exchange",
   "Cash on Delivery available"
  ],
  "dealEndsAt": null,
  "createdAt": "2026-12-15",
  "sold": 175
 },
 {
  "id": "p07",
  "name": "Shirt Gift Combo Set - White",
  "slug": "shirt-gift-combo-set-white",
  "category": "gift-combo",
  "sub": "shirt-gift-combo-set",
  "price": 1100,
  "compareAt": 1350,
  "image": "/images/img-02.jpg",
  "images": [
   "/images/img-02.jpg"
  ],
  "sizes": [
   "M",
   "L",
   "XL"
  ],
  "colours": [
   "White"
  ],
  "stock": 18,
  "sku": "SS-0007",
  "rating": 4.8,
  "reviewsCount": 126,
  "tags": [
   "best-seller",
   "gift"
  ],
  "description": "Shirt + Wallet + Watch gift combo set, sundar gift packing ke saath. Birthday, anniversary ya Eid gift ke liye perfect.",
  "features": [
   "Premium fabric / finishing",
   "Quality checked packing",
   "7 din easy return / size exchange",
   "Cash on Delivery available"
  ],
  "dealEndsAt": null,
  "createdAt": "2026-12-16",
  "sold": 170
 },
 {
  "id": "p08",
  "name": "Shirt Gift Combo Set - Sky Blue",
  "slug": "shirt-gift-combo-set-sky-blue",
  "category": "gift-combo",
  "sub": "shirt-gift-combo-set",
  "price": 1100,
  "compareAt": 1350,
  "image": "/images/img-04.jpg",
  "images": [
   "/images/img-04.jpg"
  ],
  "sizes": [
   "M",
   "L",
   "XL"
  ],
  "colours": [
   "Sky Blue"
  ],
  "stock": 18,
  "sku": "SS-0008",
  "rating": 4.8,
  "reviewsCount": 126,
  "tags": [
   "best-seller",
   "gift"
  ],
  "description": "Shirt + Wallet + Watch gift combo set, sundar gift packing ke saath. Birthday, anniversary ya Eid gift ke liye perfect.",
  "features": [
   "Premium fabric / finishing",
   "Quality checked packing",
   "7 din easy return / size exchange",
   "Cash on Delivery available"
  ],
  "dealEndsAt": null,
  "createdAt": "2026-12-17",
  "sold": 165
 },
 {
  "id": "p09",
  "name": "Shirt Gift Combo Set - Pink",
  "slug": "shirt-gift-combo-set-pink",
  "category": "gift-combo",
  "sub": "shirt-gift-combo-set",
  "price": 1100,
  "compareAt": 1350,
  "image": "/images/img-04.jpg",
  "images": [
   "/images/img-04.jpg"
  ],
  "sizes": [
   "M",
   "L",
   "XL"
  ],
  "colours": [
   "Pink"
  ],
  "stock": 18,
  "sku": "SS-0009",
  "rating": 4.8,
  "reviewsCount": 126,
  "tags": [
   "best-seller",
   "gift"
  ],
  "description": "Shirt + Wallet + Watch gift combo set, sundar gift packing ke saath. Birthday, anniversary ya Eid gift ke liye perfect.",
  "features": [
   "Premium fabric / finishing",
   "Quality checked packing",
   "7 din easy return / size exchange",
   "Cash on Delivery available"
  ],
  "dealEndsAt": null,
  "createdAt": "2026-12-18",
  "sold": 160
 },
 {
  "id": "p10",
  "name": "Panjabi Gift Combo Set - Royal",
  "slug": "panjabi-gift-combo-set-royal",
  "category": "gift-combo",
  "sub": "panjabi-gift-combo-set",
  "price": 1450,
  "compareAt": 1850,
  "image": "/images/img-04.jpg",
  "images": [
   "/images/img-04.jpg"
  ],
  "sizes": [
   "M",
   "L",
   "XL",
   "XXL"
  ],
  "colours": [
   "Maroon"
  ],
  "stock": 24,
  "sku": "SS-0010",
  "rating": 4.8,
  "reviewsCount": 126,
  "tags": [
   "gift",
   "new"
  ],
  "description": "Panjabi Gift Combo Set - Royal — premium quality, comfortable fit, Cash on Delivery pure Bangladesh me. Photo jaisa product, haath me milne par paisa dein.",
  "features": [
   "Premium fabric / finishing",
   "Quality checked packing",
   "7 din easy return / size exchange",
   "Cash on Delivery available"
  ],
  "dealEndsAt": null,
  "createdAt": "2026-12-19",
  "sold": 155
 },
 {
  "id": "p11",
  "name": "Italian Panjabi - Cream Royal",
  "slug": "italian-panjabi-cream-royal",
  "category": "panjabi",
  "sub": "italian",
  "price": 1250,
  "compareAt": 1650,
  "image": "/images/img-01.jpg",
  "images": [
   "/images/img-01.jpg"
  ],
  "sizes": [
   "M",
   "L",
   "XL",
   "XXL"
  ],
  "colours": [
   "Cream"
  ],
  "stock": 24,
  "sku": "SS-0011",
  "rating": 4.8,
  "reviewsCount": 126,
  "tags": [
   "best-seller"
  ],
  "description": "Italian Panjabi - Cream Royal — premium quality, comfortable fit, Cash on Delivery pure Bangladesh me. Photo jaisa product, haath me milne par paisa dein.",
  "features": [
   "Premium fabric / finishing",
   "Quality checked packing",
   "7 din easy return / size exchange",
   "Cash on Delivery available"
  ],
  "dealEndsAt": null,
  "createdAt": "2026-12-10",
  "sold": 150
 },
 {
  "id": "p12",
  "name": "Pakistani Panjabi - Golden",
  "slug": "pakistani-panjabi-golden",
  "category": "panjabi",
  "sub": "pakistani",
  "price": 1350,
  "compareAt": 1750,
  "image": "/images/img-05.jpg",
  "images": [
   "/images/img-05.jpg"
  ],
  "sizes": [
   "M",
   "L",
   "XL"
  ],
  "colours": [
   "Golden"
  ],
  "stock": 24,
  "sku": "SS-0012",
  "rating": 4.8,
  "reviewsCount": 126,
  "tags": [
   "new"
  ],
  "description": "Pakistani Panjabi - Golden — premium quality, comfortable fit, Cash on Delivery pure Bangladesh me. Photo jaisa product, haath me milne par paisa dein.",
  "features": [
   "Premium fabric / finishing",
   "Quality checked packing",
   "7 din easy return / size exchange",
   "Cash on Delivery available"
  ],
  "dealEndsAt": null,
  "createdAt": "2026-12-11",
  "sold": 145
 },
 {
  "id": "p13",
  "name": "Premium Check Shirt",
  "slug": "premium-check-shirt",
  "category": "shirt",
  "sub": "check",
  "price": 850,
  "compareAt": 1150,
  "image": "/images/img-06.jpg",
  "images": [
   "/images/img-06.jpg"
  ],
  "sizes": [
   "M",
   "L",
   "XL"
  ],
  "colours": [
   "Blue"
  ],
  "stock": 24,
  "sku": "SS-0013",
  "rating": 4.8,
  "reviewsCount": 126,
  "tags": [
   "best-seller"
  ],
  "description": "Premium Check Shirt — premium quality, comfortable fit, Cash on Delivery pure Bangladesh me. Photo jaisa product, haath me milne par paisa dein.",
  "features": [
   "Premium fabric / finishing",
   "Quality checked packing",
   "7 din easy return / size exchange",
   "Cash on Delivery available"
  ],
  "dealEndsAt": null,
  "createdAt": "2026-12-12",
  "sold": 140
 },
 {
  "id": "p14",
  "name": "Printed Casual Shirt",
  "slug": "printed-casual-shirt",
  "category": "shirt",
  "sub": "printed",
  "price": 790,
  "compareAt": 1050,
  "image": "/images/img-07.jpg",
  "images": [
   "/images/img-07.jpg"
  ],
  "sizes": [
   "M",
   "L",
   "XL"
  ],
  "colours": [
   "Sky Blue"
  ],
  "stock": 24,
  "sku": "SS-0014",
  "rating": 4.8,
  "reviewsCount": 126,
  "tags": [
   "new"
  ],
  "description": "Printed Casual Shirt — premium quality, comfortable fit, Cash on Delivery pure Bangladesh me. Photo jaisa product, haath me milne par paisa dein.",
  "features": [
   "Premium fabric / finishing",
   "Quality checked packing",
   "7 din easy return / size exchange",
   "Cash on Delivery available"
  ],
  "dealEndsAt": null,
  "createdAt": "2026-12-13",
  "sold": 135
 },
 {
  "id": "p15",
  "name": "Solid Formal Shirt",
  "slug": "solid-formal-shirt",
  "category": "shirt",
  "sub": "solid",
  "price": 890,
  "compareAt": 1190,
  "image": "/images/img-07.jpg",
  "images": [
   "/images/img-07.jpg"
  ],
  "sizes": [
   "M",
   "L",
   "XL",
   "XXL"
  ],
  "colours": [
   "White"
  ],
  "stock": 24,
  "sku": "SS-0015",
  "rating": 4.8,
  "reviewsCount": 126,
  "tags": [],
  "description": "Solid Formal Shirt — premium quality, comfortable fit, Cash on Delivery pure Bangladesh me. Photo jaisa product, haath me milne par paisa dein.",
  "features": [
   "Premium fabric / finishing",
   "Quality checked packing",
   "7 din easy return / size exchange",
   "Cash on Delivery available"
  ],
  "dealEndsAt": null,
  "createdAt": "2026-12-14",
  "sold": 130
 },
 {
  "id": "p16",
  "name": "Drop Shoulder T-shirt",
  "slug": "drop-shoulder-t-shirt",
  "category": "t-shirt",
  "sub": "drop-shoulder",
  "price": 550,
  "compareAt": 750,
  "image": "/images/img-08.jpg",
  "images": [
   "/images/img-08.jpg"
  ],
  "sizes": [
   "M",
   "L",
   "XL"
  ],
  "colours": [
   "Olive"
  ],
  "stock": 24,
  "sku": "SS-0016",
  "rating": 4.8,
  "reviewsCount": 126,
  "tags": [
   "best-seller"
  ],
  "description": "Drop Shoulder T-shirt — premium quality, comfortable fit, Cash on Delivery pure Bangladesh me. Photo jaisa product, haath me milne par paisa dein.",
  "features": [
   "Premium fabric / finishing",
   "Quality checked packing",
   "7 din easy return / size exchange",
   "Cash on Delivery available"
  ],
  "dealEndsAt": null,
  "createdAt": "2026-12-15",
  "sold": 125
 },
 {
  "id": "p17",
  "name": "Half Sleeve Basic T-shirt",
  "slug": "half-sleeve-basic-t-shirt",
  "category": "t-shirt",
  "sub": "half-sleeve",
  "price": 450,
  "compareAt": 650,
  "image": "/images/img-09.jpg",
  "images": [
   "/images/img-09.jpg"
  ],
  "sizes": [
   "M",
   "L",
   "XL"
  ],
  "colours": [
   "Navy"
  ],
  "stock": 24,
  "sku": "SS-0017",
  "rating": 4.8,
  "reviewsCount": 126,
  "tags": [],
  "description": "Half Sleeve Basic T-shirt — premium quality, comfortable fit, Cash on Delivery pure Bangladesh me. Photo jaisa product, haath me milne par paisa dein.",
  "features": [
   "Premium fabric / finishing",
   "Quality checked packing",
   "7 din easy return / size exchange",
   "Cash on Delivery available"
  ],
  "dealEndsAt": null,
  "createdAt": "2026-12-16",
  "sold": 120
 },
 {
  "id": "p18",
  "name": "Long Sleeve T-shirt",
  "slug": "long-sleeve-t-shirt",
  "category": "t-shirt",
  "sub": "long-sleeve",
  "price": 590,
  "compareAt": 790,
  "image": "/images/img-08.jpg",
  "images": [
   "/images/img-08.jpg"
  ],
  "sizes": [
   "M",
   "L",
   "XL"
  ],
  "colours": [
   "Black"
  ],
  "stock": 24,
  "sku": "SS-0018",
  "rating": 4.8,
  "reviewsCount": 126,
  "tags": [
   "new"
  ],
  "description": "Long Sleeve T-shirt — premium quality, comfortable fit, Cash on Delivery pure Bangladesh me. Photo jaisa product, haath me milne par paisa dein.",
  "features": [
   "Premium fabric / finishing",
   "Quality checked packing",
   "7 din easy return / size exchange",
   "Cash on Delivery available"
  ],
  "dealEndsAt": null,
  "createdAt": "2026-12-17",
  "sold": 115
 },
 {
  "id": "p19",
  "name": "Polo T-shirt Premium",
  "slug": "polo-t-shirt-premium",
  "category": "t-shirt",
  "sub": "polo",
  "price": 690,
  "compareAt": 920,
  "image": "/images/img-09.jpg",
  "images": [
   "/images/img-09.jpg"
  ],
  "sizes": [
   "M",
   "L",
   "XL"
  ],
  "colours": [
   "Maroon"
  ],
  "stock": 24,
  "sku": "SS-0019",
  "rating": 4.8,
  "reviewsCount": 126,
  "tags": [],
  "description": "Polo T-shirt Premium — premium quality, comfortable fit, Cash on Delivery pure Bangladesh me. Photo jaisa product, haath me milne par paisa dein.",
  "features": [
   "Premium fabric / finishing",
   "Quality checked packing",
   "7 din easy return / size exchange",
   "Cash on Delivery available"
  ],
  "dealEndsAt": null,
  "createdAt": "2026-12-18",
  "sold": 110
 },
 {
  "id": "p20",
  "name": "Tracksuit T-Shirt & Trouser Set",
  "slug": "tracksuit-t-shirt-and-trouser-set",
  "category": "tracksuit",
  "sub": "t-shirt-and-trouser-set",
  "price": 1150,
  "compareAt": 1490,
  "image": "/images/img-10.jpg",
  "images": [
   "/images/img-10.jpg"
  ],
  "sizes": [
   "M",
   "L",
   "XL"
  ],
  "colours": [
   "Black"
  ],
  "stock": 24,
  "sku": "SS-0020",
  "rating": 4.8,
  "reviewsCount": 126,
  "tags": [
   "best-seller"
  ],
  "description": "Tracksuit T-Shirt & Trouser Set — premium quality, comfortable fit, Cash on Delivery pure Bangladesh me. Photo jaisa product, haath me milne par paisa dein.",
  "features": [
   "Premium fabric / finishing",
   "Quality checked packing",
   "7 din easy return / size exchange",
   "Cash on Delivery available"
  ],
  "dealEndsAt": null,
  "createdAt": "2026-12-19",
  "sold": 105
 },
 {
  "id": "p21",
  "name": "Tracksuit T-Shirt & Shorts Set",
  "slug": "tracksuit-t-shirt-and-shorts-set",
  "category": "tracksuit",
  "sub": "t-shirt-and-shorts-set",
  "price": 950,
  "compareAt": 1250,
  "image": "/images/img-10.jpg",
  "images": [
   "/images/img-10.jpg"
  ],
  "sizes": [
   "M",
   "L",
   "XL"
  ],
  "colours": [
   "Grey"
  ],
  "stock": 24,
  "sku": "SS-0021",
  "rating": 4.8,
  "reviewsCount": 126,
  "tags": [
   "new"
  ],
  "description": "Tracksuit T-Shirt & Shorts Set — premium quality, comfortable fit, Cash on Delivery pure Bangladesh me. Photo jaisa product, haath me milne par paisa dein.",
  "features": [
   "Premium fabric / finishing",
   "Quality checked packing",
   "7 din easy return / size exchange",
   "Cash on Delivery available"
  ],
  "dealEndsAt": null,
  "createdAt": "2026-12-10",
  "sold": 100
 },
 {
  "id": "p22",
  "name": "Argentina Jersey",
  "slug": "argentina-jersey",
  "category": "jersey",
  "sub": "argentina",
  "price": 650,
  "compareAt": 890,
  "image": "/images/img-11.jpg",
  "images": [
   "/images/img-11.jpg"
  ],
  "sizes": [
   "M",
   "L",
   "XL"
  ],
  "colours": [
   "Sky Blue"
  ],
  "stock": 24,
  "sku": "SS-0022",
  "rating": 4.8,
  "reviewsCount": 126,
  "tags": [
   "best-seller"
  ],
  "description": "Argentina Jersey — premium quality, comfortable fit, Cash on Delivery pure Bangladesh me. Photo jaisa product, haath me milne par paisa dein.",
  "features": [
   "Premium fabric / finishing",
   "Quality checked packing",
   "7 din easy return / size exchange",
   "Cash on Delivery available"
  ],
  "dealEndsAt": null,
  "createdAt": "2026-12-11",
  "sold": 95
 },
 {
  "id": "p23",
  "name": "Brazil Jersey",
  "slug": "brazil-jersey",
  "category": "jersey",
  "sub": "brazil",
  "price": 650,
  "compareAt": 890,
  "image": "/images/img-11.jpg",
  "images": [
   "/images/img-11.jpg"
  ],
  "sizes": [
   "M",
   "L",
   "XL"
  ],
  "colours": [
   "Yellow"
  ],
  "stock": 24,
  "sku": "SS-0023",
  "rating": 4.8,
  "reviewsCount": 126,
  "tags": [],
  "description": "Brazil Jersey — premium quality, comfortable fit, Cash on Delivery pure Bangladesh me. Photo jaisa product, haath me milne par paisa dein.",
  "features": [
   "Premium fabric / finishing",
   "Quality checked packing",
   "7 din easy return / size exchange",
   "Cash on Delivery available"
  ],
  "dealEndsAt": null,
  "createdAt": "2026-12-12",
  "sold": 90
 },
 {
  "id": "p24",
  "name": "Denim Jeans Pant",
  "slug": "denim-jeans-pant",
  "category": "pant",
  "sub": "denim-jeans",
  "price": 1050,
  "compareAt": 1390,
  "image": "/images/img-12.jpg",
  "images": [
   "/images/img-12.jpg"
  ],
  "sizes": [
   "M",
   "L",
   "XL"
  ],
  "colours": [
   "Blue"
  ],
  "stock": 24,
  "sku": "SS-0024",
  "rating": 4.8,
  "reviewsCount": 126,
  "tags": [],
  "description": "Denim Jeans Pant — premium quality, comfortable fit, Cash on Delivery pure Bangladesh me. Photo jaisa product, haath me milne par paisa dein.",
  "features": [
   "Premium fabric / finishing",
   "Quality checked packing",
   "7 din easy return / size exchange",
   "Cash on Delivery available"
  ],
  "dealEndsAt": null,
  "createdAt": "2026-12-13",
  "sold": 85
 },
 {
  "id": "p25",
  "name": "Formal Trousers Pant",
  "slug": "formal-trousers-pant",
  "category": "pant",
  "sub": "trousers",
  "price": 950,
  "compareAt": 1250,
  "image": "/images/img-12.jpg",
  "images": [
   "/images/img-12.jpg"
  ],
  "sizes": [
   "M",
   "L",
   "XL",
   "XXL"
  ],
  "colours": [
   "Olive"
  ],
  "stock": 24,
  "sku": "SS-0025",
  "rating": 4.8,
  "reviewsCount": 126,
  "tags": [
   "new"
  ],
  "description": "Formal Trousers Pant — premium quality, comfortable fit, Cash on Delivery pure Bangladesh me. Photo jaisa product, haath me milne par paisa dein.",
  "features": [
   "Premium fabric / finishing",
   "Quality checked packing",
   "7 din easy return / size exchange",
   "Cash on Delivery available"
  ],
  "dealEndsAt": null,
  "createdAt": "2026-12-14",
  "sold": 80
 },
 {
  "id": "p26",
  "name": "Kids Combo Set",
  "slug": "kids-combo-set",
  "category": "kids",
  "sub": "kids-combo-set",
  "price": 750,
  "compareAt": 990,
  "image": "/images/img-09.jpg",
  "images": [
   "/images/img-09.jpg"
  ],
  "sizes": [
   "M",
   "L"
  ],
  "colours": [
   "Navy"
  ],
  "stock": 24,
  "sku": "SS-0026",
  "rating": 4.8,
  "reviewsCount": 126,
  "tags": [
   "new"
  ],
  "description": "Kids Combo Set — premium quality, comfortable fit, Cash on Delivery pure Bangladesh me. Photo jaisa product, haath me milne par paisa dein.",
  "features": [
   "Premium fabric / finishing",
   "Quality checked packing",
   "7 din easy return / size exchange",
   "Cash on Delivery available"
  ],
  "dealEndsAt": null,
  "createdAt": "2026-12-15",
  "sold": 75
 },
 {
  "id": "p27",
  "name": "Kids T-shirt",
  "slug": "kids-t-shirt",
  "category": "kids",
  "sub": "kids-t-shirt",
  "price": 390,
  "compareAt": 550,
  "image": "/images/img-08.jpg",
  "images": [
   "/images/img-08.jpg"
  ],
  "sizes": [
   "M",
   "L"
  ],
  "colours": [
   "Green"
  ],
  "stock": 24,
  "sku": "SS-0027",
  "rating": 4.8,
  "reviewsCount": 126,
  "tags": [],
  "description": "Kids T-shirt — premium quality, comfortable fit, Cash on Delivery pure Bangladesh me. Photo jaisa product, haath me milne par paisa dein.",
  "features": [
   "Premium fabric / finishing",
   "Quality checked packing",
   "7 din easy return / size exchange",
   "Cash on Delivery available"
  ],
  "dealEndsAt": null,
  "createdAt": "2026-12-16",
  "sold": 70
 },
 {
  "id": "p28",
  "name": "Classic Leather Watch",
  "slug": "classic-leather-watch",
  "category": "watch",
  "sub": "",
  "price": 990,
  "compareAt": 1450,
  "image": "/images/img-03.jpg",
  "images": [
   "/images/img-03.jpg"
  ],
  "sizes": [],
  "colours": [
   "Black"
  ],
  "stock": 24,
  "sku": "SS-0028",
  "rating": 4.8,
  "reviewsCount": 126,
  "tags": [
   "best-seller"
  ],
  "description": "Classic black dial leather strap watch, gift packing ke saath.",
  "features": [
   "Premium fabric / finishing",
   "Quality checked packing",
   "7 din easy return / size exchange",
   "Cash on Delivery available"
  ],
  "dealEndsAt": null,
  "createdAt": "2026-12-17",
  "sold": 65
 },
 {
  "id": "p29",
  "name": "Dior Style Perfume",
  "slug": "dior-style-perfume",
  "category": "perfume",
  "sub": "dior",
  "price": 850,
  "compareAt": 1200,
  "image": "/images/img-13.jpg",
  "images": [
   "/images/img-13.jpg"
  ],
  "sizes": [],
  "colours": [
   "Golden"
  ],
  "stock": 24,
  "sku": "SS-0029",
  "rating": 4.8,
  "reviewsCount": 126,
  "tags": [
   "new"
  ],
  "description": "Dior Style Perfume — premium quality, comfortable fit, Cash on Delivery pure Bangladesh me. Photo jaisa product, haath me milne par paisa dein.",
  "features": [
   "Premium fabric / finishing",
   "Quality checked packing",
   "7 din easy return / size exchange",
   "Cash on Delivery available"
  ],
  "dealEndsAt": null,
  "createdAt": "2026-12-18",
  "sold": 60
 },
 {
  "id": "p30",
  "name": "Vampire Blood Perfume",
  "slug": "vampire-blood-perfume",
  "category": "perfume",
  "sub": "vampire-blood",
  "price": 790,
  "compareAt": 1100,
  "image": "/images/img-13.jpg",
  "images": [
   "/images/img-13.jpg"
  ],
  "sizes": [],
  "colours": [
   "Red"
  ],
  "stock": 24,
  "sku": "SS-0030",
  "rating": 4.8,
  "reviewsCount": 126,
  "tags": [],
  "description": "Vampire Blood Perfume — premium quality, comfortable fit, Cash on Delivery pure Bangladesh me. Photo jaisa product, haath me milne par paisa dein.",
  "features": [
   "Premium fabric / finishing",
   "Quality checked packing",
   "7 din easy return / size exchange",
   "Cash on Delivery available"
  ],
  "dealEndsAt": null,
  "createdAt": "2026-12-19",
  "sold": 55
 },
 {
  "id": "p31",
  "name": "Mystery Box Surprise",
  "slug": "mystery-box-surprise",
  "category": "mystery-box",
  "sub": "",
  "price": 499,
  "compareAt": 999,
  "image": "/images/img-14.jpg",
  "images": [
   "/images/img-14.jpg"
  ],
  "sizes": [],
  "colours": [
   "Black"
  ],
  "stock": 24,
  "sku": "SS-0031",
  "rating": 4.8,
  "reviewsCount": 126,
  "tags": [
   "offer"
  ],
  "description": "Mystery Box me surprise fashion items — value hamesha price se zyada!",
  "features": [
   "Premium fabric / finishing",
   "Quality checked packing",
   "7 din easy return / size exchange",
   "Cash on Delivery available"
  ],
  "dealEndsAt": null,
  "createdAt": "2026-12-10",
  "sold": 50
 }
];
export const REVIEWS = [
 {
  "id": "r1",
  "name": "Rakib H.",
  "rating": 5,
  "text": "Gift combo quality khub bhalo, packing sundor chilo. COD te peyechi 2 dine.",
  "product": "Shirt Gift Combo Set - Black",
  "approved": true
 },
 {
  "id": "r2",
  "name": "Tanvir S.",
  "rating": 5,
  "text": "Panjabi fit perfect, kapor soft. Abar order korbo inshaAllah.",
  "product": "Italian Panjabi - Cream Royal",
  "approved": true
 },
 {
  "id": "r3",
  "name": "Ariful I.",
  "rating": 4,
  "text": "Watch ta dekhte premium, delivery ektu deri hoise but product bhalo.",
  "product": "Classic Leather Watch",
  "approved": true
 },
 {
  "id": "r4",
  "name": "Mehedi R.",
  "rating": 5,
  "text": "Tracksuit quality price onujayi best. Size exchange o easy chilo.",
  "product": "Tracksuit T-Shirt & Trouser Set",
  "approved": true
 }
];
export const COUPONS = [{code:"SPIRE10",percent:10,active:true},{code:"EID15",percent:15,active:true}];
export const catName = (slug:string) => CATEGORIES.find(c=>c.slug===slug)?.name || slug;
export const subName = (cat:string, sub:string) => CATEGORIES.find(c=>c.slug===cat)?.subs.find(s=>s.slug===sub)?.name || sub;
// Embedded data-URI images: /images/img-XX.jpg paths ko data URI me badlo (GitHub text-push ke liye).
for (const c of CATEGORIES) c.image = resolveImage(c.image);
for (const p of PRODUCTS) { p.image = resolveImage(p.image); if (Array.isArray(p.images)) p.images = p.images.map((i:string)=>resolveImage(i)); }
