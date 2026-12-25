import React, { useState } from "react";

// toolbar items
import { IoPerson } from "react-icons/io5";
import { FaLaptopCode, FaLinkedin, FaGithubSquare } from "react-icons/fa";
import { MdOutlineFileDownload } from "react-icons/md";

import MonitorBarItem from "./MonitorBarItem";

interface MonitorBarProps {
    onItemClick: (name: string) => void;
    minimizedPage: string | null;
    labels: Record<string, string>;
}

const MonitorBar: React.FC<MonitorBarProps> = ({ onItemClick, minimizedPage, labels }) => {
    const [hoveredIndex, setHoveredIndex] = useState<number | null>(null)

    const handleMouseEnter = (index: number) => {
        setHoveredIndex(index)
    }

    const handleMouseLeave = () => {
        setHoveredIndex(null)
    }

    return(
        <div className="relative z-30 flex items-center">
            <div className="flex w-full shrink-0 items-center overflow-x-auto rounded-[12px] border border-zinc-400 px-2 py-2 sm:h-full sm:w-16 sm:flex-col sm:overflow-visible">

                <div className="flex gap-3 sm:flex-col">

                    {/* imitate behavior on macbook toolbar */}
                    {[
                        { key: 'about', page: 'AboutMePage', Icon: IoPerson, color: '#1e3a8a' },
                        { key: 'skills', page: 'MySkillsPage', Icon: FaLaptopCode, color: '#334155' },
                        { key: 'github', page: '', Icon: FaGithubSquare },
                        { key: 'linkedin', page: '', Icon: FaLinkedin, color: '#0077B5' },
                        { key: 'resume', page: '', Icon: MdOutlineFileDownload },

                    ].map((item, index) => {
                        let scaleClass = 'scale-100';
                        if (hoveredIndex === index) {
                            scaleClass = 'scale-125'
                        }

                        return (
                            <div
                                key={index}
                                onMouseEnter={() => handleMouseEnter(index)}
                                onMouseLeave={handleMouseLeave}
                                className="relative"
                            >
                                <MonitorBarItem 
                                    name={labels[item.key]}
                                    Icon={item.Icon}
                                    color={item.color}
                                    scaleClass={scaleClass}
                                    isHovered={hoveredIndex === index}
                                    onClick={() => onItemClick(item.key)}
                                    isMinimized={minimizedPage === item.page}
                                />
                            </div>
                        )
                    })}
                </div>

            </div>
        </div>
    )
}

export default MonitorBar;
