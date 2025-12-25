
import React, { useState } from 'react';
import type { Page } from '../App';
import { projects } from '../data/mockData';
import { ArrowLeftIcon, VideoCameraIcon, ChatBubbleLeftRightIcon, PencilIcon, DocumentTextIcon } from '../components/icons';
import ChatInterface from '../components/ChatInterface';
import RevisionManagementTab from '../components/RevisionManagementTab';
import ProjectDetailsTab from '../components/ProjectDetailsTab';
import ProjectReviewPage from './ProjectReviewPage';

interface ProjectDetailPageProps {
  onNavigate: (page: Page) => void;
}

const project = projects[0];
type ProjectTab = 'Chat' | 'Revisi' | 'Detail';

const ProjectDetailPage: React.FC<ProjectDetailPageProps> = ({ onNavigate }) => {
  const [activeTab, setActiveTab] = useState<ProjectTab>('Chat');
  const [isProjectComplete, setIsProjectComplete] = useState(false);

  const handleCreateMeeting = () => {
    window.open('https://meet.google.com/new', '_blank');
  }

  const renderWorkspaceContent = () => {
    switch(activeTab) {
        case 'Revisi':
            return <RevisionManagementTab />;
        case 'Detail':
            return <ProjectDetailsTab project={project} />;
        case 'Chat':
        default:
            return <ChatInterface onProjectComplete={() => setIsProjectComplete(true)} />;
    }
  }

  if (isProjectComplete) {
    return <ProjectReviewPage designerName={project.designer.name} onNavigate={onNavigate} />;
  }

  return (
    <div className="bg-white min-h-full">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <button onClick={() => onNavigate('projects')} className="flex items-center gap-2 text-sm font-medium text-brand-muted hover:text-brand-dark mb-8 transition-colors">
          <ArrowLeftIcon className="w-4 h-4" />
          Kembali ke Proyek Saya
        </button>

        <div className="bg-white border border-brand-light rounded-lg shadow-sm flex flex-col h-[80vh]">
            <div className="p-4 border-b flex justify-between items-center bg-brand-extralight/50">
                <div className="flex items-center gap-4">
                    <img src={project.designer.avatarUrl} alt={project.designer.name} className="w-12 h-12 rounded-full" />
                    <div>
                        <h2 className="font-bold text-xl">{project.title}</h2>
                        <div className="flex items-center gap-2 text-sm text-brand-muted mt-1">
                            <span>{project.designer.name} ({project.designer.specialty})</span>
                            <div className="w-2 h-2 rounded-full bg-green-500"></div>
                            <span className="text-green-600 font-semibold">Online</span>
                        </div>
                    </div>
                </div>
                <button onClick={handleCreateMeeting} title="Mulai Panggilan Video" className="p-2 rounded-full hover:bg-white text-brand-muted hover:text-brand-dark transition-colors">
                    <VideoCameraIcon className="w-6 h-6"/>
                </button>
            </div>
            <div className="border-b">
                <div className="flex px-2">
                    <TabButton icon={<ChatBubbleLeftRightIcon className="w-5 h-5"/>} label="Ruang Obrolan" tabName="Chat" activeTab={activeTab} onClick={setActiveTab} />
                    <TabButton icon={<PencilIcon className="w-5 h-5"/>} label="Manajemen Revisi" tabName="Revisi" activeTab={activeTab} onClick={setActiveTab} />
                    <TabButton icon={<DocumentTextIcon className="w-5 h-5"/>} label="Detail & Pembayaran" tabName="Detail" activeTab={activeTab} onClick={setActiveTab} />
                </div>
            </div>
            {renderWorkspaceContent()}
        </div>
      </div>
    </div>
  );
};


const TabButton: React.FC<{icon: React.ReactNode, label: string, tabName: ProjectTab, activeTab: ProjectTab, onClick: (tab: ProjectTab) => void}> = ({icon, label, tabName, activeTab, onClick}) => (
    <button onClick={() => onClick(tabName)} className={`flex items-center gap-2 px-4 py-2 text-sm font-semibold border-b-2 transition-colors ${activeTab === tabName ? 'text-brand-dark border-brand-dark' : 'text-brand-muted hover:text-brand-dark border-transparent'}`}>
       {icon}
       <span>{label}</span>
    </button>
)

export default ProjectDetailPage;
