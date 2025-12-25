
import React, { useState, useEffect } from 'react';
import { designers, filterOptions } from '../data/mockData';
import type { Designer } from '../types';
import type { Page } from '../App';
import DesignerCard from '../components/DesignerCard';
import { SearchIcon, FilterIcon, ArrowLeftIcon } from '../components/icons';

interface BrowseDesignersPageProps {
    onNavigate: (page: Page) => void;
}

const BrowseDesignersPage: React.FC<BrowseDesignersPageProps> = ({ onNavigate }) => {
    const [filteredDesigners, setFilteredDesigners] = useState<Designer[]>(designers);
    const [searchTerm, setSearchTerm] = useState('');
    const [isHumanOnly, setIsHumanOnly] = useState(false);
    const [isFilterModalOpen, setIsFilterModalOpen] = useState(false);
    
    // Advanced filter states
    const [selectedCategories, setSelectedCategories] = useState<Set<string>>(new Set());
    const [selectedStyles, setSelectedStyles] = useState<Set<string>>(new Set());
    const [selectedSoftware, setSelectedSoftware] = useState<Set<string>>(new Set());
    const [selectedAvailability, setSelectedAvailability] = useState<Set<string>>(new Set());
    const [price, setPrice] = useState(filterOptions.priceRange.max);

    useEffect(() => {
        let newFiltered = designers.filter(d => {
            const matchesSearch = d.name.toLowerCase().includes(searchTerm) ||
                d.specialty.toLowerCase().includes(searchTerm) ||
                d.skills.some(s => s.toLowerCase().includes(searchTerm));
            
            const matchesHumanOnly = !isHumanOnly || d.isHumanOnly;
            const matchesCategory = selectedCategories.size === 0 || selectedCategories.has(d.specialty);
            const matchesPrice = d.rate <= price;
            const matchesStyle = selectedStyles.size === 0 || d.style.some(s => selectedStyles.has(s));
            const matchesSoftware = selectedSoftware.size === 0 || d.software.some(s => selectedSoftware.has(s));
            const matchesAvailability = selectedAvailability.size === 0 || selectedAvailability.has(d.availability);


            return matchesSearch && matchesHumanOnly && matchesCategory && matchesPrice && matchesStyle && matchesSoftware && matchesAvailability;
        });
        setFilteredDesigners(newFiltered);
    }, [searchTerm, isHumanOnly, selectedCategories, price, selectedStyles, selectedSoftware, selectedAvailability]);


    const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setSearchTerm(e.target.value.toLowerCase());
    };

    const createToggleHandler = (setter: React.Dispatch<React.SetStateAction<Set<string>>>) => (item: string) => {
        setter(prev => {
            const newSet = new Set(prev);
            if(newSet.has(item)) {
                newSet.delete(item);
            } else {
                newSet.add(item);
            }
            return newSet;
        });
    }

    const handleCategoryToggle = createToggleHandler(setSelectedCategories);
    const handleStyleToggle = createToggleHandler(setSelectedStyles);
    const handleSoftwareToggle = createToggleHandler(setSelectedSoftware);
    const handleAvailabilityToggle = createToggleHandler(setSelectedAvailability);


    const resetFilters = () => {
        setSelectedCategories(new Set());
        setSelectedStyles(new Set());
        setSelectedSoftware(new Set());
        setSelectedAvailability(new Set());
        setPrice(filterOptions.priceRange.max);
    }

    return (
        <div className="bg-white">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
                 <button onClick={() => onNavigate('home')} className="flex items-center gap-2 text-sm font-medium text-brand-muted hover:text-brand-dark mb-8 transition-colors">
                    <ArrowLeftIcon className="w-4 h-4" />
                    Kembali ke Beranda
                </button>
                
                <div className="text-center">
                     <h1 className="text-4xl md:text-5xl font-bold text-brand-dark">
                        Cari Desainer
                    </h1>
                    <p className="mt-4 text-lg text-brand-muted max-w-2xl mx-auto">
                        Temukan kolaborator yang tepat dari ribuan desainer terverifikasi.
                    </p>
                </div>

                 <div className="mt-10 max-w-4xl mx-auto space-y-4">
                    <div className="flex justify-end">
                        <label htmlFor="human-only-toggle" className="flex items-center cursor-pointer">
                            <span className={`mr-3 font-semibold transition-colors ${isHumanOnly ? 'text-brand-dark' : 'text-brand-muted'}`}>
                                Filter AI
                            </span>
                            <div className="relative">
                                <input type="checkbox" id="human-only-toggle" className="sr-only" checked={isHumanOnly} onChange={() => setIsHumanOnly(!isHumanOnly)} />
                                <div className="block bg-brand-light w-14 h-8 rounded-full"></div>
                                <div className={`dot absolute left-1 top-1 bg-white w-6 h-6 rounded-full transition-transform ${isHumanOnly ? 'translate-x-full bg-brand-dark' : ''}`}></div>
                            </div>
                        </label>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 items-center">
                        <div className="relative md:col-span-2">
                             <SearchIcon className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-brand-muted" />
                             <input
                                id="search-input"
                                type="text"
                                placeholder="Cari berdasarkan nama, keahlian (e.g. Figma), atau spesialisasi..."
                                className="w-full pl-12 pr-4 py-3 border border-brand-light rounded-full focus:ring-2 focus:ring-brand-dark/20 outline-none"
                                onChange={handleSearchChange}
                            />
                        </div>
                        <button onClick={() => setIsFilterModalOpen(true)} className="flex items-center justify-center gap-2 px-4 py-3 text-sm font-medium border border-brand-light rounded-full hover:bg-brand-extralight transition-colors">
                            <FilterIcon className="w-4 h-4" />
                            <span>Filter Lanjutan</span>
                        </button>
                    </div>
                 </div>

                <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
                    {filteredDesigners.map(designer => (
                        <DesignerCard key={designer.id} designer={designer} onNavigate={onNavigate} />
                    ))}
                </div>
                 {filteredDesigners.length === 0 && (
                    <div className="text-center col-span-full py-16">
                        <p className="text-brand-muted">Tidak ada desainer yang cocok dengan kriteria Anda.</p>
                    </div>
                )}
            </div>
            {isFilterModalOpen && (
                <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
                    <div className="bg-white rounded-lg shadow-xl w-full max-w-lg max-h-[90vh] flex flex-col">
                        <div className="p-6 border-b flex justify-between items-center">
                            <h2 className="text-xl font-bold">Filter Lanjutan</h2>
                             <button onClick={() => setIsFilterModalOpen(false)} className="text-brand-muted hover:text-brand-dark">&times;</button>
                        </div>
                        <div className="p-6 space-y-6 overflow-y-auto">
                             <div>
                                <h3 className="font-semibold text-sm mb-3">Budget per Jam (Max)</h3>
                                <div className="flex items-center gap-4">
                                    <input id="price-range" type="range" min={filterOptions.priceRange.min} max={filterOptions.priceRange.max} value={price} onChange={e => setPrice(Number(e.target.value))} className="w-full accent-brand-dark" />
                                    <span className="font-bold text-brand-dark">${price}</span>
                                </div>
                            </div>
                            <FilterCheckboxGroup title="Kategori Spesialisasi" options={filterOptions.categories} selected={selectedCategories} onToggle={handleCategoryToggle} />
                            <FilterCheckboxGroup title="Gaya Desain" options={filterOptions.styles} selected={selectedStyles} onToggle={handleStyleToggle} />
                            <FilterCheckboxGroup title="Software" options={filterOptions.software} selected={selectedSoftware} onToggle={handleSoftwareToggle} />
                            <FilterCheckboxGroup title="Ketersediaan" options={filterOptions.availability} selected={selectedAvailability} onToggle={handleAvailabilityToggle} />
                        </div>
                        <div className="p-6 border-t flex justify-between mt-auto">
                            <button onClick={resetFilters} className="text-sm font-semibold text-brand-muted hover:text-brand-dark">Reset Filter</button>
                            <button onClick={() => setIsFilterModalOpen(false)} className="bg-brand-dark text-white px-5 py-2 font-semibold rounded-lg hover:bg-black/80">Terapkan</button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

const FilterCheckboxGroup: React.FC<{title: string, options: string[], selected: Set<string>, onToggle: (option: string) => void}> = ({ title, options, selected, onToggle }) => (
    <div>
        <h3 className="font-semibold text-sm mb-3">{title}</h3>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
            {options.map(opt => (
                <label key={opt} className="flex items-center gap-2 cursor-pointer p-2 rounded-md hover:bg-brand-extralight transition-colors">
                    <input type="checkbox" checked={selected.has(opt)} onChange={() => onToggle(opt)} className="h-4 w-4 accent-brand-dark" />
                    <span className="text-sm">{opt}</span>
                </label>
            ))}
        </div>
    </div>
);

export default BrowseDesignersPage;
