
import React from 'react';
import type { UserRole } from '../App';

interface LoginPageProps {
    onLogin: (role: UserRole) => void;
}

const LoginPage: React.FC<LoginPageProps> = ({ onLogin }) => {
    return (
        <div className="min-h-screen bg-brand-extralight flex flex-col items-center justify-center p-4">
             <div className="text-center mb-12">
                <h1 className="text-4xl font-bold uppercase tracking-widest text-brand-dark">
                    DESGENERASI
                </h1>
                <p className="text-brand-muted mt-2">Platform Kolaborasi Desainer Terpercaya</p>
            </div>

            <div className="w-full max-w-md bg-white rounded-xl shadow-2xl p-8 md:p-12">
                <h2 className="text-2xl font-bold text-center text-brand-dark">Selamat Datang!</h2>
                <p className="text-center text-brand-muted mt-2">Pilih peran Anda untuk melanjutkan.</p>
                
                <div className="mt-8 space-y-4">
                    <button 
                        onClick={() => onLogin('designer')}
                        className="w-full text-left p-6 border-2 border-brand-light rounded-lg flex items-center gap-6 hover:border-brand-dark hover:bg-brand-dark/5 transition-all duration-300 transform hover:-translate-y-1"
                    >
                        <div className="text-brand-accent bg-brand-accent/10 p-4 rounded-lg">
                             <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" /></svg>
                        </div>
                        <div>
                            <h3 className="font-bold text-lg text-brand-dark">Masuk sebagai Desainer</h3>
                            <p className="text-sm text-brand-muted">Kelola profil, proyek, dan tunjukkan karya Anda.</p>
                        </div>
                    </button>
                    
                     <button 
                        onClick={() => onLogin('user')}
                        className="w-full text-left p-6 border-2 border-brand-light rounded-lg flex items-center gap-6 hover:border-brand-dark hover:bg-brand-dark/5 transition-all duration-300 transform hover:-translate-y-1"
                    >
                         <div className="text-brand-accent bg-brand-accent/10 p-4 rounded-lg">
                           <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>
                        </div>
                        <div>
                            <h3 className="font-bold text-lg text-brand-dark">Masuk sebagai Klien</h3>
                            <p className="text-sm text-brand-muted">Temukan desainer berbakat untuk proyek Anda.</p>
                        </div>
                    </button>
                </div>
            </div>
             <p className="text-center text-brand-muted mt-12 text-sm">
                Belum punya akun? <a href="#" className="font-semibold text-brand-accent hover:underline">Daftar sekarang</a>
            </p>
        </div>
    );
};

export default LoginPage;
