
import React from 'react';

interface FeatureHighlightCardProps {
    icon: React.ReactNode;
    title: string;
    description: string;
    onClick: () => void;
}

const FeatureHighlightCard: React.FC<FeatureHighlightCardProps> = ({ icon, title, description, onClick }) => {
    return (
        <button 
            onClick={onClick}
            className="group text-left p-8 border border-brand-light rounded-lg hover:shadow-2xl hover:border-brand-accent/50 hover:-translate-y-2 transition-all duration-300 bg-white"
        >
            <div className="text-brand-accent bg-brand-accent/10 w-16 h-16 rounded-lg flex items-center justify-center transition-colors duration-300 group-hover:bg-brand-accent group-hover:text-white">
                {icon}
            </div>
            <h3 className="mt-6 text-2xl font-bold text-brand-dark">{title}</h3>
            <p className="mt-2 text-brand-muted leading-relaxed">{description}</p>
        </button>
    );
};

export default FeatureHighlightCard;
