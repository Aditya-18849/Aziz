export const locales = ["en", "ar"] as const;
export type Locale = (typeof locales)[number];

export const defaultLocale: Locale = "en";
export const LOCALE_STORAGE_KEY = "tbh-locale";

export const localeDir: Record<Locale, "ltr" | "rtl"> = { en: "ltr", ar: "rtl" };

export const isLocale = (v: unknown): v is Locale =>
  typeof v === "string" && (locales as readonly string[]).includes(v);

/**
 * Runs in <head> before first paint so a returning Arabic visitor never
 * sees an LTR layout flash. Kept tiny and dependency-free on purpose.
 */
export const localeBootScript = `(function(){try{var l=localStorage.getItem('${LOCALE_STORAGE_KEY}');if(l==='ar'){var d=document.documentElement;d.lang='ar';d.dir='rtl';}}catch(e){}})();`;
