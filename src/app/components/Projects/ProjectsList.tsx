// dynamic routing for projects (component for cards?)
import React from 'react'

import ProjectsCard from './ProjectsCard'
import { Project } from "../../projects/Project"

interface ProjectsListProps {
    projects: Project[];
}

const ProjectsList: React.FC<ProjectsListProps> = ({ projects }) => {
    if (!projects || projects.length === 0) {
        return <div>No projects found</div>
    }

    const sortedProjects = [...projects].sort((a, b) => (b.year ?? -Infinity) - (a.year ?? -Infinity));

    return (
        <div className='mx-auto grid max-w-7xl grid-cols-1 gap-8 sm:grid-cols-2'>
            {sortedProjects.map((project: Project) => (
                <div key={project.id} className='w-full'>
                    <ProjectsCard project={project} />
                </div>
                
            ))}
        </div>
    )
}

export default ProjectsList;
