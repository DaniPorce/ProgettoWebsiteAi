import {defineRouting} from "next-intl/routing";

export const routing = defineRouting({
  // Lingue disponibili
  locales: ["it", "en", "es"],

  // Lingua predefinita
  defaultLocale: "it",

  // Mantiene sempre il prefisso della lingua nell'URL
  localePrefix: "always"
});