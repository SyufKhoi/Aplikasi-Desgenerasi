
import React, { useState } from 'react';
import type { Page } from '../App';
import { ArrowLeftIcon, CloudArrowUpIcon, CheckCircleIcon } from '../components/icons';
import { pricingOptions } from '../data/mockData';

interface ToolsPageProps {
  onNavigate: (page: Page) => void;
  isBriefCompleted: boolean;
}

const ToolsPage: React.FC<ToolsPageProps> = ({ onNavigate, isBriefCompleted }) => {
  const [priceDetails, setPriceDetails] = useState({
      type: pricingOptions.types[0],
      pkg: pricingOptions.packages[0],
      addOns: new Map<string, number>(),
      total: pricingOptions.types[0].price + pricingOptions.packages[0].price
  });

  const handlePriceChange = (newDetails: any) => {
      const addOnsTotal = (Array.from(newDetails.addOns.values()) as number[]).reduce((total, val) => total + val, 0);
      const typePrice = Number(newDetails.type?.price || 0);
      const pkgPrice = Number(newDetails.pkg?.price || 0);
      const total = typePrice + pkgPrice + addOnsTotal;
      setPriceDetails({ ...newDetails, total });
  };
  
  return (
    <div className="bg-white min-h-full">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <button onClick={() => onNavigate('home')} className="flex items-center gap-2 text-sm font-medium text-brand-muted hover:text-brand-dark mb-8 transition-colors">
          <ArrowLeftIcon className="w-4 h-4" />
          Kembali ke Beranda
        </button>
        
        <div className="text-center max-w-3xl mx-auto">
            <h1 className="text-4xl md:text-5xl font-bold text-brand-dark leading-tight">Mulai Proyek Baru</h1>
            <p className="mt-4 text-lg text-brand-muted">Ikuti langkah-langkah berikut untuk mendefinisikan proyek Anda sebelum memilih desainer yang tepat.</p>
        </div>

        <div className="mt-16 max-w-4xl mx-auto space-y-12">
            <Step title="Langkah 1: Hitung Estimasi Biaya" description="Pilih lingkup proyek Anda untuk mendapatkan perkiraan biaya.">
                <ProjectCalculator currentDetails={priceDetails} onPriceChange={handlePriceChange} />
            </Step>
            
            <Step title="Langkah 2: Tulis Brief Proyek Otomatis" description="Berikan detail yang jelas agar desainer memahami visi Anda.">
                {isBriefCompleted ? (
                    <div className="text-center p-8 bg-green-50 border border-green-200 rounded-lg">
                        <CheckCircleIcon className="w-12 h-12 text-green-500 mx-auto" />
                        <h3 className="mt-4 text-lg font-bold text-green-800">Brief Proyek Telah Disimpan</h3>
                        <p className="mt-1 text-green-700">Anda dapat melanjutkan ke langkah berikutnya.</p>
                        <button onClick={() => onNavigate('briefTemplate')} className="mt-4 text-sm font-semibold text-brand-dark hover:underline">
                            Edit Brief
                        </button>
                    </div>
                ) : (
                    <div className="text-center p-6">
                        <p className="text-brand-muted mb-6 max-w-lg mx-auto">Brief yang detail adalah kunci keberhasilan proyek. Kami akan memandu Anda mengisi semua informasi yang dibutuhkan desainer dalam formulir terstruktur.</p>
                        <button onClick={() => onNavigate('briefTemplate')} className="bg-brand-dark text-white px-8 py-3 font-semibold rounded-lg hover:bg-black/80 transition-transform hover:scale-105">
                            Mulai Isi Brief Rinci
                        </button>
                    </div>
                )}
            </Step>

            <Step title="Langkah 3: Lanjutkan" description="Setelah semua detail terisi, Anda bisa mulai mencari desainer yang paling cocok untuk proyek ini.">
                 <div className="bg-white border border-brand-light rounded-lg shadow-sm">
                    <div className="p-6">
                        <h3 className="text-lg font-bold">Ringkasan Proyek</h3>
                        <div className="mt-4 space-y-2 text-sm">
                             <div className="flex justify-between items-center">
                                <span className="text-brand-muted">Status Brief:</span>
                                {isBriefCompleted ? <span className="font-semibold flex items-center gap-2 text-green-700">Lengkap <CheckCircleIcon className="w-5 h-5 text-green-500" /></span> : <span className="text-brand-muted italic">Belum lengkap</span>}
                            </div>
                            <div className="flex justify-between items-center">
                                <span className="text-brand-muted">Estimasi Biaya:</span>
                                <span className="font-bold text-lg text-brand-dark">${priceDetails.total}</span>
                            </div>
                        </div>
                    </div>
                    <div className="p-6 bg-brand-extralight border-t">
                        <button 
                            onClick={() => onNavigate('browse')}
                            disabled={!isBriefCompleted}
                            className="w-full bg-brand-accent text-white p-3 font-bold rounded-lg hover:bg-brand-accent/90 transition-colors disabled:bg-brand-muted disabled:cursor-not-allowed"
                        >
                            Cari Desainer untuk Proyek Ini
                        </button>
                    </div>
                 </div>
            </Step>
        </div>
      </div>
    </div>
  );
};

const Step: React.FC<{ title: string, description: string, children: React.ReactNode }> = ({ title, description, children }) => (
    <div className="border border-brand-light rounded-lg shadow-sm">
        <div className="p-6 border-b">
            <h2 className="text-2xl font-bold text-brand-dark">{title}</h2>
            <p className="text-brand-muted mt-1">{description}</p>
        </div>
        <div className="p-6 bg-brand-extralight/30">
            {children}
        </div>
    </div>
);

// --- Child Components ---

const ProjectCalculator: React.FC<{currentDetails: any, onPriceChange: (details: any) => void}> = ({currentDetails, onPriceChange}) => {
    const handleTypeSelect = (type: any) => onPriceChange({...currentDetails, type});
    const handlePackageSelect = (pkg: any) => onPriceChange({...currentDetails, pkg});
    const handleAddOnToggle = (addOn: any) => {
        const newAddOns = new Map(currentDetails.addOns);
        if (newAddOns.has(addOn.name)) {
            newAddOns.delete(addOn.name);
        } else {
            newAddOns.set(addOn.name, addOn.price);
        }
        onPriceChange({...currentDetails, addOns: newAddOns});
    }
    
    return (
        <div className="space-y-6">
            <OptionGroup title="Pilih Tipe Proyek">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                    {pricingOptions.types.map(opt => <OptionCard key={opt.name} title={opt.name} description={opt.description} price={opt.price} isSelected={currentDetails.type.name === opt.name} onSelect={() => handleTypeSelect(opt)} />)}
                </div>
            </OptionGroup>
             <OptionGroup title="Pilih Paket Layanan">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                    {pricingOptions.packages.map(opt => <OptionCard key={opt.name} title={opt.name} description={opt.description} price={opt.price} isSelected={currentDetails.pkg.name === opt.name} onSelect={() => handlePackageSelect(opt)} />)}
                </div>
            </OptionGroup>
             <OptionGroup title="Pilih Tambahan (Opsional)">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    {pricingOptions.addOns.map(opt => <AddOnCheckbox key={opt.name} label={opt.name} description={opt.description} price={opt.price} isChecked={currentDetails.addOns.has(opt.name)} onToggle={() => handleAddOnToggle(opt)} />)}
                </div>
            </OptionGroup>
        </div>
    );
}

const OptionGroup: React.FC<{title: string, children: React.ReactNode}> = ({title, children}) => (
    <div><h3 className="text-lg font-semibold mb-3">{title}</h3>{children}</div>
);

const OptionCard: React.FC<{title: string, description: string, price: number, isSelected: boolean, onSelect: () => void}> = ({ title, description, price, isSelected, onSelect }) => (
    <button onClick={onSelect} className={`p-4 border-2 rounded-lg text-left transition-all bg-white ${isSelected ? 'border-brand-dark bg-brand-dark/5' : 'border-brand-light hover:border-brand-muted/50'}`}>
        <h4 className="font-bold">{title}</h4>
        <p className="text-xs text-brand-muted mt-1">{description}</p>
        <p className="font-bold text-lg mt-2">+${price}</p>
    </button>
);

const AddOnCheckbox: React.FC<{label: string, description: string, price: number, isChecked: boolean, onToggle: () => void}> = ({ label, description, price, isChecked, onToggle }) => (
    <div onClick={onToggle} className={`p-3 border-2 rounded-lg flex items-start gap-3 cursor-pointer bg-white ${isChecked ? 'border-brand-dark bg-brand-dark/5' : 'border-brand-light hover:border-brand-muted/50'}`}>
       <input type="checkbox" checked={isChecked} readOnly className="h-5 w-5 accent-brand-dark mt-1" />
       <div className="flex-1"><h4 className="font-semibold">{label}</h4><p className="text-xs text-brand-muted">{description}</p></div>
       <p className="font-bold text-sm">+${price}</p>
    </div>
);

export default ToolsPage;
