
import React, { useState, useEffect, useRef } from 'react';
import { UserCircleIcon, BriefcaseIcon, Cog6ToothIcon, ArrowLeftOnRectangleIcon, BellIcon, ChatBubbleLeftRightIcon } from './icons';
import type { Page } from '../App';

interface HeaderProps {
    onNavigate: (page: Page) => void;
    onLogout: () => void;
}

const DropdownMenuItem: React.FC<{ icon: React.ReactNode; label: string; onClick: () => void; }> = ({ icon, label, onClick }) => (
    <button onClick={onClick} className="flex w-full items-center gap-3 px-4 py-2 text-sm text-brand-dark hover:bg-brand-extralight rounded-md transition-colors">
        {icon}
        <span>{label}</span>
    </button>
);

const Header: React.FC<HeaderProps> = ({ onNavigate, onLogout }) => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const menuRef = useRef<HTMLDivElement>(null);

    const handleNavigation = (page: Page) => {
        onNavigate(page);
        setIsMenuOpen(false);
    };

    const handleLogout = () => {
        onLogout();
        setIsMenuOpen(false);
    }

    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
                setIsMenuOpen(false);
            }
        };
        document.addEventListener("mousedown", handleClickOutside);
        return () => {
            document.removeEventListener("mousedown", handleClickOutside);
        };
    }, [menuRef]);

    return (
        <header className="bg-white/80 backdrop-blur-md sticky top-0 z-50 border-b border-brand-light">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between h-20">
                    {/* Logo */}
                    <div className="flex-shrink-0">
                        <a href="#" onClick={(e) => { e.preventDefault(); onNavigate('home'); }} className="text-2xl font-bold uppercase tracking-widest text-brand-dark">
                            DESGENERASI
                        </a>
                    </div>

                    {/* Right-side Icons & Menu */}
                    <div className="flex items-center gap-4">
                         <button className="text-brand-dark hover:text-brand-muted transition-colors p-2" aria-label="Notifications">
                            <BellIcon className="w-6 h-6" />
                        </button>
                         <button className="text-brand-dark hover:text-brand-muted transition-colors p-2" aria-label="Messages">
                            <ChatBubbleLeftRightIcon className="w-6 h-6" />
                        </button>

                        <div className="relative" ref={menuRef}>
                            <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="block" aria-label="Open user menu">
                                <img src="https://i.pravatar.cc/150?u=user-profile" alt="User profile" className="w-10 h-10 rounded-full" />
                            </button>

                            {/* Dropdown Menu */}
                            {isMenuOpen && (
                                <div className="absolute right-0 mt-2 w-56 origin-top-right bg-white rounded-md shadow-lg ring-1 ring-black ring-opacity-5 focus:outline-none p-2">
                                    <DropdownMenuItem icon={<UserCircleIcon className="w-5 h-5" />} label="Profil" onClick={() => handleNavigation('profile')} />
                                    <DropdownMenuItem icon={<BriefcaseIcon className="w-5 h-5" />} label="Proyek Saya" onClick={() => handleNavigation('projects')} />
                                    <DropdownMenuItem icon={<Cog6ToothIcon className="w-5 h-5" />} label="Pengaturan" onClick={() => handleNavigation('settings')} />
                                    <div className="my-2 h-px bg-brand-light" />
                                    <DropdownMenuItem icon={<ArrowLeftOnRectangleIcon className="w-5 h-5" />} label="Logout" onClick={handleLogout} />
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </header>
    );
};

export default Header;
