
import React, { useState } from 'react';
import type { Page } from '../App';
import { ArrowLeftIcon, UserCircleIcon, CreditCardIcon, BriefcaseIcon } from '../components/icons';

interface SettingsPageProps {
  onNavigate: (page: Page) => void;
}

type SettingsTab = 'Akun' | 'Notifikasi' | 'Pembayaran';

const SettingsPage: React.FC<SettingsPageProps> = ({ onNavigate }) => {
    const [activeTab, setActiveTab] = useState<SettingsTab>('Akun');
    
    const renderContent = () => {
        switch(activeTab) {
            case 'Akun':
                return (
                    <div>
                        <h2 className="text-xl font-bold">Pengaturan Akun</h2>
                        <p className="text-brand-muted mt-1 text-sm">Ubah kata sandi dan informasi akun Anda.</p>
                        <div className="mt-6 space-y-4">
                            <div>
                                <label className="font-semibold text-sm">Kata Sandi Saat Ini</label>
                                <input type="password"  className="w-full mt-1 p-2 border rounded-md" />
                            </div>
                             <div>
                                <label className="font-semibold text-sm">Kata Sandi Baru</label>
                                <input type="password"  className="w-full mt-1 p-2 border rounded-md" />
                            </div>
                             <div>
                                <label className="font-semibold text-sm">Konfirmasi Kata Sandi Baru</label>
                                <input type="password"  className="w-full mt-1 p-2 border rounded-md" />
                            </div>
                             <button className="bg-brand-dark text-white px-5 py-2 font-semibold rounded-lg hover:bg-black/80 transition-colors">
                                Ubah Kata Sandi
                            </button>
                        </div>
                    </div>
                );
            case 'Notifikasi':
                 return (
                    <div>
                        <h2 className="text-xl font-bold">Preferensi Notifikasi</h2>
                        <p className="text-brand-muted mt-1 text-sm">Pilih notifikasi yang ingin Anda terima.</p>
                        <div className="mt-6 space-y-4">
                            <label htmlFor="msg-toggle" className="flex items-center justify-between cursor-pointer"><span className="font-semibold">Pesan Baru</span><div className="relative"><input type="checkbox" id="msg-toggle" className="sr-only" defaultChecked /><div className="block bg-brand-light w-14 h-8 rounded-full"></div><div className="dot absolute left-1 top-1 bg-white w-6 h-6 rounded-full transition-transform translate-x-full bg-brand-dark"></div></div></label>
                            <label htmlFor="update-toggle" className="flex items-center justify-between cursor-pointer"><span className="font-semibold">Update Proyek</span><div className="relative"><input type="checkbox" id="update-toggle" className="sr-only" defaultChecked /><div className="block bg-brand-light w-14 h-8 rounded-full"></div><div className="dot absolute left-1 top-1 bg-white w-6 h-6 rounded-full transition-transform translate-x-full bg-brand-dark"></div></div></label>
                            <label htmlFor="promo-toggle" className="flex items-center justify-between cursor-pointer"><span className="font-semibold">Promosi & Berita</span><div className="relative"><input type="checkbox" id="promo-toggle" className="sr-only" /><div className="block bg-brand-light w-14 h-8 rounded-full"></div><div className="dot absolute left-1 top-1 bg-white w-6 h-6 rounded-full transition-transform"></div></div></label>
                        </div>
                    </div>
                );
            case 'Pembayaran':
                return (
                    <div>
                        <h2 className="text-xl font-bold">Metode Pembayaran</h2>
                        <p className="text-brand-muted mt-1 text-sm">Kelola metode pembayaran yang tersimpan.</p>
                        <div className="mt-6 p-4 border rounded-lg flex items-center justify-between">
                            <div className="flex items-center gap-4">
                                <CreditCardIcon className="w-8 h-8 text-brand-muted" />
                                <div>
                                    <p className="font-semibold">Visa **** 4242</p>
                                    <p className="text-sm text-brand-muted">Kadaluarsa 12/2028</p>
                                </div>
                            </div>
                            <button className="text-sm text-red-600 font-semibold">Hapus</button>
                        </div>
                         <button className="mt-4 bg-brand-extralight text-brand-dark px-5 py-2 font-semibold rounded-lg hover:bg-brand-light/80 transition-colors">
                            Tambah Metode Baru
                        </button>
                    </div>
                );
        }
    }

    const NavItem: React.FC<{ tab: SettingsTab }> = ({ tab }) => (
         <button onClick={() => setActiveTab(tab)} className={`w-full text-left px-3 py-2 rounded-md text-sm font-medium ${activeTab === tab ? 'bg-brand-extralight text-brand-dark' : 'text-brand-muted hover:bg-brand-extralight/50'}`}>
            {tab}
        </button>
    )

  return (
    <div className="bg-white min-h-full">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <button onClick={() => onNavigate('home')} className="flex items-center gap-2 text-sm font-medium text-brand-muted hover:text-brand-dark mb-8 transition-colors">
          <ArrowLeftIcon className="w-4 h-4" />
          Kembali ke Beranda
        </button>
        <h1 className="text-3xl font-bold text-brand-dark">Pengaturan</h1>
        <div className="mt-8 grid grid-cols-1 md:grid-cols-4 gap-8">
            <aside className="md:col-span-1">
                <nav className="space-y-1">
                    <NavItem tab="Akun" />
                    <NavItem tab="Notifikasi" />
                    <NavItem tab="Pembayaran" />
                </nav>
            </aside>
            <main className="md:col-span-3">
                <div className="bg-white border border-brand-light rounded-lg shadow-sm p-6">
                    {renderContent()}
                </div>
            </main>
        </div>
      </div>
    </div>
  );
};

export default SettingsPage;
