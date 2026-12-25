'use client';

import React, { useEffect, useRef } from "react";
import Link from "next/link";
import NavLink from "./NavLink";
import { useTranslations } from "next-intl";
import { useState } from "react";
import ThemeFavicon from "./ThemeFavicon";
import ThemeToggle from "./ThemeToggle";


const Navbar = () => {
    const n = useTranslations('AppLayout')
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const menuRef = useRef<HTMLDivElement>(null);
    const menuButtonRef = useRef<HTMLButtonElement>(null);

    const closeMenu = () => setIsMenuOpen(false);

    useEffect(() => {
        if (isMenuOpen) {
            menuRef.current?.querySelector<HTMLAnchorElement>('a')?.focus();
        }
    }, [isMenuOpen]);

    const handleMenuKeyDown = (event: React.KeyboardEvent<HTMLElement>) => {
        if (event.key === 'Escape') {
            closeMenu();
            menuButtonRef.current?.focus();
        }
    };

    return (
        <nav className="fixed inset-x-0 top-0 z-50 border-b-2 border-black/10 bg-off-white/95 shadow-sm backdrop-blur-sm dark:border-white/10 dark:bg-[#0b1219]/95">
            <div className="container mx-auto flex min-h-[76px] items-center justify-between px-4 py-3">
                <Link
                    href="/"
                    aria-label={n('home')}
                    onClick={closeMenu}
                    className="flex items-center gap-3 text-black transition-transform duration-200 hover:-translate-y-0.5 dark:text-slate-100"
                >
                    <ThemeFavicon width={36} height={36} className="h-9 w-9 rounded-md" />
                </Link>

                <div className="hidden items-center space-x-10 tracking-wider md:flex">
                    <NavLink href="/">{n('home')}</NavLink>
                    <NavLink href="/projects">{n('projects')}</NavLink>
                </div>

                <div className="flex items-center gap-4">
                    {/* Localization remains implemented in messages/i18n for future reference, but is intentionally not exposed in the public navigation. */}
                    <ThemeToggle />
                    <button
                        ref={menuButtonRef}
                        type="button"
                        aria-label={isMenuOpen ? n('closeMenu') : n('openMenu')}
                        aria-expanded={isMenuOpen}
                        onClick={() => setIsMenuOpen((open) => !open)}
                        aria-controls="mobile-navigation"
                        className="rounded-md border-2 border-ink p-2 text-ink transition-colors hover:bg-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 md:hidden dark:border-slate-300 dark:text-slate-100"
                    >
                        <span className="block h-0.5 w-5 bg-current" />
                        <span className="mt-1.5 block h-0.5 w-5 bg-current" />
                        <span className="mt-1.5 block h-0.5 w-5 bg-current" />
                    </button>
                </div>
            </div>

            {isMenuOpen && (
                <div id="mobile-navigation" ref={menuRef} onKeyDown={handleMenuKeyDown} className="border-t-2 border-black/10 bg-off-white px-4 py-3 md:hidden dark:border-white/10 dark:bg-[#0b1219]">
                    <div className="container mx-auto flex flex-col gap-1 tracking-wider" onClick={closeMenu}>
                        <NavLink href="/">{n('home')}</NavLink>
                        <NavLink href="/projects">{n('projects')}</NavLink>
                    </div>
                </div>
            )}
        </nav>
    )
}

export default Navbar;
