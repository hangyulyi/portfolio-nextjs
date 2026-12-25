import React from "react";
import { useTranslations } from "next-intl";

const Footer = () => {
    const t = useTranslations()

    return (
        <footer className="border-t border-black/10 bg-off-white px-8 py-6 text-gray-600 dark:border-slate-700 dark:bg-[#0b1219] dark:text-slate-300">
            <div className="container mx-auto">
                <p className="text-sm">{t('Footer.copyright', { year: new Date().getFullYear(), name: t('name') })}</p>
            </div>
        </footer>
    )
}

export default Footer;
