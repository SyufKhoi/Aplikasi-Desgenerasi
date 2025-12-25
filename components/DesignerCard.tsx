
import React from 'react';
import type { Designer } from '../types';
import type { Page } from '../App';
import { StarIcon, CheckCircleIcon } from './icons';

interface DesignerCardProps {
    designer: Designer;
    onNavigate: (page: Page) => void;
}

const DesignerCard: React.FC<DesignerCardProps> = ({ designer, onNavigate }) => {
    return (
        <button onClick={() => onNavigate('designerProfile')} className="w-full text-left border border-brand-light rounded-lg overflow-hidden group transition-all hover:shadow-xl hover:-translate-y-1 bg-white">
            <div className="h-40 bg-brand-extralight flex items-center justify-center overflow-hidden">
                <img src={designer.avatarUrl} alt={designer.name} className="w-24 h-24 rounded-full border-4 border-white shadow-md transition-transform group-hover:scale-105" />
            </div>
            <div className="p-4 text-center">
                <h3 className="font-bold text-lg text-brand-dark flex items-center justify-center gap-2">
                    {designer.name}
                    {designer.isVerified && <CheckCircleIcon className="w-5 h-5 text-green-500" title="Terverifikasi" />}
                </h3>
                <p className="text-sm text-brand-muted mt-1">{designer.specialty}</p>
                <div className="mt-3 flex items-center justify-center gap-1">
                    <StarIcon className="w-5 h-5" />
                    <span className="font-bold text-brand-dark">{designer.rating.toFixed(1)}</span>
                    <span className="text-sm text-brand-muted">({designer.reviews} reviews)</span>
                </div>
                 <div className="mt-4 flex flex-wrap gap-2 justify-center">
                    {designer.skills.slice(0, 3).map(skill => (
                        <span key={skill} className="text-xs bg-brand-extralight text-brand-muted px-2 py-1 rounded-full">{skill}</span>
                    ))}
                </div>
            </div>
            <div className="p-4 border-t border-brand-light bg-brand-extralight text-center">
                <p className="text-sm text-brand-muted">Mulai dari <span className="font-bold text-brand-dark">${designer.rate}/jam</span></p>
            </div>
        </button>
    );
};

export default DesignerCard;
