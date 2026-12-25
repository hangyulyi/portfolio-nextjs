import Image from "next/image";
import Link from "next/link";
import { getTranslations } from "next-intl/server";

import Monitor from "./components/Home/Monitor";
import SocialBar from "./components/SocialBar";
import { projects } from "./projects/Project";

export default async function Home() {
    const t = await getTranslations('Home');
    const projectT = await getTranslations('Projects');
    const featuredProject = projects.find((project) => project.slug === 'ucxr-headset-application') ?? projects[0];

    return (
        <div className="mx-auto max-w-7xl px-4 py-10 sm:py-16">
            <section className="grid items-center gap-10 lg:grid-cols-[1fr_1.1fr]">
                <div>
                    <p className="mb-4 text-sm font-semibold uppercase tracking-[0.3em] text-primary">{t('eyebrow')}</p>
                    <h1 className="pixel-heading text-5xl text-ink sm:text-7xl">{t('title')}</h1>
                    <p className="mt-6 max-w-xl text-xl text-slate-700 dark:text-slate-300">{t('description')}</p>
                    <div className="mt-8 flex flex-wrap gap-4">
                        <Link href="/projects" className="homepage-cta homepage-primary-cta bg-primary px-6 py-3 font-semibold text-white shadow-bold_r_xs transition hover:bg-accent hover:shadow-zero focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent dark:bg-primary dark:text-ink">
                            {t('viewProjects')}
                        </Link>
                        <a href="/assets/HangyulYi-Resume(2027).pdf" target="_blank" rel="noreferrer" className="homepage-cta border-2 border-ink px-6 py-3 font-semibold transition hover:bg-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent dark:border-slate-200 dark:text-slate-100">
                            {t('viewResume')}
                        </a>
                    </div>
                    <div className="mt-8"><SocialBar /></div>
                </div>
                <div className="rounded-xl border-2 border-ink/20 bg-off-white/60 p-3 dark:bg-slate-900/50 sm:p-5">
                    <Monitor />
                </div>
            </section>

            <section className="mt-16 border-t-2 border-ink/10 pt-10">
                <div className="mb-5 flex items-end justify-between gap-4">
                    <div>
                        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-primary">{t('featured')}</p>
                        <h2 className="pixel-heading mt-2 text-3xl text-ink">{projectT(`items.${featuredProject.slug}.name`)}</h2>
                    </div>
                    <Link href="/projects" className="text-sm font-semibold text-primary underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent">{t('viewProjects')}</Link>
                </div>
                <Link href={`/projects/${featuredProject.slug}`} className="group grid gap-6 rounded-xl border-2 border-ink/10 bg-[#f2f0ef] p-5 shadow-sm transition-colors hover:border-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent dark:border-slate-700 dark:bg-slate-900 sm:grid-cols-[180px_1fr] sm:items-center">
                    {featuredProject.img ? <Image src={featuredProject.img} alt="" width={360} height={240} className="h-40 w-full rounded-lg bg-slate-100 object-contain" /> : <div className="flex h-40 items-center justify-center rounded-lg bg-surface-dark text-4xl text-white">XR</div>}
                    <div>
                        <p className="text-slate-600 dark:text-slate-300">{projectT(`items.${featuredProject.slug}.description`)}</p>
                        <div className="mt-4 flex flex-wrap gap-2">{featuredProject.technologies.map((technology) => <span key={technology} className="rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold text-primary dark:bg-accent/20 dark:text-accent">{technology}</span>)}</div>
                    </div>
                </Link>
            </section>

            <section className="mt-20 grid gap-6 border-t-2 border-ink/10 pt-10 sm:grid-cols-3">
                <div><h2 className="pixel-heading text-2xl">{t('webDevelopment')}</h2><p className="mt-2 text-slate-600 dark:text-slate-300">{t('webDevelopmentDescription')}</p></div>
                <div><h2 className="pixel-heading text-2xl">{t('problemSolving')}</h2><p className="mt-2 text-slate-600 dark:text-slate-300">{t('problemSolvingDescription')}</p></div>
                <div><h2 className="pixel-heading text-2xl">{t('selectedWork')}</h2><p className="mt-2 text-slate-600 dark:text-slate-300">{t('selectedWorkDescription')}</p></div>
            </section>
        </div>
    )
}
