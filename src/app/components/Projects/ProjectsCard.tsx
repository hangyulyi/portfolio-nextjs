"use client"

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { useTranslations } from "next-intl";

import { Project } from "@/app/projects/Project";

import ButtonGithub from "../Buttons/ButtonGithub";
import ButtonLive from "../Buttons/ButtonLive";

interface ProjectsCardProps {
    project: Project;
}



const ProjectsCard: React.FC<ProjectsCardProps> = ({ project }) => {
    const t = useTranslations('Projects');
    const projectName = t(`items.${project.slug}.name`);
    const projectDescription = t(`items.${project.slug}.description`);

    return (
        <article className="project-card group flex h-full flex-col overflow-hidden rounded-xl border-2 border-ink/10 bg-[#f2f0ef] transition-colors dark:border-slate-700 dark:bg-slate-900">
            <div className="flex-shrink-0 bg-slate-100 p-4">
                {project.img ? (
                    <Image 
                        src={project.img} 
                        alt={`${projectName} preview`} 
                        width={400}
                        height={300}
                        className="h-52 w-full rounded-lg object-contain" 
                    />
                ) : (
                    <div className="flex h-52 items-center justify-center rounded-lg border-2 border-dashed border-slate-300 px-4 text-center text-sm font-semibold text-slate-500">
                        {t('previewComingSoon')}
                    </div>
                )}
            </div>

            <div className="flex flex-1 flex-col p-6 text-left">
                <div className="flex items-start justify-between gap-3">
                    <h2 className="pixel-heading text-2xl font-bold">{projectName}</h2>
                    {project.year && <span className="shrink-0 text-sm text-slate-500">{project.year}</span>}
                </div>
                <div className="mt-4 flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-primary">
                    <span>{t(`categoryLabels.${project.category}`)}</span>
                </div>
                <p className="mt-2 line-clamp-4 text-slate-600 dark:text-slate-300">{projectDescription}</p>
                <div className="mt-5 flex flex-wrap gap-2">

                    {/* display technologies as tags */}
                    {project.technologies.map((tech, index) => (
                        <span
                            key={index}
                            className="rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold text-primary dark:bg-accent/20 dark:text-accent"
                        >
                            {tech}
                        </span>
                    ))}
                </div>
                <div className="mt-auto flex items-center gap-5 pt-6">
                    {project.live && <ButtonLive link={project.live} label={t('liveDemo')} />}
                    {project.link && <ButtonGithub link={project.link} label={t('source')} />}
                    <Link href={`/projects/${project.slug}`} className="ml-auto font-semibold text-primary underline-offset-4 hover:text-accent hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent dark:hover:text-accent">{t('details')}</Link>
                </div>
            </div>
        </article>
    )
}

export default ProjectsCard
