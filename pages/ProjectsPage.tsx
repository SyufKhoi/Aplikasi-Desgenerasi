
import React, { useState } from 'react';
import type { Page } from '../App';
import { ArrowLeftIcon } from '../components/icons';
import { projects } from '../data/mockData';
import ProjectCard from '../components/ProjectCard';
import type { Project } from '../types';

interface ProjectsPageProps {
  onNavigate: (page: Page) => void;
}

type ProjectStatus = 'Aktif' | 'Menunggu' | 'Selesai';

const ProjectsPage: React.FC<ProjectsPageProps> = ({ onNavigate }) => {
  const [activeTab, setActiveTab] = useState<ProjectStatus>('Aktif');

  const filteredProjects = projects.filter(p => p.status === activeTab);

  const TabButton: React.FC<{ status: ProjectStatus }> = ({ status }) => (
    <button
      onClick={() => setActiveTab(status)}
      className={`px-4 py-2 text-sm font-semibold rounded-full transition-colors ${
        activeTab === status
          ? 'bg-brand-dark text-white'
          : 'text-brand-muted hover:bg-brand-light'
      }`}
    >
      {status} ({projects.filter(p => p.status === status).length})
    </button>
  );

  return (
    <div className="bg-white min-h-full">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <button onClick={() => onNavigate('home')} className="flex items-center gap-2 text-sm font-medium text-brand-muted hover:text-brand-dark mb-8 transition-colors">
          <ArrowLeftIcon className="w-4 h-4" />
          Kembali ke Beranda
        </button>

        <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
            <h1 className="text-3xl font-bold text-brand-dark">Proyek Saya</h1>
            <button onClick={() => onNavigate('browse')} className="w-full sm:w-auto bg-brand-accent text-white px-6 py-2.5 font-semibold rounded-lg hover:bg-brand-accent/90 transition-colors">
                Mulai Proyek Baru
            </button>
        </div>

        <div className="mt-8 border-b border-brand-light">
            <div className="flex items-center gap-2">
                <TabButton status="Aktif" />
                <TabButton status="Menunggu" />
                <TabButton status="Selesai" />
            </div>
        </div>
        
        <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProjects.length > 0 ? (
            filteredProjects.map(project => (
              <ProjectCard key={project.id} project={project} onNavigate={onNavigate} />
            ))
          ) : (
            <div className="col-span-full text-center py-16">
                <p className="text-brand-muted">Tidak ada proyek dengan status "{activeTab}".</p>
            </div>
          )}
        </div>

      </div>
    </div>
  );
};

export default ProjectsPage;
