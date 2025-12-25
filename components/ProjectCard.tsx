
import React from 'react';
import type { Project } from '../types';
import type { Page } from '../App';
import { EllipsisVerticalIcon } from './icons';

interface ProjectCardProps {
    project: Project;
    onNavigate: (page: Page) => void;
}

const statusStyles: { [key in Project['status']]: string } = {
    Aktif: 'bg-blue-100 text-blue-800',
    Menunggu: 'bg-yellow-100 text-yellow-800',
    Selesai: 'bg-green-100 text-green-800',
};

const ProjectCard: React.FC<ProjectCardProps> = ({ project, onNavigate }) => {
    return (
        <button onClick={() => onNavigate('projectDetail')} className="w-full text-left bg-white border border-brand-light rounded-lg shadow-sm hover:shadow-md transition-shadow">
            <div className="p-5">
                <div className="flex justify-between items-start">
                    <h3 className="font-bold text-brand-dark pr-4">{project.title}</h3>
                    <div className="text-brand-muted hover:text-brand-dark">
                        <EllipsisVerticalIcon className="w-5 h-5" />
                    </div>
                </div>
                <span className={`inline-block mt-2 px-2 py-1 text-xs font-semibold rounded-full ${statusStyles[project.status]}`}>
                    {project.status}
                </span>
            </div>
            <div className="px-5 pb-5 mt-4 flex justify-between items-center text-sm">
                 <div className="flex items-center gap-2">
                    <img src={project.designer.avatarUrl} alt={project.designer.name} className="w-8 h-8 rounded-full" />
                    <span className="text-brand-muted">{project.designer.name}</span>
                </div>
                <div className="text-right">
                    <p className="font-semibold text-brand-dark">${project.price}</p>
                    <p className="text-xs text-brand-muted">{project.lastUpdate}</p>
                </div>
            </div>
        </button>
    );
};

export default ProjectCard;
