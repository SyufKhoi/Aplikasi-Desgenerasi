
import React, { useState } from 'react';
import Header from './components/Header';
import Footer from './components/Footer';
import HomePage from './pages/HomePage';
import BrowseDesignersPage from './pages/BrowseDesignersPage';
import FeaturePage from './pages/FeaturePage';
import ProfilePage from './pages/ProfilePage';
import ProjectsPage from './pages/ProjectsPage';
import SettingsPage from './pages/SettingsPage';
import ToolsPage from './pages/ToolsPage';
import DesignerProfilePage from './pages/DesignerProfilePage';
import ProjectDetailPage from './pages/ProjectDetailPage';
import HiringPage from './pages/HiringPage';
import LoginPage from './pages/LoginPage';
import DesignerDashboardPage from './pages/DesignerDashboardPage';
import BriefTemplatePage from './pages/BriefTemplatePage';

export type Page = 
  | 'home' 
  | 'browse' 
  | 'communication' 
  | 'brief' 
  | 'revisions' 
  | 'calculator' 
  | 'security'
  | 'profile'
  | 'projects'
  | 'settings'
  | 'tools'
  | 'designerProfile'
  | 'projectDetail'
  | 'hiring'
  | 'designerDashboard'
  | 'briefTemplate';

export type UserRole = 'designer' | 'user';

const App: React.FC = () => {
  const [currentPage, setCurrentPage] = useState<Page>('home');
  const [userRole, setUserRole] = useState<UserRole | null>(null);
  const [isBriefCompleted, setIsBriefCompleted] = useState(false);

  const navigateTo = (page: Page) => {
    setCurrentPage(page);
    window.scrollTo(0, 0);
  };

  const handleLogin = (role: UserRole) => {
    setUserRole(role);
    setCurrentPage('home'); // Redirect to home/dashboard after login
  }

  const handleLogout = () => {
    setUserRole(null);
    setCurrentPage('home');
  }

  const handleCompleteBrief = () => {
    setIsBriefCompleted(true);
  };

  const renderPage = () => {
    switch (currentPage) {
      case 'browse':
        return <BrowseDesignersPage onNavigate={navigateTo} />;
      case 'communication':
        return <FeaturePage feature="communication" onNavigate={navigateTo} />;
      case 'brief':
        return <FeaturePage feature="brief" onNavigate={navigateTo} />;
      case 'security':
         return <FeaturePage feature="security" onNavigate={navigateTo} />;
      case 'profile':
        return <ProfilePage onNavigate={navigateTo} />;
      case 'projects':
        return <ProjectsPage onNavigate={navigateTo} />;
      case 'settings':
        return <SettingsPage onNavigate={navigateTo} />;
      case 'tools':
        return <ToolsPage onNavigate={navigateTo} isBriefCompleted={isBriefCompleted} />;
      case 'designerProfile':
        return <DesignerProfilePage onNavigate={navigateTo} />;
       case 'projectDetail':
        return <ProjectDetailPage onNavigate={navigateTo} />;
       case 'hiring':
        return <HiringPage onNavigate={navigateTo} />;
      case 'briefTemplate':
        return <BriefTemplatePage onNavigate={navigateTo} onCompleteBrief={handleCompleteBrief} />;
      case 'home':
      default:
        if (userRole === 'designer') {
            return <DesignerDashboardPage onNavigate={navigateTo} />;
        }
        return <HomePage onNavigate={navigateTo} />;
    }
  };

  if (!userRole) {
    return <LoginPage onLogin={handleLogin} />;
  }

  return (
    <div className="min-h-screen flex flex-col font-sans">
      <Header onNavigate={navigateTo} onLogout={handleLogout} />
      <main className="flex-grow bg-brand-extralight/30">
        {renderPage()}
      </main>
      {(currentPage === 'home' && userRole === 'user') && <Footer onNavigate={navigateTo} />}
    </div>
  );
};

export default App;
