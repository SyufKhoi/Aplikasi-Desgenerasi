
import React, { useState } from 'react';
import type { Page } from '../App';
import { designers, designersPortfolio } from '../data/mockData';
import type { PortfolioItem } from '../types';
import { ArrowLeftIcon, StarIcon, CheckCircleIcon, VideoCameraIcon, CalendarDaysIcon } from '../components/icons';

interface DesignerProfilePageProps {
  onNavigate: (page: Page) => void;
}

// For demo purposes, we'll always show the profile for the first designer.
const designer = designers[0];
const portfolio = designersPortfolio[designer.id] || [];

const DesignerProfilePage: React.FC<DesignerProfilePageProps> = ({ onNavigate }) => {
    const [activeTab, setActiveTab] = useState<'Portfolio' | 'Tentang' | 'Ulasan'>('Portfolio');
    const [lightboxItem, setLightboxItem] = useState<PortfolioItem | null>(null);

    const Lightbox: React.FC<{ item: PortfolioItem, onClose: () => void }> = ({ item, onClose }) => (
        <div className="fixed inset-0 bg-black/80 z-50 flex items-center justify-center p-4" onClick={onClose}>
            <div className="relative bg-white p-4 rounded-lg max-w-4xl max-h-[90vh]" onClick={(e) => e.stopPropagation()}>
                <button onClick={onClose} className="absolute -top-4 -right-4 bg-white text-black rounded-full w-10 h-10 text-2xl">&times;</button>
                {item.type === 'image' ? (
                    <img src={item.imageUrl} alt={item.title} className="max-w-full max-h-[85vh] object-contain"/>
                ) : (
                    <video src={item.videoUrl} controls autoPlay className="max-w-full max-h-[85vh]"></video>
                )}
                <h3 className="mt-4 text-lg font-bold">{item.title}</h3>
                <p className="text-sm text-brand-muted">{item.description}</p>
            </div>
        </div>
    );

    const renderContent = () => {
        switch(activeTab) {
            case 'Portfolio':
                return (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                        {portfolio.map(item => (
                            <button key={item.id} className="group relative block w-full aspect-w-1 aspect-h-1 rounded-lg overflow-hidden" onClick={() => setLightboxItem(item)}>
                                <img src={item.imageUrl} alt={item.title} className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"/>
                                <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-4 text-white">
                                    {item.type === 'video' && <VideoCameraIcon className="w-8 h-8 absolute top-4 left-4" />}
                                    <h3 className="font-bold">{item.title}</h3>
                                    <p className="text-xs">{item.style}</p>
                                </div>
                            </button>
                        ))}
                    </div>
                );
            case 'Tentang':
                 return (
                    <div className="max-w-2xl space-y-6">
                        <div><h3 className="font-bold text-lg">Bio</h3><p className="text-brand-muted mt-1">Seorang desainer UI/UX dengan pengalaman 5 tahun dalam menciptakan produk digital yang intuitif dan menarik. Berfokus pada desain yang berpusat pada pengguna dan solusi berbasis data.</p></div>
                        <div><h3 className="font-bold text-lg">Gaya Desain</h3><div className="flex flex-wrap gap-2 mt-2">{designer.style.map(s => <span key={s} className="tag">{s}</span>)}</div></div>
                        <div><h3 className="font-bold text-lg">Software</h3><div className="flex flex-wrap gap-2 mt-2">{designer.software.map(s => <span key={s} className="tag">{s}</span>)}</div></div>
                    </div>
                 );
            case 'Ulasan':
                return <div className="text-center text-brand-muted py-12">Fitur ulasan akan segera hadir.</div>
        }
    }

    return (
        <div className="bg-white min-h-full">
             {lightboxItem && <Lightbox item={lightboxItem} onClose={() => setLightboxItem(null)} />}
             <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
                <button onClick={() => onNavigate('browse')} className="flex items-center gap-2 text-sm font-medium text-brand-muted hover:text-brand-dark mb-8 transition-colors">
                    <ArrowLeftIcon className="w-4 h-4" />
                    Kembali ke Pencarian
                </button>

                <header className="bg-white border border-brand-light rounded-lg shadow-sm p-6 flex flex-col md:flex-row items-center gap-6">
                    <img src={designer.avatarUrl} alt={designer.name} className="w-32 h-32 rounded-full border-4 border-white shadow-lg" />
                    <div className="flex-1 text-center md:text-left">
                        <h1 className="text-3xl font-bold text-brand-dark flex items-center justify-center md:justify-start gap-2">{designer.name} <CheckCircleIcon className="w-7 h-7 text-green-500" /></h1>
                        <p className="text-lg text-brand-muted mt-1">{designer.specialty}</p>
                        <div className="mt-2 flex items-center justify-center md:justify-start gap-4">
                            <div className="flex items-center gap-1"><StarIcon className="w-5 h-5" /><span className="font-bold">{designer.rating}</span><span className="text-sm text-brand-muted">({designer.reviews} ulasan)</span></div>
                            <div className="flex items-center gap-2 text-sm text-green-600 font-semibold"><CalendarDaysIcon className="w-5 h-5"/>{designer.availability}</div>
                        </div>
                    </div>
                    <div className="md:ml-auto flex flex-col items-center gap-2">
                         <button onClick={() => onNavigate('hiring')} className="w-full sm:w-auto bg-brand-accent text-white px-8 py-3 font-semibold rounded-lg hover:bg-brand-accent/90 transition-all">
                            Hire Me (${designer.rate}/jam)
                        </button>
                        <button className="text-sm text-brand-muted hover:text-brand-dark">Hubungi</button>
                    </div>
                </header>

                <main className="mt-8">
                    <div className="border-b border-brand-light">
                        <nav className="flex gap-6">
                            <TabButton tabName="Portfolio" activeTab={activeTab} onClick={setActiveTab} />
                            <TabButton tabName="Tentang" activeTab={activeTab} onClick={setActiveTab} />
                            <TabButton tabName="Ulasan" activeTab={activeTab} onClick={setActiveTab} />
                        </nav>
                    </div>
                    <div className="mt-8">
                        {renderContent()}
                    </div>
                </main>
            </div>
            <style>{`
                .tag {
                    background-color: #F7FAFC; /* brand-extralight */
                    color: #6B7280; /* brand-muted */
                    font-size: 0.875rem;
                    padding: 0.25rem 0.75rem;
                    border-radius: 9999px;
                }
            `}</style>
        </div>
    );
};

const TabButton: React.FC<{tabName: any, activeTab: any, onClick: (tab: any) => void}> = ({ tabName, activeTab, onClick}) => (
    <button onClick={() => onClick(tabName)} className={`py-3 font-semibold border-b-4 transition-colors ${activeTab === tabName ? 'text-brand-dark border-brand-dark' : 'text-brand-muted hover:text-brand-dark border-transparent'}`}>
        {tabName}
    </button>
);

export default DesignerProfilePage;
