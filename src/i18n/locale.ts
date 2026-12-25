'use server';

import { cookies } from "next/headers";
import { Locale, defaultLocale } from "@/config";

const COOKIE_NAME = 'NEXT_LOCALE';

export async function getUserLocale() {
  // The language switcher is intentionally hidden, so the public site always
  // loads in English even if an older NEXT_LOCALE cookie contains "kr".
  return defaultLocale;
}

export async function setUserLocale(locale: Locale) {
  cookies().set(COOKIE_NAME, locale);
}
