
import React, { useState } from 'react';
import type { Page } from '../App';
import { CheckCircleIcon, LockClosedIcon, CreditCardIcon, ChatBubbleLeftRightIcon, ArrowLeftIcon, CloudArrowUpIcon, ShieldCheckIcon } from '../components/icons';

interface FeaturePageProps {
  feature: 'communication' | 'brief' | 'security';
  onNavigate: (page: Page) => void;
}

const FeatureHeader: React.FC<{title: string; description: string}> = ({title, description}) => (
    <div className="text-center max-w-3xl mx-auto">
        <h1 className="text-4xl md:text-5xl font-bold text-brand-dark leading-tight">{title}</h1>
        <p className="mt-4 text-lg text-brand-muted">{description}</p>
    </div>
);

const InteractiveBriefForm: React.FC = () => {
    const [projectName, setProjectName] = useState('');
    const [projectDesc, setProjectDesc] = useState('');
    const [fileName, setFileName] = useState<string | null>(null);

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if(e.target.files && e.target.files.length > 0) {
            setFileName(e.target.files[0].name);
        }
    }
    return (
        <div className="mt-12 max-w-2xl mx-auto bg-white border border-brand-light rounded-lg shadow-xl p-8 space-y-6">
            <h3 className="text-2xl font-bold text-center">Formulir Brief Proyek</h3>
            <div>
                <label className="font-semibold text-brand-dark">Nama Proyek</label>
                <input type="text" placeholder="Contoh: Desain Logo untuk Kopi Senja" value={projectName} onChange={e => setProjectName(e.target.value)} className="mt-2 w-full p-3 border rounded-md bg-white focus:ring-2 focus:ring-brand-dark/20 outline-none" />
            </div>
             <div>
                <label className="font-semibold text-brand-dark">Deskripsi Proyek</label>
                <textarea placeholder="Jelaskan secara rinci tentang proyek Anda..." value={projectDesc} onChange={e => setProjectDesc(e.target.value)} className="mt-2 w-full p-3 border rounded-md bg-white h-32 focus:ring-2 focus:ring-brand-dark/20 outline-none"></textarea>
            </div>
            <div>
                <label className="font-semibold text-brand-dark">Lampiran (Referensi, Aset, dll)</label>
                 <label htmlFor="file-upload" className="mt-2 w-full p-8 border-2 border-dashed border-brand-light rounded-md text-center text-brand-muted cursor-pointer hover:border-brand-dark hover:text-brand-dark transition-colors flex flex-col items-center justify-center">
                    <CloudArrowUpIcon className="w-8 h-8 mb-2" />
                    {fileName ? <span>File terpilih: {fileName}</span> : <span>Klik untuk mengunggah file</span>}
                </label>
                <input id="file-upload" type="file" className="hidden" onChange={handleFileChange} />
            </div>
             <button className="w-full bg-brand-dark text-white p-4 font-bold rounded-lg hover:bg-black/80 transition-colors">Kirim Brief</button>
        </div>
    );
};

const InteractiveChat: React.FC = () => {
    const [message, setMessage] = useState('');
    return (
        <div className="mt-12 max-w-4xl mx-auto bg-white border border-brand-light rounded-lg shadow-xl overflow-hidden">
            <div className="p-4 border-b bg-brand-extralight flex items-center gap-3">
                <img src="https://i.pravatar.cc/150?u=aria" alt="Aria Sentosa" className="w-10 h-10 rounded-full" />
                <div>
                    <h4 className="font-bold">Aria Sentosa</h4>
                    <p className="text-xs text-green-600">Online</p>
                </div>
            </div>
            <div className="p-6 space-y-4 h-96 overflow-y-auto bg-gray-50">
                <div className="flex justify-start"><div className="bg-brand-light p-3 rounded-lg max-w-sm">Halo! Saya sudah terima brief-nya. Ada beberapa pertanyaan awal sebelum saya mulai sketsa.</div></div>
                <div className="flex justify-end"><div className="bg-brand-dark text-white p-3 rounded-lg max-w-sm">Tentu, tanyakan saja.</div></div>
                 <div className="flex justify-start"><div className="bg-brand-light p-3 rounded-lg max-w-sm">Untuk palet warna, apakah ada preferensi khusus atau brand guidelines yang harus saya ikuti?</div></div>
            </div>
            <div className="p-4 border-t bg-white">
                <input type="text" placeholder="Ketik pesan Anda..." value={message} onChange={e => setMessage(e.target.value)} className="w-full px-4 py-2 border rounded-full focus:ring-2 focus:ring-brand-dark/20 outline-none" />
            </div>
        </div>
    )
};


const featureContent = {
    communication: {
        title: "Komunikasi Terpadu",
        description: "Ruang chat dengan notifikasi dan template informasi penting untuk menjaga kolaborasi tetap efisien.",
        content: <InteractiveChat />
    },
    brief: {
        title: "Brief Proyek Otomatis",
        description: "Formulir pesanan terstruktur untuk memastikan semua detail penting tersampaikan dengan jelas sejak awal.",
        content: <InteractiveBriefForm />
    },
    security: {
        title: "Sistem Verifikasi & Keamanan",
        description: "Jaminan keamanan, privasi, dan kualitas untuk setiap kolaborasi di platform kami.",
        content: (
            <div className="mt-16 max-w-4xl mx-auto">
                <div className="bg-white border border-brand-light rounded-lg shadow-lg p-8">
                    <div className="text-center">
                        <ShieldCheckIcon className="w-16 h-16 text-brand-accent mx-auto" />
                        <h3 className="text-2xl font-bold text-brand-dark mt-4">Pembayaran Aman dengan Sistem Escrow</h3>
                        <p className="mt-2 text-brand-muted">Dana Anda 100% aman. Kami menahan pembayaran Anda dan hanya melepaskannya kepada desainer setelah Anda puas dan menyetujui hasil akhir pekerjaan.</p>
                    </div>
                    <div className="mt-10 space-y-6">
                        <div className="flex items-center gap-4">
                            <div className="w-10 h-10 bg-brand-dark text-white rounded-full flex items-center justify-center font-bold flex-shrink-0">1</div>
                            <p>Klien melakukan pembayaran di muka. Dana disimpan dengan aman di sistem Escrow DESGENERASI.</p>
                        </div>
                         <div className="flex items-center gap-4">
                            <div className="w-10 h-10 bg-brand-dark text-white rounded-full flex items-center justify-center font-bold flex-shrink-0">2</div>
                            <p>Desainer mengerjakan proyek dan mengirimkan hasil karya sesuai kesepakatan.</p>
                        </div>
                         <div className="flex items-center gap-4">
                            <div className="w-10 h-10 bg-brand-dark text-white rounded-full flex items-center justify-center font-bold flex-shrink-0">3</div>
                            <p>Klien meninjau hasil karya. Jika puas, klien memberikan persetujuan untuk melepaskan dana.</p>
                        </div>
                         <div className="flex items-center gap-4">
                            <div className="w-10 h-10 bg-brand-dark text-white rounded-full flex items-center justify-center font-bold flex-shrink-0">4</div>
                            <p>Dana dilepaskan dari Escrow dan diteruskan ke desainer. Proyek selesai!</p>
                        </div>
                    </div>
                </div>
                 <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div className="bg-white border border-brand-light rounded-lg shadow-lg p-6">
                        <h4 className="font-bold text-lg flex items-center gap-2"><LockClosedIcon className="w-5 h-5" /> Privasi & Komunikasi</h4>
                        <p className="text-sm mt-2 text-brand-muted">Semua percakapan dan file yang dibagikan melalui platform kami dienkripsi secara end-to-end untuk melindungi kerahasiaan ide dan proyek Anda.</p>
                    </div>
                     <div className="bg-white border border-brand-light rounded-lg shadow-lg p-6">
                        <h4 className="font-bold text-lg flex items-center gap-2"><CheckCircleIcon className="w-5 h-5" /> Verifikasi Desainer</h4>
                        <p className="text-sm mt-2 text-brand-muted">Setiap desainer di platform kami telah melalui proses verifikasi identitas dan portofolio untuk menjamin kualitas dan keaslian karya.</p>
                    </div>
                </div>
            </div>
        )
    }
};


const FeaturePage: React.FC<FeaturePageProps> = ({ feature, onNavigate }) => {
    const currentFeature = featureContent[feature];

    return (
        <div className="bg-white">
            <div className="py-16 md:py-24 container mx-auto px-4 sm:px-6 lg:px-8">
                 <button onClick={() => onNavigate('home')} className="flex items-center gap-2 text-sm font-medium text-brand-muted hover:text-brand-dark mb-8 transition-colors">
                    <ArrowLeftIcon className="w-4 h-4" />
                    Kembali ke Beranda
                </button>
                <FeatureHeader title={currentFeature.title} description={currentFeature.description} />
                {currentFeature.content}

                <div className="mt-16 text-center">
                    <button onClick={() => onNavigate('browse')} className="bg-brand-accent text-white px-8 py-3 font-semibold rounded-lg hover:bg-brand-accent/90 transition-all transform hover:scale-105">
                        Cari Desainer Sekarang
                    </button>
                </div>
            </div>
        </div>
    );
};

export default FeaturePage;
