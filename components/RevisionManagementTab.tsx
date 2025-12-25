
import React, { useState, useEffect } from 'react';
import { revisionHistory } from '../data/mockData';
import type { RevisionHistoryItem } from '../types';
import RevisionCanvas from './RevisionCanvas';
import { CheckCircleIcon } from './icons';

const RevisionManagementTab: React.FC = () => {
    const [activeVersion, setActiveVersion] = useState<RevisionHistoryItem>(revisionHistory[0]);
    const [imageForCanvas, setImageForCanvas] = useState<HTMLImageElement | null>(null);

    useEffect(() => {
        const img = new Image();
        img.crossOrigin = "anonymous";
        img.onload = () => {
            setImageForCanvas(img);
        };
        img.src = activeVersion.imageUrl;
    }, [activeVersion]);

    return (
        <div className="flex-grow flex bg-gray-50 min-h-0">
            {/* Version History Sidebar */}
            <div className="w-1/4 border-r border-brand-light bg-white p-4 overflow-y-auto">
                <h3 className="font-bold text-lg">Riwayat Versi</h3>
                <div className="mt-4 space-y-2">
                    {revisionHistory.map((item) => (
                        <button
                            key={item.version}
                            onClick={() => setActiveVersion(item)}
                            className={`w-full text-left p-3 rounded-lg transition-colors ${activeVersion.version === item.version ? 'bg-brand-extralight' : 'hover:bg-brand-extralight/50'}`}
                        >
                            <div className="flex justify-between items-center">
                                <span className="font-semibold">Versi {item.version}</span>
                                <span className="text-xs text-brand-muted">{item.date}</span>
                            </div>
                        </button>
                    ))}
                </div>
            </div>

            {/* Main Content Area */}
            <div className="w-3/4 flex flex-col p-6 overflow-y-auto">
                <div className="flex-shrink-0">
                    <h2 className="text-2xl font-bold">Revisi Versi {activeVersion.version}</h2>
                    <p className="text-brand-muted">Diunggah pada {activeVersion.date}</p>
                </div>
                
                <div className="mt-6 bg-white border border-brand-light rounded-lg p-6 flex-shrink-0">
                    <h4 className="font-semibold text-brand-dark">Catatan Perubahan dari Desainer</h4>
                    <ul className="mt-3 space-y-2">
                        {activeVersion.notes.map((note, index) => (
                            <li key={index} className="flex items-start gap-2 text-sm text-brand-dark">
                                <CheckCircleIcon className="w-5 h-5 text-green-500 mt-0.5 flex-shrink-0" />
                                <span>{note}</span>
                            </li>
                        ))}
                    </ul>
                </div>

                <div className="mt-8 flex-grow flex flex-col">
                    <h4 className="font-semibold text-brand-dark mb-4">Kanvas Anotasi (Klik & Gambar pada Desain)</h4>
                    <div className="flex-grow flex items-center justify-center bg-white border border-brand-light rounded-lg p-4">
                       <RevisionCanvas initialImage={imageForCanvas} />
                    </div>
                </div>
            </div>
        </div>
    );
};

export default RevisionManagementTab;
