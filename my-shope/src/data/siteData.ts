export const WHATSAPP_URL =
  process.env.NEXT_PUBLIC_WHATSAPP_URL || "https://wa.me/message/DZFFTCIJVWOQK1";

export interface ProductSpec {
  label: string;
  value: string;
}

export interface ProductVariant {
  id: string;
  type: "SIZE" | "COLOR";
  label: string;
  colorHex?: string;
  price?: string;
  images?: string[];
}

export interface Product {
  id: string;
  name: string;
  category: "WATCHES" | "BAGS" | "JEWELRY" | "ACCESSORIES";
  price: string;
  retailPrice?: string;
  discountPercent?: number;
  href: string;
  image: string;
  images?: string[];
  brand: string;
  description?: string;
  variants?: ProductVariant[];
  specs?: ProductSpec[];
  isPreOwned?: boolean;
}

export const PRODUCTS: Product[] = [
  // WATCHES
  {
    id: "grande-classique-l45230976",
    name: "Longines La Grande Classique Diamond L45230976 29MM",
    category: "WATCHES",
    price: "EGP 160,000",
    href: "/products/grande-classique-l45230976",
    image: "https://assets-2-prod.whop.com/public/uploads/2026-09-30/550a34b9-9dba-4701-b56b-5eeaa1a907bf/image.webp",
    brand: "Longines",
  },
  {
    id: "grande-classique-l45230972",
    name: "Longines La Grande Classique Diamond L45230972 29MM",
    category: "WATCHES",
    price: "Price on Request",
    href: "/products/grande-classique-l45230972",
    image: "https://assets-2-prod.whop.com/public/uploads/2026-09-30/5f244236-1cfe-488a-810f-ec2871e2ab3e/image.webp",
    brand: "Longines",
  },
  {
    id: "dolcevita-l55124502",
    name: "Longines Dolcevita Quartz L55124502 37MM Black Dial",
    category: "WATCHES",
    price: "Price on Request",
    href: "/products/dolcevita-l55124502",
    image: "https://assets-2-prod.whop.com/public/uploads/2026-09-30/cd810d77-2af1-4fa4-beb8-652305b4c374/image.webp",
    brand: "Longines",
  },
  {
    id: "dolcevita-l57674736",
    name: "Longines Dolcevita Quartz L57674736 28.2x47MM Stainless Steel",
    category: "WATCHES",
    price: "Price on Request",
    href: "/products/dolcevita-l57674736",
    image: "https://assets-2-prod.whop.com/public/uploads/2026-09-30/c7e82ac1-0957-45f4-a25c-bc382329293e/image.webp",
    brand: "Longines",
  },
  {
    id: "dolcevita-l55124912",
    name: "Longines Dolcevita Quartz L55124912 23.3x37MM Red Dial",
    category: "WATCHES",
    price: "Price on Request",
    href: "/products/dolcevita-l55124912",
    image: "https://assets-2-prod.whop.com/public/uploads/2026-09-30/c23184af-eb7c-4d61-a6d9-2f970684c865/image.webp",
    brand: "Longines",
  },
  {
    id: "dolcevita-l57674733",
    name: "Longines Dolcevita Quartz L57674733 20.8x32MM Stainless Steel",
    category: "WATCHES",
    price: "Price on Request",
    href: "/products/dolcevita-l57674733",
    image: "https://assets-2-prod.whop.com/public/uploads/2026-09-30/60990198-a4ab-4d96-a98c-5a01979507ed/image.webp",
    brand: "Longines",
  },
  {
    id: "dolcevita-l57674730",
    name: "Longines Dolcevita Quartz L57674730 20.8x32MM Stainless Steel",
    category: "WATCHES",
    price: "Price on Request",
    href: "/products/dolcevita-l57674730",
    image: "https://assets-2-prod.whop.com/public/uploads/2026-09-30/f921ee95-2f7c-42a3-a950-8275a59d44cf/image.webp",
    brand: "Longines",
  },
  {
    id: "disco-onyx",
    name: "Furlan Marri Disco Onyx Diamonds Limited Production",
    category: "WATCHES",
    price: "Price on Request",
    href: "/products/disco-onyx",
    image: "https://assets-2-prod.whop.com/public/uploads/2026-09-30/b6647ed0-65dd-4c07-905a-4e5be33287f0/image.webp",
    brand: "Furlan Marri",
  },
  // BAGS
  {
    id: "ted-baker-crinkie",
    name: "Ted Baker Crinkie Crinkle Icon Pouch Bag Mid-Grey",
    category: "BAGS",
    price: "EGP 4,200",
    href: "/products/ted-baker-crinkie",
    image: "https://assets-2-prod.whop.com/public/uploads/2026-09-30/0c1873e1-20b5-4591-8434-630f5c14703e/image.webp",
    brand: "Ted Baker",
  },
  {
    id: "whitney-navy",
    name: "Michael Kors whitney medium quilted Leather Shoulder Bag - Color/Navy.",
    category: "BAGS",
    price: "EGP 17,800",
    href: "/products/whitney-navy",
    image: "https://assets-2-prod.whop.com/public/uploads/2026-09-30/c8704d5f-b4c2-4468-9e3c-85c5c27644bd/image.webp",
    brand: "Michael Kors",
  },
  {
    id: "jet-set-pink",
    name: "Michael Kors Jet Set Travel Medium Double Pocket Tote - Color/Pink.",
    category: "BAGS",
    price: "EGP 15,300",
    href: "/products/jet-set-pink",
    image: "https://assets-2-prod.whop.com/public/uploads/2026-09-30/2150def4-05ff-416f-8faf-5afcc975e485/image.webp",
    brand: "Michael Kors",
  },
  {
    id: "sullivan-tote",
    name: "Michael Kors Sullivan Large Signature Logo Top-Zip Tote Bag - Color: BRN/ACOR.",
    category: "BAGS",
    price: "EGP 20,000",
    href: "/products/sullivan-tote",
    image: "https://assets-2-prod.whop.com/public/uploads/2026-09-30/f11f3372-4895-44ed-9870-2637b51e5100/image.webp",
    brand: "Michael Kors",
  },
  {
    id: "charlotte-tote",
    name: "Michael Kors Charlotte Large Saffiano Leather Top-Zip Tote Bag - Color/BLACK.",
    category: "BAGS",
    price: "EGP 20,000",
    href: "/products/charlotte-tote",
    image: "https://assets-2-prod.whop.com/public/uploads/2026-09-30/d65cb390-7cd1-4120-8fd6-3e680db7d56c/image.webp",
    brand: "Michael Kors",
  },
  {
    id: "reed-satchel",
    name: "Michael Kors Reed Extra-Small Pebbled Leather Satchel bag - Color: black.",
    category: "BAGS",
    price: "EGP 12,450",
    href: "/products/reed-satchel",
    image: "https://assets-2-prod.whop.com/public/uploads/2026-09-30/2dce3445-1939-46b4-8316-25631ff4478f/image.webp",
    brand: "Michael Kors",
  },
];

export interface Brand {
  name: string;
  count: string;
  image: string;
  href: string;
}

export const BRANDS: Brand[] = [
  {
    name: "Longines",
    count: "7 pieces in now",
    image: "https://assets-2-prod.whop.com/public/uploads/2026-09-30/550a34b9-9dba-4701-b56b-5eeaa1a907bf/image.webp",
    href: "/products/grande-classique-l45230976",
  },
  {
    name: "Ted Baker",
    count: "1 piece in now",
    image: "https://assets-2-prod.whop.com/public/uploads/2026-09-30/0c1873e1-20b5-4591-8434-630f5c14703e/image.webp",
    href: "/products/ted-baker-crinkie",
  },
  {
    name: "Furlan Marri",
    count: "1 piece in now",
    image: "https://assets-2-prod.whop.com/public/uploads/2026-09-30/b6647ed0-65dd-4c07-905a-4e5be33287f0/image.webp",
    href: "/products/disco-onyx",
  },
  {
    name: "Michael Kors",
    count: "5 pieces in now",
    image: "https://assets-2-prod.whop.com/public/uploads/2026-09-30/c8704d5f-b4c2-4468-9e3c-85c5c27644bd/image.webp",
    href: "/products/whitney-navy",
  },
];

export const FAQS = [
  {
    question: "Are these original?",
    answer: "Yes. We only list original pieces. If a listing is pre-owned, the condition is written on the page.",
  },
  {
    question: "Can you get a piece that is not on the site?",
    answer: "That is half the shop. Message Instagram or WhatsApp with what you want sourced.",
  },
  {
    question: "Where do you ship from?",
    answer: "Worldwide. We source from across the globe and can arrange direct delivery of your requested piece, wherever it may be.",
  },
  {
    question: "What if it is not as described?",
    answer: "Each piece is sold as listed. Message us on Instagram before you buy if anything is unclear. We do not publish a blanket return window.",
  },
];
