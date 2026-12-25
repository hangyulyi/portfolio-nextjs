import { IoIosClose } from "react-icons/io";
import { VscChromeMinimize } from "react-icons/vsc";
import { useTranslations } from "next-intl";
import Link from "next/link";
import { projects } from "../../projects/Project";

// skills icon
import { FaDatabase, FaHandPointer } from "react-icons/fa";
import {
    SiCplusplus,
    SiDotnet,
    SiEspressif,
    SiFigma,
    SiJavascript,
    SiNextdotjs,
    SiNodedotjs,
    SiPython,
    SiReact,
    SiTailwindcss,
    SiUnity,
} from "react-icons/si";
import { TbBrandAzure, TbBrandCSharp } from "react-icons/tb";

interface MySkillsPageProps {
    onClose: () => void;
    onMinimize: () => void;
}

export default function MySkillsPage({ onClose, onMinimize }: MySkillsPageProps) {
    const t = useTranslations('Monitor');
    const iconSize = 30;
    const skillGroups = [
        {
            name: t('skillGroups.languages'),
            skills: [['C#', TbBrandCSharp], ['C++', SiCplusplus], ['SQL', FaDatabase], ['Python', SiPython], ['JavaScript', SiJavascript]]
        },
        {
            name: t('skillGroups.web'),
            skills: [['.NET', SiDotnet], ['React', SiReact], ['Node.js', SiNodedotjs], ['Next.js', SiNextdotjs], ['TailwindCSS', SiTailwindcss]]
        },
        {
            name: t('skillGroups.cloud'),
            skills: [['Azure Functions', TbBrandAzure], ['Azure Logic Apps', TbBrandAzure], ['SQL Server', FaDatabase]]
        },
        {
            name: t('skillGroups.interactive'),
            skills: [['Unity', SiUnity], ['ESP32', SiEspressif], ['Ultraleap', FaHandPointer]]
        },
        {
            name: t('skillGroups.design'),
            skills: [['Figma', SiFigma]]
        }
    ] as const;
    const projectTechnologies = new Set(projects.flatMap((project) => project.technologies));

    return(
        <section aria-labelledby="skills-window-title" className="relative flex h-full min-h-0 w-full flex-col overflow-hidden rounded-lg bg-[#f2f0ef] dark:bg-slate-900">
            <div className="flex h-7 shrink-0 items-center gap-1 bg-gray-800 px-2">
                <button type="button" aria-label={t('closeSkills')} onClick={onClose} className="rounded-full bg-red-600 p-0.5 transition-transform hover:scale-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-1">
                    <IoIosClose color="#450a0a" size={12} />
                </button>
                <button type="button" aria-label={t('minimizeSkills')} onClick={onMinimize} className="rounded-full bg-amber-400 p-0.5 transition-transform hover:scale-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-1">
                    <VscChromeMinimize color="#a16207" size={12} />
                </button>
                </div>

            <div className="min-h-0 flex-1 overflow-y-auto p-4 sm:p-6">
                <h2 id="skills-window-title" className="pixel-heading text-2xl font-bold text-primary">{t('skillsTitle')}</h2>
                <div className="mt-5 space-y-6">
                    {skillGroups.map((group) => (
                        <section key={group.name}>
                            <h3 className="mb-3 text-sm font-bold uppercase tracking-wider text-slate-500">{group.name}</h3>
                            <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
                                {group.skills.map(([name, Icon]) => {
                                    const matchingProjectCount = projects.filter((project) => project.technologies.includes(name)).length;
                                    const skillClassName = "flex items-center gap-2 rounded-md border border-slate-200 p-2 text-sm font-semibold text-slate-700 transition-colors dark:border-slate-700 dark:text-slate-200";

                                    if (projectTechnologies.has(name)) {
                                        return (
                                            <Link
                                                key={name}
                                                href={{ pathname: "/projects", query: { technology: name } }}
                                                className={`${skillClassName} hover:border-accent hover:bg-accent/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent`}
                                                title={`View ${matchingProjectCount} project${matchingProjectCount === 1 ? "" : "s"} using ${name}`}
                                            >
                                                <Icon size={iconSize} className="shrink-0 text-primary" aria-hidden="true" />
                                                <span>{name}</span>
                                            </Link>
                                        );
                                    }

                                    return (
                                        <div key={name} className={skillClassName}>
                                            <Icon size={iconSize} className="shrink-0 text-primary" aria-hidden="true" />
                                            <span>{name}</span>
                                        </div>
                                    );
                                })}
                            </div>
                        </section>
                    ))}
                </div>
            </div>

        </section>
        
    )
}
