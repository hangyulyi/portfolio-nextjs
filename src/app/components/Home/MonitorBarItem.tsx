import { IconType } from "react-icons";

export interface MonitorBarItemProps {
    name: string;
    isHovered: boolean;
    scaleClass: string;
    onClick: () => void;
    Icon: IconType;
    color?: string;
    isMinimized?: boolean;
}

const MonitorBarItem: React.FC<MonitorBarItemProps> = ({ name, isHovered, scaleClass, onClick, Icon, color = 'black', isMinimized=false }) => {
    return(
        <button type="button" aria-label={name} title={name} className={`group relative z-40 flex h-10 w-10 shrink-0 items-center justify-center transition-transform focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 ${scaleClass}`}
            onClick={onClick}
        >
            <div className="h-full w-full rounded-md bg-white p-1">
                <Icon size='100%' color={color} />
            </div>
            
            {isMinimized && (
                <div
                    className="absolute right-[-8px] top-1/2 transform rounded-full bg-red-600 w-2.6 h-2.5 z-10"
                />
            )}

            <div role="tooltip" className={`pointer-events-none absolute left-full top-1/2 z-[100] ml-3 -translate-y-1/2 rounded border border-ink/20 bg-[#f2f0ef] px-3 py-1.5 text-sm font-semibold whitespace-nowrap text-ink shadow-lg transition-opacity dark:bg-[#263744] dark:text-slate-100 ${isHovered ? 'opacity-100' : 'opacity-0 group-focus-visible:opacity-100'}`}>
                    {name}
            </div>
            
        </button>
    )
}

export default MonitorBarItem
