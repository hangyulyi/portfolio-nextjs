import { FaGithub } from "react-icons/fa";
import { FaLinkedin } from "react-icons/fa";

// li 0077B5
// gh
const SocialBar = () => {
    return (
        <div className="flex justify-center space-x-4">
            <a
                href="https://github.com/hangyulyi"
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub"
                className="transition-colors hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
            >
                <FaGithub size={30} />
            </a>
            <a
                href="https://www.linkedin.com/in/yihangyul/"
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn"
                className="transition-colors hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
            >
                <FaLinkedin size={30} />
            </a>
            
        </div>
    )

}

export default SocialBar
