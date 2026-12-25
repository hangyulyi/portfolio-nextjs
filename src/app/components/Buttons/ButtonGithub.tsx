import { FaGithub } from "react-icons/fa";

interface ButtonGithubProps {
    link: string;
    label?: string;
}

const ButtonGithub:React.FC<ButtonGithubProps> = ({ link, label = 'Source' }) => {
    return(
        <a
            href={link}
            target="_blank"
            rel="noreferrer"
            aria-label={label}
            className="inline-flex items-center gap-2 transition-colors hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent dark:hover:text-accent"
        >
            <FaGithub size={24}/><span>{label}</span>
        </a>
    )
}

export default ButtonGithub;
