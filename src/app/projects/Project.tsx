import { StaticImport } from "next/dist/shared/lib/get-img-props";

// image files TODO: probably host them elsewhere and call them
import bmerit from "../../../public/project-img/bmerit_logo.png"
import flower_classifier from "../../../public/project-img/flower_classifier.png"
import ottertype from "../../../public/project-img/ottertype.png"
import portfolio from "../../../public/project-img/portfolio.png"
import vms from "../../../public/project-img/vms.png"
import biomod from "../../../public/project-img/biomod-logo.jpeg"

export interface Project {
    id: number;
    name: string;
    year?: number; // year worked on
    description: string;
    // slug: used for when projects have their own pages
    slug: string;
    technologies: string[];
    category: 'Web' | 'Machine learning' | 'XR & hardware' | 'Systems';
    // code link
    link?: string;
    img?: string | StaticImport;
    // live deployed link
    live?: string;
}

// for future implementation, create projectsEN and projectsKR for easy distinguish for kr and en locale

// curr: 6
export const projects: Project[] = [
    {
        id: 6,
        name: "BIOMOD 2024 Wiki",
        year: 2024,
        description: "Assisted the BIOMOD team at BMERIT with their wiki page by creating unique interactive components such as an animated side navigation bar, the ability to view .pdb files in the browser using 3Dmol.js, image carousel, and more.",
        slug: 'biomod-wiki',
        technologies: ["Web development", "Node.js", "Express.js", "JavaScript"],
        category: 'Web',
        link: "https://github.com/meagan-davies/UCalgary-BIOMOD-2024-Wiki",
        img: biomod,
        live: "https://ucalgary-biomod-2024-wiki.onrender.com/"
    },
    { 
        id: 1, 
        name: "Portfolio Website", 
        description: "You're looking at it right now! Using Next.js, TailwindCSS, and TypeScript, this portfolio site is responsive and makes use of a couple fun modules. \nAn example of one of the module used is next-intl! You might've noticed the flag icon in the header and when you press it, it'll provide a translation of the site, offering a website in both Korean and English! (Full translations are still a work in process :])\nYou can check out some other modules I used by checking out the README.md in the GitHub repo!", 
        slug: "portfolio", 
        technologies: ["Web development", "Next.js", "TailwindCSS", "TypeScript"], 
        category: 'Web',
        link: "https://github.com/hangyulyi/portfolio-nextjs",
        img: portfolio
    },
    { 
        id: 2, 
        name: "Flower Image Classifier", 
        year: 2024,
        description: "Built a PyTorch image classifier using a dataset of 10,000 flower images. Added customizable command-line training options with argparse and used Matplotlib and Seaborn to visualize classification results.", 
        slug: "flower-classifier", 
        technologies: ["Machine Learning", "Python", "PyTorch"], 
        category: 'Machine learning',
        link: "https://github.com/hangyulyi/Image-Classifier",
        img: flower_classifier
    },
    {
        id: 3, 
        name: "BMERIT Website & Newsletter", 
        description: "Led web development for the BMERIT student club, maintaining and developing its Next.js and TailwindCSS website. Designed responsive interfaces in Figma and created technical documentation for developer onboarding and maintainability.", 
        slug: "bmerit", 
        year: 2025,
        technologies: ["Web development", "Next.js", "TailwindCSS", "Figma", "Documentation"], 
        category: 'Web',
        img: bmerit,
        live: "https://bmerit.web.app/"
    },
    {
        id: 4,
        name: "ottertype",
        year: 2024,
        description: "A replica of my favorite typing test, MonkeyType.\n It's super barebones of what the original is so while it doesn't have the cool additional features like all the custom themes and colors, it does have an otter which is a bit cuter than a monkey in my opinion :].",
        slug: "ottertype",
        technologies: ["Web development", "Next.js", "TypeScript", "TailwindCSS"],
        category: 'Web',
        img: ottertype,
        link: "https://github.com/hangyulyi/ottertype",
        live: "https://ottertype.vercel.app/"
    },
    {
        id: 5,
        name: "Victim Management System",
        description: "Final project for Object-Oriented Principles for Software Development,\n Showcasing understanding of object-oriented design, testing, documentation by designing UML diagrams, creating test cases, and providing user documentation.",
        year: 2024,
        slug: "vms",
        technologies: ["Java", "JUnit", "SQL"],
        category: 'Systems',
        img: vms,
        link: "https://github.com/hangyulyi/ENSF380IA/"
    },
    {
        id: 7,
        name: "UCXR Headset Application",
        year: 2026,
        description: "Developing interactive gameplay systems in Unity using C# for a custom XR headset, including Ultraleap hand tracking for gesture-based interaction with 3D UI elements.",
        slug: "ucxr-headset-application",
        technologies: ["Unity", "C#", "XR", "Ultraleap"],
        category: 'XR & hardware'
    },
]
