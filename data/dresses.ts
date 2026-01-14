export type DressCategory = "abaya" | "kaftan" | "jalabiya" | "evening";

export type Dress = {
  slug: string;
  name: string;
  nameAr: string;
  category: DressCategory;
  priceFromAED: number;
  image: string; // /public path
  gallery: string[];
  short: string;
  shortAr: string;
  details: { en: string[]; ar: string[] };
  colors: string[];
};

export const dresses: Dress[] = [
  {
    slug: "rose-embroidered-abaya",
    name: "Rose Embroidered Abaya",
    nameAr: "عباية تطريز ورد",
    category: "abaya",
    priceFromAED: 650,
    image: "/dresses/abaya-1.jpg",
    gallery: ["/dresses/abaya-1.jpg", "/dresses/abaya-2.jpg", "/dresses/abaya-3.jpg"],
    short: "Premium black abaya with delicate rose embroidery and flowing sleeves.",
    shortAr: "عباية سوداء فاخرة بتطريز ورد وأكمام انسيابية.",
    details: {
      en: ["Custom sizing available", "Lightweight fabric", "Elegant embroidery finishing"],
      ar: ["متوفر حسب المقاس", "قماش خفيف", "تشطيب تطريز أنيق"],
    },
    colors: ["Black", "Rose Gold", "Nude"],
  },
  {
    slug: "desert-pearl-kaftan",
    name: "Desert Pearl Kaftan",
    nameAr: "قفطان لؤلؤ الصحراء",
    category: "kaftan",
    priceFromAED: 780,
    image: "/dresses/kaftan-1.jpg",
    gallery: ["/dresses/kaftan-1.jpg", "/dresses/kaftan-2.jpg"],
    short: "Soft shimmer kaftan with pearl accents—perfect for gatherings.",
    shortAr: "قفطان بلمعة ناعمة وتفاصيل لؤلؤ—مثالي للمناسبات.",
    details: {
      en: ["Pearl accents", "Breathable lining", "Optional belt"],
      ar: ["تفاصيل لؤلؤ", "بطانة مريحة", "حزام اختياري"],
    },
    colors: ["Champagne", "Ivory", "Sand"],
  },
  {
    slug: "moonlight-jalabiya",
    name: "Moonlight Jalabiya",
    nameAr: "جلابية ضوء القمر",
    category: "jalabiya",
    priceFromAED: 520,
    image: "/dresses/jalabiya-1.jpg",
    gallery: ["/dresses/jalabiya-1.jpg", "/dresses/jalabiya-2.jpg"],
    short: "Comfort meets style with a modern jalabiya cut and soft fabric.",
    shortAr: "راحة وأناقة بقصّة جلابية عصرية وقماش ناعم.",
    details: {
      en: ["Soft-touch fabric", "Modern neckline", "Ideal for daily wear"],
      ar: ["قماش ناعم", "ياقة عصرية", "مناسب للاستخدام اليومي"],
    },
    colors: ["Navy", "Emerald", "Dusty Pink"],
  },
  {
    slug: "royal-evening-set",
    name: "Royal Evening Set",
    nameAr: "طقم سهرة ملكي",
    category: "evening",
    priceFromAED: 1200,
    image: "/dresses/evening-1.jpg",
    gallery: ["/dresses/evening-1.jpg", "/dresses/evening-2.jpg", "/dresses/evening-3.jpg"],
    short: "Statement evening look with refined drape and luxe finishing.",
    shortAr: "إطلالة سهرة مميزة بانسيابية وتشطيب فاخر.",
    details: {
      en: ["Occasion-ready", "Premium drape", "Custom embellishments available"],
      ar: ["مناسب للمناسبات", "انسيابية فاخرة", "إمكانية إضافة تفاصيل حسب الطلب"],
    },
    colors: ["Burgundy", "Black", "Gold"],
  },
];
