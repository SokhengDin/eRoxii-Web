// Quotation requests for the parking system: one set of rules for the form and the server.
// Cambodia only: a Cambodian phone number and a site in one of the 25 provinces.

export type Text = { km: string; en: string };

export const PROVINCES: { code: string; name: Text }[] = [
  { code: "PNP", name: { km: "ភ្នំពេញ",          en: "Phnom Penh" } },
  { code: "BMC", name: { km: "បន្ទាយមានជ័យ",     en: "Banteay Meanchey" } },
  { code: "BTB", name: { km: "បាត់ដំបង",          en: "Battambang" } },
  { code: "KCM", name: { km: "កំពង់ចាម",          en: "Kampong Cham" } },
  { code: "KCN", name: { km: "កំពង់ឆ្នាំង",        en: "Kampong Chhnang" } },
  { code: "KSP", name: { km: "កំពង់ស្ពឺ",          en: "Kampong Speu" } },
  { code: "KTM", name: { km: "កំពង់ធំ",           en: "Kampong Thom" } },
  { code: "KPT", name: { km: "កំពត",             en: "Kampot" } },
  { code: "KDL", name: { km: "កណ្ដាល",           en: "Kandal" } },
  { code: "KEP", name: { km: "កែប",              en: "Kep" } },
  { code: "KKG", name: { km: "កោះកុង",           en: "Koh Kong" } },
  { code: "KRT", name: { km: "ក្រចេះ",            en: "Kratie" } },
  { code: "MDK", name: { km: "មណ្ឌលគិរី",         en: "Mondulkiri" } },
  { code: "OMC", name: { km: "ឧត្ដរមានជ័យ",       en: "Oddar Meanchey" } },
  { code: "PLN", name: { km: "ប៉ៃលិន",            en: "Pailin" } },
  { code: "PSH", name: { km: "ព្រះសីហនុ",          en: "Preah Sihanouk" } },
  { code: "PVH", name: { km: "ព្រះវិហារ",          en: "Preah Vihear" } },
  { code: "PVG", name: { km: "ព្រៃវែង",           en: "Prey Veng" } },
  { code: "PST", name: { km: "ពោធិ៍សាត់",         en: "Pursat" } },
  { code: "RTK", name: { km: "រតនគិរី",           en: "Ratanakiri" } },
  { code: "SRP", name: { km: "សៀមរាប",          en: "Siem Reap" } },
  { code: "STG", name: { km: "ស្ទឹងត្រែង",         en: "Stung Treng" } },
  { code: "SVR", name: { km: "ស្វាយរៀង",         en: "Svay Rieng" } },
  { code: "TKO", name: { km: "តាកែវ",            en: "Takeo" } },
  { code: "TKM", name: { km: "ត្បូងឃ្មុំ",          en: "Tbong Khmum" } },
];

export const LANES: { code: string; name: Text }[] = [
  { code: "1+1", name: { km: "ច្រកចូល ១ និងច្រកចេញ ១", en: "1 entry and 1 exit" } },
  { code: "2-4", name: { km: "២ ដល់ ៤ ច្រក",          en: "2 to 4 lanes" } },
  { code: "5-8", name: { km: "៥ ដល់ ៨ ច្រក",          en: "5 to 8 lanes" } },
  { code: "9+",  name: { km: "ច្រើនជាង ៨ ច្រក",        en: "More than 8 lanes" } },
  { code: "?",   name: { km: "មិនទាន់ដឹង",            en: "Not sure yet" } },
];

export const SITE_TYPES: { code: string; name: Text }[] = [
  { code: "condo",    name: { km: "ខុនដូ ឬអគារស្នាក់នៅ",  en: "Condo or apartments" } },
  { code: "mall",     name: { km: "ផ្សារទំនើប",           en: "Shopping mall" } },
  { code: "office",   name: { km: "អគារការិយាល័យ",       en: "Office building" } },
  { code: "hospital", name: { km: "មន្ទីរពេទ្យ ឬសាលារៀន",  en: "Hospital or school" } },
  { code: "public",   name: { km: "ចំណតសាធារណៈ",        en: "Public car park" } },
  { code: "site",     name: { km: "ការដ្ឋាន ឬរោងចក្រ",     en: "Site or factory" } },
  { code: "other",    name: { km: "ផ្សេងៗ",              en: "Other" } },
];

export type QuoteInput = {
  name:      string;
  phone:     string;
  email:     string;
  place:     string;
  province:  string;
  siteType?: string;
  lanes?:    string;
  message?:  string;
  website?:  string;   // honeypot: people never see or fill it
  lang?:     "km" | "en";
  product?:  string;   // which page sent it: a code from PRODUCTS
};

// The products a quote can be for.
export const PRODUCTS: Record<string, string> = { parking: "Parking ALPR", truck: "Truck monitoring", solar: "Solar monitoring" };

export type QuoteField = "name" | "phone" | "email" | "place" | "province" | "siteType" | "lanes" | "message";

export const LIMITS = { name: 80, email: 120, place: 120, message: 1000 };

// normalizeKhPhone returns a Cambodian number as +855XXXXXXXX(X), or null.
// Accepts 012 345 678, 12 345 678, +855 12 345 678, 85512345678 and similar.
export function normalizeKhPhone(raw: string): string | null {
  const digits = raw.replace(/[\s\-().]/g, "");
  if (!/^\+?\d+$/.test(digits)) return null;
  let national = digits.replace(/^\+/, "");
  if (national.startsWith("855")) national = national.slice(3);
  else if (national.startsWith("0")) national = national.slice(1);
  // Otherwise typed after the +855 shown in the form, without the leading 0 (12 345 678).
  // Cambodian subscriber numbers are 8 or 9 digits and never start with 0.
  if (!/^[1-9]\d{7,8}$/.test(national)) return null;
  return `+855${national}`;
}

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

// validateQuote returns the errors per field (empty when the request is valid).
export function validateQuote(q: QuoteInput): Partial<Record<QuoteField, "required" | "invalid" | "too_long">> {
  const e: Partial<Record<QuoteField, "required" | "invalid" | "too_long">> = {};
  const name  = (q.name  || "").trim();
  const email = (q.email || "").trim();
  const place = (q.place || "").trim();

  if (!name) e.name = "required";
  else if (name.length > LIMITS.name) e.name = "too_long";

  if (!(q.phone || "").trim()) e.phone = "required";
  else if (!normalizeKhPhone(q.phone)) e.phone = "invalid";

  if (!email) e.email = "required";
  else if (email.length > LIMITS.email || !EMAIL.test(email)) e.email = "invalid";

  if (!place) e.place = "required";
  else if (place.length > LIMITS.place) e.place = "too_long";

  if (!q.province) e.province = "required";
  else if (!PROVINCES.some((p) => p.code === q.province)) e.province = "invalid";

  if (q.siteType && !SITE_TYPES.some((s) => s.code === q.siteType)) e.siteType = "invalid";
  if (q.lanes && !LANES.some((l) => l.code === q.lanes)) e.lanes = "invalid";
  if ((q.message || "").length > LIMITS.message) e.message = "too_long";
  return e;
}
