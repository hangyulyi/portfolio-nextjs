import { NextIntlClientProvider } from "next-intl";
import { getLocale, getMessages, getTranslations } from "next-intl/server";
import Script from "next/script";
import { getMetadata } from "./metadata";

import Navbar from "./components/Navbar";
import ScrollUpBtn from "./components/ScrollUpBtn";
import Footer from "./components/Footer";

import "./globals.css";

export default async function RootLayout({
  children
}: {
  children: React.ReactNode;
}) {
  const locale = await getLocale();
  const messages = await getMessages();
  const t = await getTranslations('AppLayout');

  return (
    <html lang={locale} suppressHydrationWarning>
      <body className="flex min-h-screen flex-col bg-off-white font-sans text-base text-ink dark:bg-[#0b1219] dark:text-slate-100">
        <Script id="theme-init" strategy="beforeInteractive">{`(() => { try { const systemDark = window.matchMedia('(prefers-color-scheme: dark)').matches; const saved = localStorage.getItem('portfolio-theme'); const siteDark = saved ? saved === 'dark' : systemDark; document.documentElement.classList.toggle('dark', siteDark); } catch (_) {} })();`}</Script>
        <NextIntlClientProvider messages={ messages }>
          <Navbar />
          <a href="#main-content" className="sr-only z-[100] focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:rounded-md focus:bg-surface-dark focus:px-4 focus:py-3 focus:text-white dark:focus:bg-accent dark:focus:text-ink">
            {t('skipToContent')}
          </a>
          <main id="main-content" className="flex-grow bg-off-white pt-[76px] dark:bg-[#0b1219]">
            {children}
          </main>
          <Footer />
          <ScrollUpBtn />
        </NextIntlClientProvider>
      </body>
    </html>
  )
}

export { getMetadata as metadata }
