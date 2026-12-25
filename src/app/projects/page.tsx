import { useTranslations } from "next-intl";
import ProjectsSearch from "../components/Projects/ProjectsSearch";

export default function ProjectsPage() {
    const t = useTranslations("Projects")

    return (
        <div className="mx-auto max-w-7xl px-4 py-10 sm:py-16">
            <header className="mx-auto mb-10 max-w-3xl text-center">
            <h1 className="pixel-heading text-5xl font-bold sm:text-6xl">
                {t('title')}
            </h1>
            <p className="mt-5 text-lg text-slate-600">{t('intro')}</p>
            </header>
            <ProjectsSearch />
        </div>
    )
}
