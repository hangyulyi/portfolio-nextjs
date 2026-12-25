"use client"

import { useState } from "react"
import { useTranslations } from "next-intl"

import MonitorBar from "./MonitorBar"
import MySkillsPage from "./MySkillsPage"
import AboutMePage from "./AboutMePage"

export default function Monitor () {

    const [selectedPage, setSelectedPage] = useState<string | null>('AboutMePage')
    const [isVisible, setIsVisible] = useState(true)
    const [minimizedPage, setMinimizedPage] = useState<string | null>(null)
    const t = useTranslations('Monitor')

    // handle monitorbaritem clicks
    const handleItemClick = (name: string) => {
        setIsVisible(true)
        setMinimizedPage(null)
        if (name === 'about') {
            setSelectedPage('AboutMePage')
        } else if (name === 'skills') {
            setSelectedPage('MySkillsPage')
        } else if (name === 'github') {
            window.open('https://www.github.com/hangyulyi', '_blank', 'noopener,noreferrer')
        } else if (name === 'linkedin') {
            window.open('https://www.linkedin.com/in/yihangyul/', '_blank', 'noopener,noreferrer')
        } else if (name === 'resume') {
            window.open('/assets/HangyulYi-Resume(2027).pdf', '_blank')
        }
    }

    // handle clicks on x, ensure minimized is no more
    const handleClose = () => {
        setIsVisible(false)
        setSelectedPage(null)
        setMinimizedPage(null)
    }

    const handleMinimize = () => {
        setIsVisible(false)
        setMinimizedPage(selectedPage)
        console.log(`minimizing ${selectedPage}`)
    }

    return(
        
        <div className="flex h-[420px] w-full items-center justify-center sm:h-[500px]">
            <div className="h-full w-full overflow-hidden rounded-xl border-2 border-slate-400/60 bg-[url('/img/wallpaper.jpg')] bg-cover shadow-none dark:border-slate-600/60">

                <div className="flex h-full min-h-0 flex-col gap-3 p-3 sm:flex-row">
                    <MonitorBar onItemClick={handleItemClick} minimizedPage={minimizedPage} labels={{ about: t('about'), skills: t('skills'), github: t('github'), linkedin: t('linkedin'), resume: t('resume') }} />

                    <div className="relative z-10 flex min-h-0 min-w-0 flex-1 items-center justify-center overflow-hidden">
                        {/* handle selected page views */}
                        {isVisible && selectedPage === 'MySkillsPage' && (
                            <div className="h-full min-h-0 w-full max-w-2xl">
                                <MySkillsPage onClose={handleClose} onMinimize={handleMinimize} />
                            </div>
                        )}
                        {isVisible && selectedPage === 'AboutMePage' && (
                            <div className="h-full min-h-0 w-full max-w-2xl">
                                <AboutMePage onClose={handleClose} onMinimize={handleMinimize} />
                            </div>
                        )}

                    </div>
                </div>

            </div>
        </div>
       
    )
}
