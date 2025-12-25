
import React from 'react';
import type { Page } from '../App';
import { designerDashboardData } from '../data/mockData';
import { StarIcon, BriefcaseIcon, SwitchHorizontalIcon } from '../components/icons';

interface DesignerDashboardPageProps {
    onNavigate: (page: Page) => void;
}

const StatCard: React.FC<{ label: string; value: string | number; icon: React.ReactNode }> = ({ label, value, icon }) => (
    <div className="bg-white p-6 rounded-lg border border-brand-light flex items-center gap-4">
        <div className="bg-brand-extralight p-3 rounded-lg text-brand-dark">{icon}</div>
        <div>
            <p className="text-2xl font-bold text-brand-dark">{value}</p>
            <p className="text-sm text-brand-muted">{label}</p>
        </div>
    </div>
);

const DesignerDashboardPage: React.FC<DesignerDashboardPageProps> = ({ onNavigate }) => {
    const { earnings, stats, worksForSale } = designerDashboardData;

    return (
        <div className="bg-brand-extralight/80 min-h-full">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                    <div>
                        <h1 className="text-3xl font-bold text-brand-dark">Dashboard Desainer</h1>
                        <p className="text-brand-muted mt-1">Selamat datang kembali, Aria Sentosa!</p>
                    </div>
                    <button onClick={() => onNavigate('browse')} className="flex items-center gap-2 text-sm font-semibold bg-white border border-brand-light px-4 py-2 rounded-lg hover:bg-brand-light/50 transition-colors">
                        <SwitchHorizontalIcon className="w-5 h-5" />
                        Beralih ke Mode Klien
                    </button>
                </div>

                {/* Analytics Section */}
                <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div className="md:col-span-1 bg-brand-dark text-white p-6 rounded-lg">
                        <h3 className="font-semibold">Total Pendapatan</h3>
                        <p className="text-4xl font-bold mt-2">${earnings.total.toLocaleString()}</p>
                        <p className="text-sm opacity-80 mt-1">+${earnings.month.toLocaleString()} bulan ini</p>
                    </div>
                    <div className="md:col-span-2 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                         <StatCard label="Proyek Selesai" value={stats.projectsCompleted} icon={<BriefcaseIcon className="w-6 h-6"/>} />
                         <StatCard label="Total Ulasan" value={stats.reviews} icon={<StarIcon className="w-6 h-6 text-yellow-500" filled />} />
                         <StatCard label="Peringkat Rata-rata" value={stats.avgRating.toFixed(1)} icon={<StarIcon className="w-6 h-6 text-yellow-500" filled />} />
                    </div>
                </div>
                
                {/* Works for Sale Section */}
                <div className="mt-12">
                    <div className="flex justify-between items-center mb-6">
                         <h2 className="text-2xl font-bold text-brand-dark">Karya Dijual</h2>
                         <button onClick={() => onNavigate('profile')} className="text-sm font-semibold text-brand-accent hover:underline">Kelola Katalog</button>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                        {worksForSale.map(work => (
                            <div key={work.id} className="bg-white rounded-lg border border-brand-light overflow-hidden group">
                                <div className="aspect-w-4 aspect-h-3">
                                    <img src={work.imageUrl} alt={work.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform"/>
                                </div>
                                <div className="p-4">
                                    <h3 className="font-bold truncate">{work.title}</h3>
                                    <div className="flex justify-between items-center mt-2">
                                        <span className="text-xs bg-brand-extralight text-brand-muted px-2 py-1 rounded-full">{work.category}</span>
                                        <p className="font-bold text-brand-dark">${work.price}</p>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                 {/* Quick Actions Section */}
                <div className="mt-12">
                     <h2 className="text-2xl font-bold text-brand-dark mb-6">Aksi Cepat</h2>
                     <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                        <button onClick={() => onNavigate('projects')} className="action-card">Kelola Proyek</button>
                        <button onClick={() => onNavigate('profile')} className="action-card">Edit Portofolio</button>
                        <button onClick={() => onNavigate('settings')} className="action-card">Pengaturan Akun</button>
                        <button className="action-card">Lihat Ulasan</button>
                     </div>
                </div>
            </div>
            <style>{`
                .action-card {
                    @apply w-full p-6 bg-white border border-brand-light rounded-lg text-center font-bold text-brand-dark hover:bg-brand-dark hover:text-white transition-colors hover:-translate-y-1 transform;
                }
            `}</style>
        </div>
    );
};

export default DesignerDashboardPage;
