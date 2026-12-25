import Image from "next/image";
import { useTranslations } from "next-intl";

import { IoIosClose } from "react-icons/io";
import { VscChromeMinimize } from "react-icons/vsc";
import ThemeFavicon from "../ThemeFavicon";

interface AboutMePageProps {
    onClose: () => void;
    onMinimize: () => void;
}

export default function AboutMePage({ onClose, onMinimize }: AboutMePageProps) {
    const t = useTranslations('Monitor');
    const paragraphs = t.raw('aboutParagraphs') as string[];
    return (
        <section aria-labelledby="about-window-title" className="relative flex h-full min-h-0 w-full flex-col overflow-hidden rounded-lg bg-[#f2f0ef] dark:bg-slate-900">
            {/* top styling */}
            <div className="flex h-7 shrink-0 items-center gap-1 bg-gray-800 px-2">
                <button type="button" aria-label={t('closeAbout')} onClick={onClose} className="rounded-full bg-red-600 p-0.5 transition-transform hover:scale-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-1">
                    <IoIosClose color="#450a0a" size={12} />
                </button>
                <button type="button" aria-label={t('minimizeAbout')} onClick={onMinimize} className="rounded-full bg-amber-400 p-0.5 transition-transform hover:scale-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-1">
                    <VscChromeMinimize color="#a16207" size={12} />
                </button>
                </div>



            <div className="flex min-h-0 flex-1 items-start gap-4 overflow-y-auto p-4 sm:gap-6 sm:p-6">

                <div className="hidden shrink-0 sm:block">
                    <ThemeFavicon className="h-20 w-20" width={80} height={80} />
                </div>

                <div className="flex-1">
                    <h2 id="about-window-title" className="pixel-heading text-2xl font-bold text-primary">{t('aboutTitle')}</h2>
                    <h3 className="font-bold">{t('aboutRole')}</h3>

                    <div className="space-y-4 pt-5 text-sm leading-relaxed text-slate-700 dark:text-slate-300 sm:text-base">
                        {paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
                    </div>
                </div>
            </div>
        </section>
    )
}
