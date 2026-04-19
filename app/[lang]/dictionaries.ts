import "server-only";
import fr from "@/dictionaries/fr.json";
import en from "@/dictionaries/en.json";

const dictionaries = { fr, en };

export type Locale = keyof typeof dictionaries;
export type Dictionary = typeof fr;

export const locales: Locale[] = ["fr", "en"];
export const defaultLocale: Locale = "fr";

export const hasLocale = (l: string): l is Locale => l in dictionaries;

export const getDictionary = (locale: Locale): Dictionary =>
  dictionaries[locale];
