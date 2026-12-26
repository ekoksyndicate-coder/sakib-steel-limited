export interface SteelProduct {
  id: string;
  slug: string;
  nameEn: string;
  nameBn: string;
  grade: string;
  category: "REBAR" | "FASTBUILD" | "WIRE";
  summaryEn: string;
  summaryBn: string;
  imageUrl: string;
  specs: { label: string; value: string }[];
}

export interface NewsItem {
  id: string;
  slug: string;
  dateEn: string;
  dateBn: string;
  category: string;
  titleEn: string;
  titleBn: string;
  excerptEn: string;
  excerptBn: string;
  imageUrl: string;
}

export const STEEL_PRODUCTS: SteelProduct[] = [
  {
    id: "prod-1",
    slug: "sakib-xtreme-b500dwr",
    nameEn: "Sakib Xtreme",
    nameBn: "সাকিব এক্সট্রিম",
    grade: "B500DWR / B500CWR",
    category: "REBAR",
    summaryEn:
      "High-ductility, weldable seismic-grade TMT rebar engineered for bridges, high-rises, and critical national infrastructure.",
    summaryBn:
      "সেতু, হাই-রাইজ ভবন ও গুরুত্বপূর্ণ জাতীয় অবকাঠামোর জন্য উচ্চ-নমনীয় ও ভূমিকম্প-সহনশীল টিএমটি রড।",
    imageUrl: "/images/product-rebar.jpg",
    specs: [
      { label: "Yield Strength", value: "Min 500 MPa" },
      { label: "Tensile / Yield Ratio", value: "≥ 1.15" },
      { label: "Elongation", value: "Min 14%" },
      { label: "Diameters", value: "8mm – 40mm" },
    ],
  },
  {
    id: "prod-2",
    slug: "sakib-maxima-b600dr",
    nameEn: "Sakib Maxima",
    nameBn: "সাকিব ম্যাক্সিমা",
    grade: "B600D-R / 500D",
    category: "REBAR",
    summaryEn:
      "Ultra-high strength reinforcing bar reducing steel consumption while maximizing load-bearing safety margins.",
    summaryBn:
      "অতি উচ্চ-শক্তির রড যা ইস্পাতের ব্যবহার কমিয়ে কাঠামোর সর্বোচ্চ নিরাপত্তা নিশ্চিত করে।",
    imageUrl: "/images/product-rebar.jpg",
    specs: [
      { label: "Yield Strength", value: "Min 600 MPa" },
      { label: "Bond Geometry", value: "Precision Ribbed" },
      { label: "Weldability", value: "Excellent" },
      { label: "Standard", value: "BDS ISO 6935-2" },
    ],
  },
  {
    id: "prod-3",
    slug: "sakib-centura",
    nameEn: "Sakib Centura",
    nameBn: "সাকিব সেঞ্চুরা",
    grade: "Centura Corrosion-Resistant",
    category: "REBAR",
    summaryEn:
      "Advanced corrosion-resistant steel formulated for coastal regions, marine structures, and high-salinity soil conditions.",
    summaryBn:
      "উপকূলীয় অঞ্চল, সামুদ্রিক স্থাপনা এবং লবণাক্ত মাটির জন্য বিশেষ ক্ষয়-প্রতিরোধী ইস্পাত।",
    imageUrl: "/images/product-rebar.jpg",
    specs: [
      { label: "Corrosion Resistance", value: "3x Standard" },
      { label: "Application", value: "Coastal / Marine" },
      { label: "Ductility", value: "High Seismic Grade" },
      { label: "Length", value: "12m Standard" },
    ],
  },
  {
    id: "prod-4",
    slug: "sakib-xtrong-fastbuild",
    nameEn: "Sakib Xtrong & FastBuild",
    nameBn: "সাকিব এক্সট্রং ও ফাস্টবিল্ড",
    grade: "Cut & Bend / Couplers / WWR",
    category: "FASTBUILD",
    summaryEn:
      "Factory-precision BBS Cut & Bend, SecuRing stirrups, mechanical couplers, and welded wire reinforcement.",
    summaryBn:
      "ফ্যাক্টরিতে তৈরি কাট অ্যান্ড বেন্ড, সিকিউরিং স্টিরাপ, কাপলার এবং ওয়েল্ডেড ওয়্যার রিইনফোর্সমেন্ট।",
    imageUrl: "/images/product-wires.jpg",
    specs: [
      { label: "Wastage Saving", value: "Up to 8%" },
      { label: "Time Saving", value: "Up to 35%" },
      { label: "Services", value: "BBS, Stirrups, Couplers" },
      { label: "Quality Control", value: "Automated CNC" },
    ],
  },
];

export const NEWS_ITEMS: NewsItem[] = [
  {
    id: "news-1",
    slug: "esg-sustainability-rating-2026",
    dateEn: "August 22, 2026",
    dateBn: "২২ আগস্ট, ২০২৬",
    category: "Sustainability",
    titleEn: "Sakib Steel Achieves Prestigious ESG Sustainability Rating",
    titleBn: "সাকিব স্টিল অর্জন করেছে মর্যাদাপূর্ণ ইএসজি সাসটেইনেবিলিটি রেটিং",
    excerptEn:
      "Recognized for solar-integrated green manufacturing, closed-loop water recycling, and zero-waste slag utilization across our Chattogram campus.",
    excerptBn:
      "সৌরশক্তি-চালিত সবুজ উৎপাদন, পানি পুনর্ব্যবহার এবং স্ল্যাগ ব্যবস্থাপনার জন্য এই স্বীকৃতি অর্জন করেছে।",
    imageUrl: "/images/news-esg-plant.jpg",
  },
  {
    id: "news-2",
    slug: "sdg-brand-champion-2026",
    dateEn: "August 3, 2026",
    dateBn: "৩ আগস্ট, ২০২৬",
    category: "Awards",
    titleEn: "Sakib Steel Receives National SDG Brand Champion Award",
    titleBn: "জাতীয় এসডিজি ব্র্যান্ড চ্যাম্পিয়ন অ্যাওয়ার্ড পেল সাকিব স্টিল",
    excerptEn:
      "Awarded for advancing resilient national infrastructure and sustainable industrialization in line with Bangladesh's development vision.",
    excerptBn:
      "টেকসই শিল্পায়ন ও জাতীয় অবকাঠামো উন্নয়নে বিশেষ অবদানের জন্য এই পুরস্কার প্রদান করা হয়েছে।",
    imageUrl: "/images/hero-bridge-infra.jpg",
  },
  {
    id: "news-3",
    slug: "rolling-mill-expansion-2026",
    dateEn: "January 5, 2026",
    dateBn: "৫ জানুয়ারি, ২০২৬",
    category: "Operations",
    titleEn: "Next-Generation Automated Rolling Mill Line Commissioned",
    titleBn: "নতুন প্রজন্মের স্বয়ংক্রিয় রোলিং মিল লাইন চালু হয়েছে",
    excerptEn:
      "Our upgraded Mirsharai rolling facility increases annual billet-to-rebar efficiency while reducing carbon intensity per metric ton.",
    excerptBn:
      "মীরসরাইয়ে আমাদের আধুনিক রোলিং মিল কার্বন নিঃসরণ কমিয়ে উৎপাদন দক্ষতা বহুগুণ বৃদ্ধি করেছে।",
    imageUrl: "/images/hero-steel-plant.jpg",
  },
];

export const USEFUL_LINKS = [
  { labelEn: "Board of Directors", labelBn: "পরিচালনা পর্ষদ", href: "#company" },
  { labelEn: "Corporate Social Responsibility", labelBn: "সামাজিক দায়বদ্ধতা", href: "#news" },
  { labelEn: "Supplier & Vendor Relations", labelBn: "সরবরাহকারী সম্পর্ক", href: "#investors" },
  { labelEn: "Achievements / Awards", labelBn: "অর্জন ও পুরস্কার", href: "#news" },
];

export const SHORTCUT_LINKS = [
  { labelEn: "Landmark Projects", labelBn: "উল্লেখযোগ্য প্রকল্প", href: "#hero" },
  { labelEn: "News & Features", labelBn: "সংবাদ ও ফিচার", href: "#news" },
  { labelEn: "Sakib Wires", labelBn: "সাকিব ওয়্যারস", href: "#wires" },
  { labelEn: "Order Online", labelBn: "অনলাইনে অর্ডার", href: "#order" },
  { labelEn: "Contact Us", labelBn: "যোগাযোগ করুন", href: "#contact" },
];
