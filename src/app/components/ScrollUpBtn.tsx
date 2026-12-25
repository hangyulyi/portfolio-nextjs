'use client'

import React, { useEffect, useState } from "react";
import { FaCaretSquareUp } from "react-icons/fa";  
import { useTranslations } from "next-intl";

const ScrollUpBtn: React.FC = () => {
    const [isVisible, setIsVisible] = useState(false);
    const t = useTranslations('AppLayout');

    useEffect(() => {
        const handleScroll = () => setIsVisible(window.scrollY > 400);
        handleScroll();
        window.addEventListener('scroll', handleScroll, { passive: true });
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const handleScrollToTop =() => {
        window.scrollTo({ top: 0, behavior: 'smooth' })
    }

    if (!isVisible) return null;

    return (
        <button
            type="button"
            onClick={handleScrollToTop}
            className="fixed bottom-4 right-4 z-40 flex h-12 w-12 items-center justify-center rounded-md border-2 border-ink bg-off-white shadow-md transition-transform duration-300 hover:scale-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent dark:border-slate-300 dark:bg-[#263744] dark:text-slate-100"
            aria-label={t('scrollToTop')}
        >
            <FaCaretSquareUp className="h-8 w-8 text-primary" />
        </button>
    )
}

export default ScrollUpBtn;
