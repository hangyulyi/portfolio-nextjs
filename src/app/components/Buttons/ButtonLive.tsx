// button for live deployed projects

import { FaExternalLinkAlt } from "react-icons/fa";

interface ButtonLiveProps {
    link: string;
    label?: string;
}

const ButtonLive:React.FC<ButtonLiveProps> = ({ link, label = 'Live demo' }) => {
    return(
        <a
            href={link}
            target="_blank"
            rel="noreferrer"
            aria-label={label}
            className="inline-flex items-center gap-2 transition-colors hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent dark:hover:text-accent"
        >
            <FaExternalLinkAlt size={20}/><span>{label}</span>
        </a>
    )
}

export default ButtonLive;
