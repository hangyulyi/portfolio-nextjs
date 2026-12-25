import Image from "next/image";
import Link from "next/link";
import { getTranslations } from "next-intl/server";
import { notFound } from "next/navigation";

import ButtonGithub from "../../components/Buttons/ButtonGithub";
import ButtonLive from "../../components/Buttons/ButtonLive";
import { projects } from "../Project";

interface ProjectDetailPageProps {
    params: { slug: string };
}

export function generateStaticParams() {
    return projects.map((project) => ({ slug: project.slug }));
}

export default async function ProjectDetailPage({ params }: ProjectDetailPageProps) {
    const project = projects.find((item) => item.slug === params.slug);
    if (!project) notFound();

    const t = await getTranslations('Projects');
    const name = t(`items.${project.slug}.name`);
    const description = t(`items.${project.slug}.description`);

    return (
        <div className="mx-auto max-w-5xl px-4 py-10 sm:py-16">
            <Link href="/projects" className="font-semibold text-primary underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent">← {t('backToProjects')}</Link>
            <header className="mt-8 border-b-2 border-ink/10 pb-8">
                <p className="text-sm font-semibold uppercase tracking-[0.2em] text-primary">{t(`categoryLabels.${project.category}`)}</p>
                <div className="mt-2 flex flex-wrap items-baseline justify-between gap-4">
                    <h1 className="pixel-heading text-5xl text-ink">{name}</h1>
                    {project.year && <span className="text-slate-500">{project.year}</span>}
                </div>
            </header>
            <div className="mt-8 grid gap-8 lg:grid-cols-[1.1fr_1fr] lg:items-start">
                <div className="rounded-xl bg-slate-100 p-5 dark:bg-slate-900">
                    {project.img ? <Image src={project.img} alt="" width={800} height={520} className="h-auto max-h-[420px] w-full rounded-lg object-contain" /> : <div className="flex h-80 items-center justify-center rounded-lg bg-surface-dark text-6xl text-white">XR</div>}
                </div>
                <div>
                    <h2 className="pixel-heading text-3xl text-ink">{t('overview')}</h2>
                    <p className="mt-4 text-lg leading-relaxed text-slate-600 dark:text-slate-300">{description}</p>
                    <h2 className="pixel-heading mt-8 text-3xl text-ink">{t('technologies')}</h2>
                    <div className="mt-4 flex flex-wrap gap-2">{project.technologies.map((technology) => <span key={technology} className="rounded-full bg-primary/10 px-3 py-1 text-sm font-semibold text-primary dark:bg-accent/20 dark:text-accent">{technology}</span>)}</div>
                    <div className="mt-8 flex flex-wrap items-center gap-5">
                        {project.live && <ButtonLive link={project.live} label={t('liveDemo')} />}
                        {project.link && <ButtonGithub link={project.link} label={t('source')} />}
                    </div>
                </div>
            </div>
        </div>
    );
}
