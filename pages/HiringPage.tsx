
import React, { useState, useEffect } from 'react';
import type { Page } from '../App';
import { designers, pricingOptions } from '../data/mockData';
import { ArrowLeftIcon, CloudArrowUpIcon, ChatBubbleLeftRightIcon, WrenchScrewdriverIcon, ShieldCheckIcon, CreditCardIcon, LockClosedIcon, BuildingStorefrontIcon, WalletIcon, CheckCircleIcon } from '../components/icons';

interface HiringPageProps {
  onNavigate: (page: Page) => void;
}

// For demo purposes, we'll always show the profile for the first designer.
const designer = designers[0];

type ToolTab = 'Kalkulator' | 'Brief' | 'Chat';
type PaymentMethod = 'Credit Card' | 'Virtual Account' | 'E-Wallet';

const HiringPage: React.FC<HiringPageProps> = ({ onNavigate }) => {
    const [activeTab, setActiveTab] = useState<ToolTab>('Kalkulator');
    const [activePaymentMethod, setActivePaymentMethod] = useState<PaymentMethod>('Credit Card');
    const [priceDetails, setPriceDetails] = useState({
        type: pricingOptions.types[0],
        pkg: pricingOptions.packages[0],
        addOns: new Map<string, number>(),
        total: pricingOptions.types[0].price + pricingOptions.packages[0].price
    });
    
    // Payment form state
    const [cardName, setCardName] = useState('');
    const [cardNumber, setCardNumber] = useState('');
    const [cardExpiry, setCardExpiry] = useState('');
    const [cardCVC, setCardCVC] = useState('');
    const [isPaymentGuideOpen, setIsPaymentGuideOpen] = useState(false);

    const isFormValid = cardName && cardNumber && cardExpiry && cardCVC;

    const handlePriceChange = (newDetails: any) => {
        // FIX: Correctly calculate addOnsTotal by ensuring the array from addOns.values() is treated as an array of numbers.
        // This prevents a TypeScript error where the `+` operator is used on `number` and `unknown` types.
        const addOnsTotal = (Array.from(newDetails.addOns.values()) as number[]).reduce((total, val) => total + val, 0);
        
        const typePrice = Number(newDetails.type?.price || 0);
        const pkgPrice = Number(newDetails.pkg?.price || 0);
        const total = typePrice + pkgPrice + addOnsTotal;
        setPriceDetails({ ...newDetails, total });
    };

    const renderToolContent = () => {
        switch(activeTab) {
            case 'Kalkulator': return <ProjectCalculator currentDetails={priceDetails} onPriceChange={handlePriceChange} />;
            case 'Brief': return <InteractiveBriefForm />;
            case 'Chat': return <InteractiveChat />;
            default: return null;
        }
    }
    
    const renderPaymentContent = () => {
        switch(activePaymentMethod) {
            case 'Virtual Account':
                return (
                    <div className="text-center bg-brand-extralight p-4 rounded-lg">
                        <p className="text-sm">Nomor Virtual Account</p>
                        <p className="text-xl font-bold tracking-widest my-2">8808 1234 5678 9012</p>
                        <p className="text-xs text-brand-muted">Lakukan pembayaran sebelum 24 jam.</p>
                    </div>
                );
            case 'E-Wallet':
                return (
                     <div className="text-center bg-brand-extralight p-4 rounded-lg flex flex-col items-center">
                        <p className="text-sm mb-2">Scan QR Code dengan E-Wallet Anda</p>
                        <svg className="w-32 h-32" viewBox="0 0 24 24" fill="currentColor"><path d="M4 4h6v6H4V4zm2 2v2h2V6H6zM4 14h6v6H4v-6zm2 2v2h2v-2H6zM14 4h6v6h-6V4zm2 2v2h2V6h-2zM14 14h6v6h-6v-6zm2 2v2h2v-2h-2z"/></svg>
                    </div>
                )
            case 'Credit Card':
            default:
                 return (
                     <div className="space-y-3">
                        <input type="text" placeholder="Nama pada Kartu" value={cardName} onChange={e => setCardName(e.target.value)} className="w-full p-2 border rounded-md" />
                        <div className="relative">
                            <input type="text" placeholder="Nomor Kartu" value={cardNumber} onChange={e => setCardNumber(e.target.value)} className="w-full p-2 border rounded-md pr-10" />
                            <CreditCardIcon className="w-5 h-5 absolute right-3 top-1/2 -translate-y-1/2 text-brand-muted" />
                        </div>
                        <div className="grid grid-cols-2 gap-3">
                            <input type="text" placeholder="MM / YY" value={cardExpiry} onChange={e => setCardExpiry(e.target.value)} className="w-full p-2 border rounded-md" />
                            <input type="text" placeholder="CVC" value={cardCVC} onChange={e => setCardCVC(e.target.value)} className="w-full p-2 border rounded-md" />
                        </div>
                     </div>
                );
        }
    }

  return (
    <div className="bg-white min-h-full">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <button onClick={() => onNavigate('designerProfile')} className="flex items-center gap-2 text-sm font-medium text-brand-muted hover:text-brand-dark mb-8 transition-colors">
          <ArrowLeftIcon className="w-4 h-4" />
          Kembali ke Profil Desainer
        </button>
        
        <div className="text-center max-w-3xl mx-auto">
            <h1 className="text-4xl md:text-5xl font-bold text-brand-dark leading-tight">Mulai Proyek dengan {designer.name}</h1>
            <p className="mt-4 text-lg text-brand-muted">Selesaikan detail, lakukan pembayaran aman, dan mulai kolaborasi Anda di satu tempat.</p>
        </div>

        <div className="mt-12 grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
          <div className="lg:col-span-2 bg-white border border-brand-light rounded-lg shadow-sm">
            <div className="border-b border-brand-light">
                <div className="flex items-center justify-start gap-1 p-2">
                    <ToolTabButton tabName="Kalkulator" icon={<WrenchScrewdriverIcon className="w-5 h-5"/>} activeTab={activeTab} onClick={setActiveTab} />
                    <ToolTabButton tabName="Brief" icon={<ShieldCheckIcon className="w-5 h-5"/>} activeTab={activeTab} onClick={setActiveTab} />
                    <ToolTabButton tabName="Chat" icon={<ChatBubbleLeftRightIcon className="w-5 h-5"/>} activeTab={activeTab} onClick={setActiveTab} />
                </div>
            </div>
            <div className="p-4">
                {renderToolContent()}
            </div>
          </div>

          <div className="lg:col-span-1 bg-white border border-brand-light rounded-lg shadow-sm">
            <div className="p-6 border-b"><h3 className="text-xl font-bold">Pembayaran Aman & Detail Proyek</h3></div>
            <div className="p-6 space-y-4">
                <div className="space-y-2 text-sm">
                    <div className="flex justify-between"><span className="text-brand-muted">{priceDetails.type.name}</span><span>${priceDetails.type.price}</span></div>
                    <div className="flex justify-between"><span className="text-brand-muted">Paket {priceDetails.pkg.name}</span><span>${priceDetails.pkg.price}</span></div>
                    {Array.from(priceDetails.addOns.entries()).map(([name, price]) => (
                         <div key={name} className="flex justify-between"><span className="text-brand-muted">{name}</span><span>${price}</span></div>
                    ))}
                </div>
                <div className="flex justify-between items-center border-t pt-4">
                    <h4 className="font-semibold">Total Pembayaran (Escrow)</h4>
                    <p className="text-2xl font-bold text-brand-dark">${priceDetails.total}</p>
                </div>
                <div className="pt-4 border-t">
                     <h4 className="font-semibold text-sm mb-3">Pilih Metode Pembayaran</h4>
                     <div className="flex border border-brand-light rounded-lg p-1">
                        <PaymentMethodButton icon={<CreditCardIcon className="w-5 h-5"/>} method="Credit Card" active={activePaymentMethod} onClick={setActivePaymentMethod} />
                        <PaymentMethodButton icon={<BuildingStorefrontIcon className="w-5 h-5"/>} method="Virtual Account" active={activePaymentMethod} onClick={setActivePaymentMethod} />
                        <PaymentMethodButton icon={<WalletIcon className="w-5 h-5"/>} method="E-Wallet" active={activePaymentMethod} onClick={setActivePaymentMethod} />
                     </div>
                     <div className="mt-4">{renderPaymentContent()}</div>
                     <button onClick={() => setIsPaymentGuideOpen(true)} className="text-xs text-brand-accent hover:underline text-center w-full mt-2">Bagaimana cara kerjanya?</button>
                </div>
            </div>
            <div className="p-6 bg-brand-extralight border-t">
                 <button disabled={!isFormValid && activePaymentMethod === 'Credit Card'} onClick={() => onNavigate('projectDetail')} className={`w-full p-3 rounded-lg font-bold transition-colors flex items-center justify-center gap-2 ${(!isFormValid && activePaymentMethod === 'Credit Card') ? 'bg-brand-light text-brand-muted cursor-not-allowed' : 'bg-brand-dark text-white hover:bg-black/80'}`}>
                   <LockClosedIcon className="w-5 h-5" /> Bayar & Kirim Brief
                </button>
            </div>
          </div>
        </div>
      </div>
      {isPaymentGuideOpen && <PaymentGuideModal onClose={() => setIsPaymentGuideOpen(false)} />}
    </div>
  );
};


const ToolTabButton: React.FC<{tabName: any, icon: React.ReactNode, activeTab: any, onClick: (tab: any) => void}> = ({ tabName, icon, activeTab, onClick}) => (
    <button onClick={() => onClick(tabName)} className={`flex items-center gap-2 px-4 py-2 text-sm font-semibold rounded-md transition-colors ${activeTab === tabName ? 'bg-brand-extralight text-brand-dark' : 'text-brand-muted hover:bg-brand-extralight/50'}`}>
        {icon}
        <span>{tabName}</span>
    </button>
);

const PaymentMethodButton: React.FC<{icon: React.ReactNode, method: PaymentMethod, active: PaymentMethod, onClick: (method: PaymentMethod) => void}> = ({icon, method, active, onClick}) => (
    <button onClick={() => onClick(method)} className={`flex-1 flex items-center justify-center gap-2 py-2 rounded-md text-sm font-semibold transition-colors ${active === method ? 'bg-brand-dark text-white' : 'text-brand-muted hover:bg-brand-extralight'}`}>
        {icon}
        <span>{method}</span>
    </button>
);


const ProjectCalculator: React.FC<{currentDetails: any, onPriceChange: (details: any) => void}> = ({currentDetails, onPriceChange}) => {
    
    const handleTypeSelect = (type: any) => {
        onPriceChange({...currentDetails, type});
    }

    const handlePackageSelect = (pkg: any) => {
        onPriceChange({...currentDetails, pkg});
    }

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
            <div className="bg-brand-extralight p-4 rounded-lg text-center">
                <p className="font-semibold text-brand-muted tracking-widest text-sm">TOTAL ESTIMASI</p>
                <p className="text-5xl font-bold text-brand-dark mt-1">${currentDetails.total}</p>
            </div>
            
            <OptionGroup title="1. Pilih Tipe Proyek">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                    {pricingOptions.types.map(opt => <OptionCard key={opt.name} title={opt.name} description={opt.description} price={opt.price} isSelected={currentDetails.type.name === opt.name} onSelect={() => handleTypeSelect(opt)} />)}
                </div>
            </OptionGroup>
             <OptionGroup title="2. Pilih Paket Layanan">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                    {pricingOptions.packages.map(opt => <OptionCard key={opt.name} title={opt.name} description={opt.description} price={opt.price} isSelected={currentDetails.pkg.name === opt.name} onSelect={() => handlePackageSelect(opt)} />)}
                </div>
            </OptionGroup>
             <OptionGroup title="3. Pilih Tambahan (Opsional)">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    {pricingOptions.addOns.map(opt => <AddOnCheckbox key={opt.name} label={opt.name} description={opt.description} price={opt.price} isChecked={currentDetails.addOns.has(opt.name)} onToggle={() => handleAddOnToggle(opt)} />)}
                </div>
            </OptionGroup>
        </div>
    )
}

const OptionGroup: React.FC<{title: string, children: React.ReactNode}> = ({title, children}) => (
    <div>
        <h3 className="text-lg font-bold mb-3">{title}</h3>
        {children}
    </div>
);

const OptionCard: React.FC<{title: string, description: string, price: number, isSelected: boolean, onSelect: () => void}> = ({ title, description, price, isSelected, onSelect }) => (
    <button onClick={onSelect} className={`p-4 border-2 rounded-lg text-left transition-all ${isSelected ? 'border-brand-dark bg-brand-dark/5' : 'border-brand-light hover:border-brand-muted/50'}`}>
        <h4 className="font-bold">{title}</h4>
        <p className="text-xs text-brand-muted mt-1">{description}</p>
        <p className="font-bold text-lg mt-2">+${price}</p>
    </button>
);

const AddOnCheckbox: React.FC<{label: string, description: string, price: number, isChecked: boolean, onToggle: () => void}> = ({ label, description, price, isChecked, onToggle }) => (
    <div onClick={onToggle} className={`p-3 border-2 rounded-lg flex items-start gap-3 cursor-pointer ${isChecked ? 'border-brand-dark bg-brand-dark/5' : 'border-brand-light hover:border-brand-muted/50'}`}>
       <input type="checkbox" checked={isChecked} onChange={onToggle} className="h-5 w-5 accent-brand-dark mt-1" />
       <div className="flex-1">
            <h4 className="font-semibold">{label}</h4>
            <p className="text-xs text-brand-muted">{description}</p>
       </div>
       <p className="font-bold text-sm">+${price}</p>
    </div>
)

const InteractiveChat: React.FC = () => (
    <div className="text-center text-brand-muted py-12">Fitur chat tersedia setelah proyek dimulai.</div>
);
const InteractiveBriefForm: React.FC = () => (
    <div className="text-center text-brand-muted py-12">Formulir brief akan dikirim bersamaan dengan pembayaran.</div>
);

const PaymentGuideModal: React.FC<{onClose: () => void}> = ({onClose}) => (
    <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
        <div className="bg-white rounded-lg shadow-xl w-full max-w-lg max-h-[90vh] flex flex-col">
            <div className="p-6 border-b flex justify-between items-center">
                <h2 className="text-xl font-bold">Panduan Pembayaran Aman</h2>
                <button onClick={onClose} className="text-brand-muted hover:text-brand-dark text-2xl">&times;</button>
            </div>
            <div className="p-6 overflow-y-auto space-y-4 text-sm">
                <p>Kami menggunakan sistem <strong>Escrow</strong> untuk menjamin keamanan dana Anda. Pembayaran Anda akan ditahan oleh DESGENERASI dan baru akan diteruskan ke desainer setelah Anda menyetujui hasil akhir proyek.</p>
                <div>
                    <h3 className="font-bold mb-2">Cara Kerja:</h3>
                    <ol className="list-decimal list-inside space-y-1 text-brand-muted">
                        <li>Anda melakukan pembayaran melalui metode yang dipilih.</li>
                        <li>Dana Anda disimpan dengan aman oleh sistem kami (Escrow).</li>
                        <li>Desainer memulai pekerjaan setelah pembayaran terkonfirmasi.</li>
                        <li>Setelah pekerjaan selesai dan Anda puas, Anda memberikan persetujuan.</li>
                        <li>Kami melepaskan dana ke desainer. Selesai!</li>
                    </ol>
                </div>
            </div>
        </div>
    </div>
)

export default HiringPage;