
import React, { useState } from 'react';
import type { Page } from '../App';
import { ArrowLeftIcon, CloudArrowUpIcon } from '../components/icons';
import { briefingOptions, filterOptions } from '../data/mockData';

interface BriefTemplatePageProps {
  onNavigate: (page: Page) => void;
  onCompleteBrief: () => void;
}

const BriefTemplatePage: React.FC<BriefTemplatePageProps> = ({ onNavigate, onCompleteBrief }) => {
    const [briefData, setBriefData] = useState({
        projectName: '',
        projectSummary: '',
        brandDescription: '',
        brandValues: '',
        targetAudience: '',
        projectGoals: new Set<string>(),
        successMetrics: '',
        deliverables: new Set<string>(),
        visualStyle: new Set<string>(),
        toneOfVoice: new Set<string>(),
        colorPreferences: '',
        likes: '',
        dislikes: '',
        competitors: '',
        requiredText: '',
        fileName: null as string | null,
    });

    const handleInputChange = (field: keyof typeof briefData, value: string) => {
        setBriefData(prev => ({ ...prev, [field]: value }));
    };

    const createToggleHandler = (field: keyof typeof briefData) => (item: string) => {
        setBriefData(prev => {
            const newSet = new Set(prev[field] as Set<string>);
            if (newSet.has(item)) {
                newSet.delete(item);
            } else {
                newSet.add(item);
            }
            return { ...prev, [field]: newSet };
        });
    };

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files.length > 0) {
            setBriefData(prev => ({ ...prev, fileName: e.target.files![0].name }));
        }
    };

    const handleSaveAndReturn = () => {
        // Here you would typically save the briefData to a state management solution or API
        console.log("Brief Data Saved:", briefData);
        onCompleteBrief();
        onNavigate('tools');
    };

    return (
        <div className="bg-white min-h-full">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
                <button onClick={() => onNavigate('tools')} className="flex items-center gap-2 text-sm font-medium text-brand-muted hover:text-brand-dark mb-8 transition-colors">
                    <ArrowLeftIcon className="w-4 h-4" />
                    Kembali ke Alur Proyek
                </button>

                <div className="text-center max-w-3xl mx-auto">
                    <h1 className="text-4xl md:text-5xl font-bold text-brand-dark leading-tight">Formulir Brief Proyek Rinci</h1>
                    <p className="mt-4 text-lg text-brand-muted">Semakin lengkap informasi yang Anda berikan, semakin baik hasil yang akan Anda dapatkan dari desainer.</p>
                </div>

                <div className="mt-12 max-w-4xl mx-auto space-y-8">
                    <BriefSection title="Informasi Proyek Dasar">
                        <InputField label="Nama Proyek*" placeholder="Contoh: Desain Logo & Brand Identity untuk Kopi Senja" value={briefData.projectName} onChange={e => handleInputChange('projectName', e.target.value)} />
                        <TextareaField label="Ringkasan Singkat Proyek*" placeholder="Jelaskan dalam 1-2 kalimat tentang apa yang Anda butuhkan." value={briefData.projectSummary} onChange={e => handleInputChange('projectSummary', e.target.value)} />
                    </BriefSection>
                    
                    <BriefSection title="Tentang Perusahaan / Brand Anda">
                        <TextareaField label="Deskripsi Perusahaan/Produk*" placeholder="Ceritakan tentang apa yang Anda lakukan, sejarah singkat, dan apa yang membuat Anda unik." value={briefData.brandDescription} onChange={e => handleInputChange('brandDescription', e.target.value)} />
                        <TextareaField label="Nilai-nilai Brand Anda*" placeholder="Sebutkan 3-5 kata yang paling mewakili brand Anda (misal: modern, terpercaya, ramah lingkungan)." value={briefData.brandValues} onChange={e => handleInputChange('brandValues', e.target.value)} />
                        <TextareaField label="Target Audiens*" placeholder="Jelaskan sedetail mungkin siapa target pasar Anda (usia, gender, lokasi, minat, gaya hidup)." value={briefData.targetAudience} onChange={e => handleInputChange('targetAudience', e.target.value)} />
                    </BriefSection>

                    <BriefSection title="Tujuan & Sasaran Proyek">
                        <MultiSelectGroup label="Apa tujuan utama dari proyek ini?*" options={briefingOptions.projectGoals} selected={briefData.projectGoals} onToggle={createToggleHandler('projectGoals')} />
                        <TextareaField label="Bagaimana Anda mengukur keberhasilan proyek ini?" placeholder="Contoh: Peningkatan engagement di media sosial sebesar 20%, peningkatan konversi penjualan di website." value={briefData.successMetrics} onChange={e => handleInputChange('successMetrics', e.target.value)} />
                    </BriefSection>
                    
                    <BriefSection title="Lingkup & Hasil Akhir (Deliverables)">
                         <MultiSelectGroup label="Apa saja hasil akhir (file) yang Anda butuhkan?*" options={briefingOptions.deliverables} selected={briefData.deliverables} onToggle={createToggleHandler('deliverables')} />
                    </BriefSection>

                    <BriefSection title="Gaya Visual & Nuansa">
                        <MultiSelectGroup label="Pilih kata kunci yang paling mewakili gaya visual yang Anda inginkan:" options={filterOptions.styles} selected={briefData.visualStyle} onToggle={createToggleHandler('visualStyle')} />
                        <MultiSelectGroup label="Pilih nuansa (tone of voice) brand Anda:" options={briefingOptions.toneOfVoice} selected={briefData.toneOfVoice} onToggle={createToggleHandler('toneOfVoice')} />
                        <InputField label="Preferensi Warna (Opsional)" placeholder="Contoh: Warna bumi, cerah & berani, atau kode hex #4F46E5" value={briefData.colorPreferences} onChange={e => handleInputChange('colorPreferences', e.target.value)} />
                    </BriefSection>
                    
                     <BriefSection title="Referensi & Konten">
                        <TextareaField label="Desain yang Disukai (Referensi)" placeholder="Sertakan link ke 2-3 desain yang Anda sukai (bisa dari website, Dribbble, Pinterest, dll.) dan jelaskan apa yang Anda sukai darinya." value={briefData.likes} onChange={e => handleInputChange('likes', e.target.value)} />
                        <TextareaField label="Desain yang Dihindari" placeholder="Apakah ada warna, gaya, atau elemen tertentu yang tidak Anda sukai?" value={briefData.dislikes} onChange={e => handleInputChange('dislikes', e.target.value)} />
                        <TextareaField label="Kompetitor Utama" placeholder="Sebutkan 2-3 kompetitor utama Anda dan sertakan link ke website mereka." value={briefData.competitors} onChange={e => handleInputChange('competitors', e.target.value)} />
                        <TextareaField label="Informasi/Teks Wajib" placeholder="Tuliskan semua teks yang harus ada pada desain (nama brand, slogan, kontak, alamat website, dll.)" value={briefData.requiredText} onChange={e => handleInputChange('requiredText', e.target.value)} />
                        <div>
                            <label className="font-semibold text-sm text-brand-dark">Lampiran Aset (Opsional)</label>
                            <label htmlFor="file-upload" className="mt-2 w-full p-8 border-2 border-dashed border-brand-light rounded-md text-center text-brand-muted cursor-pointer hover:border-brand-dark hover:text-brand-dark transition-colors flex flex-col items-center justify-center">
                                <CloudArrowUpIcon className="w-8 h-8 mb-2" />
                                {briefData.fileName ? <span className="text-brand-dark">File terpilih: {briefData.fileName}</span> : <span>Klik untuk mengunggah aset (logo lama, foto, moodboard)</span>}
                            </label>
                            <input id="file-upload" type="file" className="hidden" onChange={handleFileChange} />
                        </div>
                    </BriefSection>

                    <div className="text-center pt-6">
                        <p className="text-xs text-brand-muted mb-4">* Wajib diisi untuk melanjutkan.</p>
                        <button onClick={handleSaveAndReturn} className="bg-brand-accent text-white px-10 py-4 font-bold rounded-lg hover:bg-brand-accent/90 transition-all transform hover:scale-105">
                            Simpan Brief & Kembali
                        </button>
                    </div>

                </div>
            </div>
        </div>
    );
};

// Helper components for the form
const BriefSection: React.FC<{title: string, children: React.ReactNode}> = ({title, children}) => (
    <div className="bg-white border border-brand-light rounded-lg shadow-sm">
        <h3 className="text-xl font-bold p-6 border-b">{title}</h3>
        <div className="p-6 space-y-6">{children}</div>
    </div>
);

const InputField: React.FC<{label: string, placeholder: string, value: string, onChange: (e: React.ChangeEvent<HTMLInputElement>) => void}> = ({ label, placeholder, value, onChange }) => (
    <div>
        <label className="font-semibold text-sm text-brand-dark block mb-2">{label}</label>
        <input type="text" placeholder={placeholder} value={value} onChange={onChange} className="w-full p-3 border rounded-md bg-white focus:ring-2 focus:ring-brand-dark/20 outline-none" />
    </div>
);

const TextareaField: React.FC<{label: string, placeholder: string, value: string, onChange: (e: React.ChangeEvent<HTMLTextAreaElement>) => void}> = ({ label, placeholder, value, onChange }) => (
    <div>
        <label className="font-semibold text-sm text-brand-dark block mb-2">{label}</label>
        <textarea placeholder={placeholder} value={value} onChange={onChange} className="w-full p-3 border rounded-md bg-white h-28 focus:ring-2 focus:ring-brand-dark/20 outline-none"></textarea>
    </div>
);

const MultiSelectGroup: React.FC<{label: string, options: string[], selected: Set<string>, onToggle: (option: string) => void}> = ({ label, options, selected, onToggle }) => (
    <div>
        <label className="font-semibold text-sm text-brand-dark block mb-3">{label}</label>
        <div className="flex flex-wrap gap-2">
            {options.map(option => {
                const isSelected = selected.has(option);
                return (
                    <button key={option} type="button" onClick={() => onToggle(option)} className={`px-3 py-1.5 text-sm rounded-full border-2 ${isSelected ? 'bg-brand-dark text-white border-brand-dark' : 'bg-white text-brand-muted border-brand-light hover:border-brand-dark'}`}>
                        {option}
                    </button>
                )
            })}
        </div>
    </div>
);


export default BriefTemplatePage;
