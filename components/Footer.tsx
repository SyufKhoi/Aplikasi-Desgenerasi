
import React from 'react';
import type { Page } from '../App';

interface FooterProps {
    onNavigate: (page: Page) => void;
}

const FooterLink: React.FC<{ page: Page; onNavigate: (page: Page) => void; children: React.ReactNode; }> = ({ page, onNavigate, children }) => (
    <li>
        <a href="#" onClick={(e) => { e.preventDefault(); onNavigate(page); }} className="text-sm text-brand-muted hover:text-brand-dark">
            {children}
        </a>
    </li>
);

const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
    return (
        <footer className="bg-white border-t border-brand-light">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                    <div className="col-span-1 md:col-span-2">
                        <a href="#" onClick={(e) => { e.preventDefault(); onNavigate('home'); }} className="text-2xl font-bold uppercase tracking-widest text-brand-dark">
                           DESGENERASI
                        </a>
                        <p className="mt-4 text-brand-muted text-sm max-w-sm">
                            Platform kolaborasi desainer terpercaya Indonesia
                        </p>
                    </div>
                    
                    <div>
                        <h3 className="text-sm font-semibold text-brand-dark tracking-wider uppercase">Fitur</h3>
                        <ul className="mt-4 space-y-3">
                            <FooterLink page="browse" onNavigate={onNavigate}>Cari Desainer</FooterLink>
                            <FooterLink page="tools" onNavigate={onNavigate}>Brief Otomatis</FooterLink>
                            <FooterLink page="tools" onNavigate={onNavigate}>Kalkulator Harga</FooterLink>
                            <FooterLink page="security" onNavigate={onNavigate}>Verifikasi</FooterLink>
                        </ul>
                    </div>
                    
                     <div>
                        <h3 className="text-sm font-semibold text-brand-dark tracking-wider uppercase">Bantuan</h3>
                        <ul className="mt-4 space-y-3">
                            <FooterLink page="tools" onNavigate={onNavigate}>Manajemen Revisi</FooterLink>
                            <FooterLink page="communication" onNavigate={onNavigate}>Komunikasi</FooterLink>
                            <FooterLink page="browse" onNavigate={onNavigate}>Human-Only</FooterLink>
                            <FooterLink page="security" onNavigate={onNavigate}>Pembayaran Aman</FooterLink>
                        </ul>
                    </div>

                    <div>
                        <h3 className="text-sm font-semibold text-brand-dark tracking-wider uppercase">Kontak</h3>
                        <ul className="mt-4 space-y-3">
                            <li><a href="mailto:support@desgenerasi.com" className="text-sm text-brand-muted hover:text-brand-dark">support@desgenerasi.com</a></li>
                            <li><a href="#" className="text-sm text-brand-muted hover:text-brand-dark">WhatsApp: +62 812-3456-7890</a></li>
                            <li><p className="text-sm text-brand-muted">Jakarta, Indonesia</p></li>
                        </ul>
                    </div>
                </div>
                <div className="mt-12 border-t border-brand-light pt-8 text-center">
                    <p className="text-sm text-brand-muted">&copy; 2024 DESGENERASI. All rights reserved.</p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;