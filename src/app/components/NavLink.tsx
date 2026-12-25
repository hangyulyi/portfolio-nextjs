import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

interface NavLinkProps {
    href: string;
    children: React.ReactNode;
}

const NavLink: React.FC<NavLinkProps> = ({ href, children }) => (
    <NavLinkContent href={href}>{children}</NavLinkContent>
)

const NavLinkContent: React.FC<NavLinkProps> = ({ href, children }) => {
    const pathname = usePathname();
    const isActive = href === '/' ? pathname === '/' : pathname?.startsWith(href) ?? false;

    return (
        <Link
            href={href}
            aria-current={isActive ? 'page' : undefined}
            className={`group relative py-2 text-lg font-semibold text-black transition-colors duration-300 hover:text-primary dark:hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 dark:text-slate-100 ${
                isActive ? 'text-primary' : ''
            }`}
        >
            {children}
            <span
                aria-hidden="true"
                className={`absolute inset-x-0 bottom-0 h-0.5 origin-left bg-primary transition-transform duration-300 dark:bg-primary ${
                    isActive ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
                }`}
            />
        </Link>
    );
};

export default NavLink;
