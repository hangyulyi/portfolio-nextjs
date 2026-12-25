"use client"

import React, { useEffect, useMemo, useState } from 'react';
import { useTranslations } from 'next-intl';

import ProjectsList from './ProjectsList';
import { Project, projects } from '../../projects/Project';

const ProjectsSearch: React.FC = () => {
    const [searchQuery, setSearchQuery] = useState('');
    const [selectedCategory, setSelectedCategory] = useState('All');
    const [selectedTechnology, setSelectedTechnology] = useState('All');
    const t = useTranslations('Projects');

    const handleSearchChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        setSearchQuery(event.target.value);
    }

    const technologies = useMemo(() => ['All', ...Array.from(new Set(projects.flatMap((project) => project.technologies))).sort()], []);
    const categories = useMemo(() => ['All', ...Array.from(new Set(projects.map((project) => project.category)))], []);

    useEffect(() => {
        const technologyFromUrl = new URLSearchParams(window.location.search).get('technology');
        if (technologyFromUrl && technologies.includes(technologyFromUrl)) {
            setSelectedTechnology(technologyFromUrl);
        }
    }, [technologies]);

    const filteredProjects = projects.filter((project) => {
        const query = searchQuery.toLowerCase().trim();
        const translatedName = t(`items.${project.slug}.name`).toLowerCase();
        const translatedDescription = t(`items.${project.slug}.description`).toLowerCase();
        const matchesQuery = !query || translatedName.includes(query) || translatedDescription.includes(query) || project.name.toLowerCase().includes(query) || project.description.toLowerCase().includes(query) || project.technologies.some((tech) => tech.toLowerCase().includes(query)) || project.year?.toString().includes(query);
        const matchesTechnology = selectedTechnology === 'All' || project.technologies.includes(selectedTechnology);
        const matchesCategory = selectedCategory === 'All' || project.category === selectedCategory;
        return matchesQuery && matchesTechnology && matchesCategory;
    });

    return (
        <div>
            <div className="mx-auto mb-8 max-w-4xl rounded-xl border border-ink/10 bg-[#f2f0ef] p-4 text-left shadow-sm dark:border-slate-700 dark:bg-slate-900">
                <label htmlFor="project-search" className="mb-2 block text-sm font-semibold text-slate-600">{t('searchLabel')}</label>
                <input id="project-search" type='search' value={searchQuery} onChange={handleSearchChange} placeholder={t('searchPlaceholder')} className='w-full rounded-md border border-slate-300 bg-off-white p-3 text-ink outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/20 dark:text-slate-100 dark:focus:border-accent' />
                <p className="mt-4 text-xs font-bold uppercase tracking-wider text-slate-500">{t('type')}</p>
                <div className="mt-2 flex flex-wrap gap-2" aria-label={t('filterByType')}>
                    {categories.map((category) => (
                            <button key={category} type="button" onClick={() => setSelectedCategory(category)} aria-pressed={selectedCategory === category} className={`project-filter rounded-full px-3 py-1.5 text-sm font-semibold transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent ${selectedCategory === category ? 'bg-primary text-white dark:bg-primary dark:text-ink' : 'bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-200'}`}>
                            {category === 'All' ? t('all') : t(`categoryLabels.${category}`)}
                        </button>
                    ))}
                </div>
                <p className="mt-4 text-xs font-bold uppercase tracking-wider text-slate-500">{t('technology')}</p>
                <div className="mt-2 flex max-h-24 flex-wrap gap-2 overflow-y-auto" aria-label={t('filterByTechnology')}>
                    {technologies.map((technology) => (
                            <button key={technology} type="button" onClick={() => setSelectedTechnology(technology)} aria-pressed={selectedTechnology === technology} className={`project-filter rounded-full px-3 py-1.5 text-sm font-semibold transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent ${selectedTechnology === technology ? 'bg-primary text-white dark:bg-primary dark:text-ink' : 'bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-200'}`}>
                            {technology === 'All' ? t('all') : technology}
                        </button>
                    ))}
                </div>
                <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
                    <p className="text-sm text-slate-500">{t('showing', { count: filteredProjects.length, total: projects.length })}</p>
                    {(searchQuery || selectedCategory !== 'All' || selectedTechnology !== 'All') && <button type="button" onClick={() => { setSearchQuery(''); setSelectedCategory('All'); setSelectedTechnology('All'); }} className="text-sm font-semibold text-primary underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent">{t('clearFilters')}</button>}
                </div>
            </div>
            {filteredProjects.length > 0 ? <ProjectsList projects={filteredProjects} /> : <div className="rounded-xl border-2 border-dashed border-ink/20 bg-[#f2f0ef] p-10 text-center text-slate-600 dark:bg-slate-900 dark:text-slate-300"><p>{t('noResults')}</p><button type="button" onClick={() => { setSearchQuery(''); setSelectedCategory('All'); setSelectedTechnology('All'); }} className="mt-4 font-semibold text-primary underline-offset-4 hover:underline">{t('clearFilters')}</button></div>}
        </div>
    )
}

export default ProjectsSearch;
