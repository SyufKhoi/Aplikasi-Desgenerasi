
import React, { useState } from 'react';
import { ShieldCheckIcon, CheckCircleIcon } from './icons';
import type { Project } from '../types';

interface ProjectDetailsTabProps {
    project: Project;
}

const ProjectDetailsTab: React.FC<ProjectDetailsTabProps> = ({ project }) => {
    const [paymentReleased, setPaymentReleased] = useState(false);

    return (
        <div className="flex-grow overflow-y-auto p-6 md:p-8 bg-gray-50">
            <div className="max-w-2xl mx-auto">
                 <div className="bg-white border border-brand-light rounded-lg shadow-sm p-6">
                    <h3 className="font-bold text-lg flex items-center gap-2"><ShieldCheckIcon className="w-6 h-6 text-brand-accent" /> Status Pembayaran Aman</h3>
                    <div className="mt-6 space-y-4">
                        <div className="flex items-center gap-3">
                            <CheckCircleIcon className="w-7 h-7 text-green-500 flex-shrink-0" />
                            <div>
                                <p className="font-semibold">Dana Disimpan (Escrow)</p>
                                <p className="text-xs text-brand-muted">${project.price} telah dibayarkan.</p>
                            </div>
                        </div>
                        <div className="w-px h-6 bg-brand-light ml-3.5"></div>
                        <div className="flex items-center gap-3">
                            <div className={`w-7 h-7 rounded-full flex items-center justify-center flex-shrink-0 ${paymentReleased ? 'bg-green-500' : 'bg-brand-dark'} text-white font-bold`}>
                                {paymentReleased ? <CheckCircleIcon className="w-5 h-5"/> : '2'}
                            </div>
                            <div>
                                <p className="font-semibold">Persetujuan & Pelepasan Dana</p>
                                <p className="text-xs text-brand-muted">{paymentReleased ? 'Anda telah menyetujui pekerjaan.' : 'Tinjau hasil kerja desainer.'}</p>
                            </div>
                        </div>
                    </div>
                    <button 
                        onClick={() => setPaymentReleased(true)} 
                        disabled={paymentReleased} 
                        className={`w-full mt-6 p-3 rounded-lg font-bold transition-colors ${paymentReleased ? 'bg-green-100 text-green-700' : 'bg-brand-dark text-white hover:bg-black/80'}`}
                    >
                        {paymentReleased ? 'Pembayaran Telah Dilepaskan' : 'Setujui & Lepaskan Pembayaran'}
                    </button>
                 </div>
            </div>
        </div>
    );
}

export default ProjectDetailsTab;
