
import React, { useState } from 'react';
import { SearchIcon, FilterIcon, CheckCircleIcon, LockClosedIcon, CreditCardIcon, ChatBubbleLeftRightIcon, WrenchScrewdriverIcon } from '../components/icons';
import type { Page } from '../App';
import FeatureHighlightCard from '../components/FeatureHighlightCard';
import ChatModal from '../components/ChatModal';

interface HomePageProps {
    onNavigate: (page: Page) => void;
}

const StepItem: React.FC<{ number: string; title: string; description: string }> = ({ number, title, description }) => (
    <div className="text-center">
        <span className="text-7xl font-bold text-brand-dark/10">{number}</span>
        <h3 className="mt-2 text-xl font-bold text-brand-dark">{title}</h3>
        <p className="mt-2 text-brand-muted leading-relaxed">{description}</p>
    </div>
);

const VerificationItem: React.FC<{ icon: React.ReactNode; title: string; description: string }> = ({ icon, title, description }) => (
    <div className="flex items-start gap-4">
        <div className="flex-shrink-0 text-brand-dark">{icon}</div>
        <div>
            <h4 className="font-bold text-brand-dark">{title}</h4>
            <p className="mt-1 text-sm text-brand-muted leading-relaxed">{description}</p>
        </div>
    </div>
);


const HomePage: React.FC<HomePageProps> = ({ onNavigate }) => {
    const [isChatOpen, setIsChatOpen] = useState(false);

    return (
        <div className="bg-white">
            <div className="space-y-28 md:space-y-40 my-16 md:my-28">
                {/* Hero Section */}
                <section className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <h1 className="text-4xl md:text-6xl font-bold text-brand-dark max-w-4xl mx-auto leading-tight">
                        Platform Kolaborasi Desainer
                    </h1>
                    <p className="mt-6 text-lg text-brand-muted max-w-2xl mx-auto leading-relaxed">
                        Solusi lengkap untuk kolaborasi desain yang aman, transparan, dan efisien. Hubungkan dengan desainer terverifikasi untuk proyek karya murni buatan manusia.
                    </p>
                    <div className="mt-10 max-w-xl mx-auto">
                        <div className="relative">
                            <SearchIcon className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-brand-muted" />
                            <input
                                type="text"
                                placeholder="Cari desainer berdasarkan keahlian, gaya, atau proyek..."
                                className="w-full pl-12 pr-4 py-3 border border-brand-light rounded-full focus:ring-2 focus:ring-brand-dark/20 outline-none"
                                onFocus={() => onNavigate('browse')}
                            />
                        </div>
                    </div>
                    <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
                        {['UI/UX Design', 'Logo Design', 'Illustration', 'Branding'].map(tag => (
                            <button key={tag} onClick={() => onNavigate('browse')} className="px-4 py-2 text-sm font-medium border border-brand-light rounded-full hover:bg-brand-extralight transition-colors">
                                {tag}
                            </button>
                        ))}
                        <button onClick={() => onNavigate('browse')} className="flex items-center gap-2 px-4 py-2 text-sm font-medium border border-brand-light rounded-full hover:bg-brand-extralight transition-colors">
                            <FilterIcon className="w-4 h-4" />
                            <span>Filter Lanjutan</span>
                        </button>
                    </div>
                </section>

                {/* Featured Features Section */}
                <section className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <div className="max-w-3xl mx-auto">
                        <h2 className="text-4xl md:text-5xl font-bold text-brand-dark">Solusi Lengkap untuk Kolaborasi Desain</h2>
                        <p className="mt-4 text-lg text-brand-muted leading-relaxed">Dari brief hingga pembayaran, kami menyediakan semua yang Anda butuhkan.</p>
                    </div>
                    <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8">
                        <FeatureHighlightCard
                            icon={<WrenchScrewdriverIcon className="w-8 h-8"/>}
                            title="Pusat Alat"
                            description="Kelola proyek dengan mudah menggunakan brief otomatis, kalkulator harga, dan sistem revisi."
                            onClick={() => onNavigate('tools')}
                        />
                         <FeatureHighlightCard
                            icon={<CheckCircleIcon className="w-8 h-8"/>}
                            title="Jaminan Kualitas"
                            description="Temukan desainer terverifikasi dan gunakan filter AI untuk memastikan karya orisinal buatan manusia."
                            onClick={() => onNavigate('browse')}
                        />
                         <FeatureHighlightCard
                            icon={<LockClosedIcon className="w-8 h-8"/>}
                            title="Kolaborasi Aman"
                            description="Berkomunikasi dengan aman melalui chat terenkripsi dan sistem pembayaran escrow yang terpercaya."
                            onClick={() => onNavigate('security')}
                        />
                    </div>
                </section>

                {/* How It Works Section */}
                <section className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
                     <div className="max-w-2xl mx-auto">
                        <h2 className="text-4xl md:text-5xl font-bold text-brand-dark">Cara Kerja</h2>
                        <p className="mt-4 text-lg text-brand-muted leading-relaxed">4 langkah mudah untuk memulai kolaborasi desain Anda.</p>
                    </div>
                    <div className="mt-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12">
                        <StepItem number="1" title="Cari Desainer" description="Gunakan filter pencarian cerdas untuk menemukan desainer yang tepat untuk proyek Anda." />
                        <StepItem number="2" title="Buat Brief" description="Isi formulir brief otomatis kami untuk memberikan instruksi proyek yang jelas dan lengkap." />
                        <StepItem number="3" title="Kolaborasi" description="Gunakan chat terenkripsi dan sistem manajemen revisi untuk proses kerja yang efisien." />
                        <StepItem number="4" title="Selesai" description="Lakukan pembayaran dengan aman melalui sistem escrow kami dan berikan ulasan." />
                    </div>
                </section>
                
                {/* Verification System Section */}
                <section className="container mx-auto px-4 sm:px-6 lg:px-8">
                     <div className="max-w-2xl mx-auto text-center">
                        <h2 className="text-4xl md:text-5xl font-bold text-brand-dark">Sistem Verifikasi Terpercaya</h2>
                        <p className="mt-4 text-lg text-brand-muted leading-relaxed">Kami memastikan setiap kolaborasi berjalan dengan aman, transparan, dan berkualitas tinggi.</p>
                    </div>
                    <div className="mt-16 grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-10 max-w-4xl mx-auto">
                        <div>
                            <h3 className="text-xl font-bold text-brand-dark mb-6">Verifikasi Identitas & Keahlian</h3>
                            <div className="space-y-4">
                                <VerificationItem icon={<CheckCircleIcon className="w-6 h-6 text-green-500" />} title="Verifikasi KTP" description="Identitas asli desainer terverifikasi untuk menjamin keamanan dan kepercayaan dalam setiap transaksi." />
                                <VerificationItem icon={<CheckCircleIcon className="w-6 h-6 text-green-500" />} title="Verifikasi Portofolio" description="Portofolio yang ditampilkan adalah karya otentik buatan manusia, divalidasi oleh tim kami." />
                                <VerificationItem icon={<CheckCircleIcon className="w-6 h-6 text-green-500" />} title="Verifikasi Keterampilan" description="Kemampuan dan keahlian desainer telah diuji dan divalidasi untuk memastikan standar kualitas." />
                            </div>
                        </div>
                         <div>
                            <h3 className="text-xl font-bold text-brand-dark mb-6">Keamanan Komunikasi & Transaksi</h3>
                            <div className="space-y-4">
                                <VerificationItem icon={<LockClosedIcon className="w-6 h-6" />} title="Enkripsi End-to-End" description="Semua percakapan dalam platform terenkripsi untuk melindungi kerahasiaan informasi proyek Anda." />
                                <VerificationItem icon={<CreditCardIcon className="w-6 h-6" />} title="Pembayaran Escrow" description="Dana Anda aman bersama kami dan baru akan diteruskan ke desainer setelah Anda menyetujui hasil akhir." />
                                <VerificationItem icon={<ChatBubbleLeftRightIcon className="w-6 h-6" />} title="Ulasan Terverifikasi" description="Semua testimoni dan ulasan berasal dari klien pada proyek yang telah benar-benar selesai." />
                            </div>
                        </div>
                    </div>
                </section>

                {/* Final CTA Section */}
                <section className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <h2 className="text-4xl md:text-5xl font-bold text-brand-dark">Siap Memulai Proyek Desain Anda?</h2>
                    <p className="mt-4 text-lg text-brand-muted max-w-2xl mx-auto leading-relaxed">Bergabunglah dengan ribuan desainer dan klien yang telah memercayakan proyek mereka pada DESGENERASI.</p>
                    <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
                        <button onClick={() => onNavigate('browse')} className="w-full sm:w-auto bg-brand-accent text-white px-8 py-3 font-semibold rounded-lg hover:bg-brand-accent/90 transition-all transform hover:scale-105">
                            Cari Desainer Sekarang
                        </button>
                        <button onClick={() => onNavigate('tools')} className="w-full sm:w-auto bg-white border border-brand-light text-brand-dark px-8 py-3 font-semibold rounded-lg hover:bg-brand-extralight transition-colors">
                            Jelajahi Alat Proyek
                        </button>
                    </div>
                </section>
            </div>

            {/* Chat Floating Action Button */}
            <button 
                onClick={() => setIsChatOpen(true)}
                className="fixed bottom-6 right-6 bg-brand-accent text-white w-16 h-16 rounded-full shadow-lg flex items-center justify-center transform hover:scale-110 transition-transform"
                aria-label="Buka obrolan"
            >
                <ChatBubbleLeftRightIcon className="w-8 h-8" />
            </button>

            {isChatOpen && <ChatModal onClose={() => setIsChatOpen(false)} />}
        </div>
    );
};

export default HomePage;
