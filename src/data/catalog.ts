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
    slug: "sakib-xtrong-square-bar",
    nameEn: "Sakib Xtrong & Square Bar",
    nameBn: "সাকিব এক্সট্রং ও স্কয়ার বার",
    grade: "Xtrong / Square Bar",
    category: "REBAR",
    summaryEn:
      "Precision-rolled structural bars and Square Bars tailored for industrial fabrication, gates, and reinforced frameworks.",
    summaryBn:
      "ইন্ডাস্ট্রিয়াল ফ্যাব্রিকেশন, গেট ও কাঠামোগত কাজের জন্য নিখুঁতভাবে তৈরি স্ট্রাকচারাল বার ও স্কয়ার বার।",
    imageUrl: "/images/product-rebar.jpg",
    specs: [
      { label: "Profile", value: "Square / Deformed" },
      { label: "Finish", value: "Hot-Rolled Precision" },
      { label: "Application", value: "Fabrication / Framing" },
      { label: "Length", value: "12m Standard" },
    ],
  },
  {
    id: "prod-5",
    slug: "sakib-bbs-cut-and-bend",
    nameEn: "BBS and Cut & Bend",
    nameBn: "বিবিএস এবং কাট অ্যান্ড বেন্ড",
    grade: "FastBuild Service",
    category: "FASTBUILD",
    summaryEn:
      "Factory-precision Bar Bending Schedule (BBS) and automated Cut & Bend steel reducing site wastage by up to 8%.",
    summaryBn:
      "ফ্যাক্টরিতে তৈরি কাট অ্যান্ড বেন্ড সেবা যা সাইটে অপচয় সর্বোচ্চ ৮% পর্যন্ত কমিয়ে আনে।",
    imageUrl: "/images/product-wires.jpg",
    specs: [
      { label: "Wastage Saving", value: "Up to 8%" },
      { label: "Time Saving", value: "Up to 35%" },
      { label: "Accuracy", value: "Automated CNC" },
      { label: "Delivery", value: "Ready-to-Install" },
    ],
  },
  {
    id: "prod-6",
    slug: "sakib-stirrups-couplers",
    nameEn: "Stirrups & Couplers",
    nameBn: "স্টিরাপ ও কাপলার",
    grade: "SecuRing / Couplers",
    category: "FASTBUILD",
    summaryEn:
      "Engineered ready-to-install SecuRing stirrups and mechanical couplers accelerating construction timelines by up to 35%.",
    summaryBn:
      "নির্মাণ সময় সর্বোচ্চ ৩৫% কমানোর জন্য প্রস্তুত সিকিউরিং স্টিরাপ ও মেকানিক্যাল কাপলার।",
    imageUrl: "/images/product-wires.jpg",
    specs: [
      { label: "Type", value: "SecuRing & Mechanical" },
      { label: "Lap Length", value: "Zero Congestion" },
      { label: "Speed Gain", value: "Up to 35%" },
      { label: "Standard", value: "ISO / ASTM Compliant" },
    ],
  },
  {
    id: "prod-7",
    slug: "sakib-wwr",
    nameEn: "Welded Wire Reinforcement",
    nameBn: "ওয়েল্ডেড ওয়্যার রিইনফোর্সমেন্ট",
    grade: "WWR Mesh",
    category: "FASTBUILD",
    summaryEn:
      "High-tensile welded wire mesh panels for industrial floors, roads, culverts, and precast concrete structures.",
    summaryBn:
      "ইন্ডাস্ট্রিয়াল ফ্লোর, রাস্তা, কালভার্ট ও প্রিকাস্ট কংক্রিট কাঠামোর জন্য উচ্চ-শক্তির ওয়্যার মেশ।",
    imageUrl: "/images/product-wires.jpg",
    specs: [
      { label: "Format", value: "Custom Mesh Panels" },
      { label: "Application", value: "Roads / Floors / Slabs" },
      { label: "Tensile Strength", value: "High-Tensile Cold Drawn" },
      { label: "Quality Control", value: "Automated Welding" },
    ],
  },
  {
    id: "prod-8",
    slug: "sakib-wire-rod-slag",
    nameEn: "Sakib Wire Rod & Slag",
    nameBn: "সাকিব ওয়্যার রড ও স্ল্যাগ",
    grade: "Wire Rod / Slag",
    category: "WIRE",
    summaryEn:
      "Industrial-grade wire rods and eco-friendly granulated slag supporting sustainable cement and road manufacturing.",
    summaryBn:
      "টেকসই সিমেন্ট ও সড়ক নির্মাণের জন্য ইন্ডাস্ট্রিয়াল ওয়্যার রড ও পরিবেশবান্ধব স্ল্যাগ।",
    imageUrl: "/images/product-wires.jpg",
    specs: [
      { label: "Wire Rod Sizes", value: "5.5mm – 12mm" },
      { label: "Slag Type", value: "Eco-Friendly Granulated" },
      { label: "Application", value: "Drawing / Cement / Roads" },
      { label: "Capacity", value: "77,000 MT / Year" },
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
