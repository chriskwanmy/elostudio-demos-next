import data from "@/data/restaurants.json";

export interface MenuItem {
  name: string;
  description?: string | null;
  price?: string | null;
}

export interface MenuCategory {
  category: string;
  items: MenuItem[];
}

export interface Review {
  text: string;
  author: string;
}

export interface Hours {
  Monday?: string;
  Tuesday?: string;
  Wednesday?: string;
  Thursday?: string;
  Friday?: string;
  Saturday?: string;
  Sunday?: string;
  [key: string]: string | undefined;
}

export interface Restaurant {
  slug: string;
  name: string;
  cuisine?: string | null;
  price_range?: string | null;
  address?: string | null;
  phone?: string | null;
  email?: string | null;
  website?: string | null;
  instagram?: string | null;
  facebook?: string | null;
  tagline?: string | null;
  about?: string | null;
  hero_image_keywords?: string | null;
  hours?: Hours | null;
  menu?: MenuCategory[] | null;
  highlights?: string[] | null;
  reviews?: Review[] | null;
  established?: number | null;
}

const restaurants = data as Restaurant[];

export function getAllRestaurants(): Restaurant[] {
  return restaurants;
}

export function getRestaurant(slug: string): Restaurant | undefined {
  return restaurants.find((r) => r.slug === slug);
}

export function getAllSlugs(): string[] {
  return restaurants.map((r) => r.slug);
}

export const TEMPLATES = [1, 2, 3, 4, 5] as const;
export type TemplateNum = (typeof TEMPLATES)[number];

export const TEMPLATE_NAMES: Record<TemplateNum, string> = {
  1: "Practical",
  2: "Warm Casual",
  3: "Modern Minimal",
  4: "Bold Character",
  5: "High-End",
};

/** Mask last 4 digits of phone for display */
export function maskPhone(phone: string): string {
  return phone
    .replace(/(tel:[+\d\s().-]*?)(\d{4})(?=["'\s>]|$)/g, "$1XXXX")
    .replace(/(\d{3}[-.\s]\d{3}[-.\s])(\d{4})(?![a-zA-Z0-9-])/g, "$1XXXX");
}

/** Mask email: first 2 chars + XXX */
export function maskEmail(email: string): string {
  return email.replace(
    /\b([a-zA-Z0-9]{2})[a-zA-Z0-9._%+-]+(@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,})\b/g,
    "$1XXX$2"
  );
}

/** Phone as tel: href (also masked) */
export function phoneHref(phone: string): string {
  const digits = phone.replace(/\D/g, "");
  const masked = digits.slice(0, -4) + "XXXX";
  return `tel:+${masked}`;
}
