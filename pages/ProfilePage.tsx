
import React, { useState } from 'react';
import type { Page } from '../App';
import { ArrowLeftIcon, PencilSquareIcon, TrashIcon, CheckCircleIcon } from '../components/icons';
import { userProfile, allSkills } from '../data/mockData';
import type { UserProfile, PortfolioItem } from '../types';

interface ProfilePageProps {
  onNavigate: (page: Page) => void;
}

const ProfilePage: React.FC<ProfilePageProps> = ({ onNavigate }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [profileData, setProfileData] = useState<UserProfile>(userProfile);
  const [tempData, setTempData] = useState<UserProfile>(userProfile);

  const [isSkillModalOpen, setIsSkillModalOpen] = useState(false);
  const [isPortfolioModalOpen, setIsPortfolioModalOpen] = useState(false);
  const [editingPortfolioItem, setEditingPortfolioItem] = useState<PortfolioItem | null>(null);

  const handleEditToggle = () => {
    if (isEditing) {
      // Cancel edit
      setTempData(profileData);
    }
    setIsEditing(!isEditing);
  };

  const handleSave = () => {
    setProfileData(tempData);
    setIsEditing(false);
  };
  
  const handleInputChange = (field: keyof UserProfile, value: string) => {
    setTempData(prev => ({ ...prev, [field]: value }));
  };

  const handleSkillsSave = (newSkills: string[]) => {
    setTempData(prev => ({...prev, skills: newSkills}));
    setIsSkillModalOpen(false);
  }

  const handlePortfolioSave = (item: PortfolioItem) => {
    if(editingPortfolioItem) {
        // Edit existing
        setTempData(prev => ({...prev, portfolio: prev.portfolio.map(p => p.id === item.id ? item : p)}));
    } else {
        // Add new
        setTempData(prev => ({...prev, portfolio: [...prev.portfolio, {...item, id: `port${Date.now()}`}]}));
    }
    setIsPortfolioModalOpen(false);
    setEditingPortfolioItem(null);
  }

  const openPortfolioModal = (item: PortfolioItem | null) => {
    setEditingPortfolioItem(item);
    setIsPortfolioModalOpen(true);
  }

  const handlePortfolioDelete = (id: string) => {
    setTempData(prev => ({...prev, portfolio: prev.portfolio.filter(p => p.id !== id)}));
  }

  return (
    <div className="bg-white min-h-full">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <button onClick={() => onNavigate('home')} className="flex items-center gap-2 text-sm font-medium text-brand-muted hover:text-brand-dark mb-8 transition-colors">
          <ArrowLeftIcon className="w-4 h-4" />
          Kembali ke Beranda
        </button>

        <div className="max-w-4xl mx-auto">
          <div className="bg-white border border-brand-light rounded-lg shadow-sm p-6 flex flex-col sm:flex-row items-center gap-6">
            <img src="https://i.pravatar.cc/150?u=user-profile" alt="User" className="w-24 h-24 rounded-full" />
            <div className="text-center sm:text-left">
              <h1 className="text-3xl font-bold text-brand-dark">{profileData.name}</h1>
              <p className="text-brand-muted">{profileData.email}</p>
            </div>
            <div className="sm:ml-auto flex gap-2">
                {isEditing ? (
                    <>
                        <button onClick={handleSave} className="bg-brand-dark text-white px-5 py-2 font-semibold rounded-lg hover:bg-black/80 transition-colors">
                            Simpan
                        </button>
                        <button onClick={handleEditToggle} className="bg-brand-light text-brand-dark px-5 py-2 font-semibold rounded-lg hover:bg-brand-light/80 transition-colors">
                            Batal
                        </button>
                    </>
                ) : (
                    <button onClick={handleEditToggle} className="bg-brand-dark text-white px-5 py-2 font-semibold rounded-lg hover:bg-black/80 transition-colors">
                        Edit Profil
                    </button>
                )}
            </div>
          </div>

          <div className="mt-8 bg-white border border-brand-light rounded-lg shadow-sm">
            <h2 className="text-xl font-bold p-6 border-b">Informasi Pribadi</h2>
            <div className="p-6 grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="font-semibold text-sm">Nama Lengkap</label>
                <input type="text" value={tempData.name} onChange={(e) => handleInputChange('name', e.target.value)} disabled={!isEditing} className={`w-full mt-1 p-2 rounded-md border ${isEditing ? 'border-brand-muted/50 bg-white' : 'border-transparent bg-brand-extralight'}`} />
              </div>
              <div>
                <label className="font-semibold text-sm">Email</label>
                <input type="email" value={tempData.email} onChange={(e) => handleInputChange('email', e.target.value)} disabled={!isEditing} className={`w-full mt-1 p-2 rounded-md border ${isEditing ? 'border-brand-muted/50 bg-white' : 'border-transparent bg-brand-extralight'}`} />
              </div>
              <div>
                <label className="font-semibold text-sm">Nomor Telepon</label>
                <input type="text" value={tempData.phone} onChange={(e) => handleInputChange('phone', e.target.value)} disabled={!isEditing} className={`w-full mt-1 p-2 rounded-md border ${isEditing ? 'border-brand-muted/50 bg-white' : 'border-transparent bg-brand-extralight'}`} />
              </div>
               <div>
                <label className="font-semibold text-sm">Bio Singkat</label>
                <textarea value={tempData.bio} onChange={(e) => handleInputChange('bio', e.target.value)} disabled={!isEditing} className={`w-full mt-1 p-2 rounded-md border h-24 ${isEditing ? 'border-brand-muted/50 bg-white' : 'border-transparent bg-brand-extralight'}`}></textarea>
              </div>
            </div>
          </div>
          
          <div className="mt-8 bg-white border border-brand-light rounded-lg shadow-sm">
            <div className="flex justify-between items-center p-6 border-b">
              <h2 className="text-xl font-bold">Keahlian</h2>
               {isEditing && <button onClick={() => setIsSkillModalOpen(true)} className="text-brand-muted hover:text-brand-dark"><PencilSquareIcon className="w-5 h-5"/></button>}
            </div>
             <div className="p-6">
                <div className="flex flex-wrap gap-2">
                    {profileData.skills.map(skill => (
                        <span key={skill} className="text-sm bg-brand-light text-brand-dark px-3 py-1 rounded-full font-medium">{skill}</span>
                    ))}
                    {profileData.skills.length === 0 && <p className="text-sm text-brand-muted">Tambahkan keahlian Anda.</p>}
                </div>
            </div>
          </div>

           <div className="mt-8 bg-white border border-brand-light rounded-lg shadow-sm">
            <div className="flex justify-between items-center p-6 border-b">
              <h2 className="text-xl font-bold">Portofolio</h2>
              {isEditing && (
                <button onClick={() => openPortfolioModal(null)} className="text-sm bg-brand-extralight text-brand-dark px-4 py-2 font-semibold rounded-lg hover:bg-brand-light/80 transition-colors">
                    Unggah Karya Baru
                </button>
              )}
            </div>
             <div className="p-6 space-y-8">
                {profileData.portfolio.map(item => (
                    <div key={item.id} className="flex flex-col md:flex-row gap-6">
                        <img src={item.imageUrl} className="w-full md:w-64 h-48 rounded-md object-cover bg-brand-extralight" alt={item.title} />
                        <div className="flex-1">
                            <div className="flex justify-between items-start">
                                <h3 className="font-bold text-lg text-brand-dark">{item.title}</h3>
                                {isEditing && (
                                    <div className="flex gap-2">
                                        <button onClick={() => openPortfolioModal(item)} className="text-brand-muted hover:text-brand-dark"><PencilSquareIcon className="w-5 h-5"/></button>
                                        <button onClick={() => handlePortfolioDelete(item.id)} className="text-brand-muted hover:text-red-600"><TrashIcon className="w-5 h-5"/></button>
                                    </div>
                                )}
                            </div>
                            <p className="mt-2 text-sm text-brand-muted">{item.description}</p>
                        </div>
                    </div>
                ))}
                 {profileData.portfolio.length === 0 && <p className="text-sm text-center py-8 text-brand-muted">Portofolio Anda masih kosong.</p>}
            </div>
          </div>
        </div>
      </div>
      {isSkillModalOpen && <SkillModal currentSkills={tempData.skills} onSave={handleSkillsSave} onClose={() => setIsSkillModalOpen(false)} />}
      {isPortfolioModalOpen && <PortfolioModal item={editingPortfolioItem} onSave={handlePortfolioSave} onClose={() => { setIsPortfolioModalOpen(false); setEditingPortfolioItem(null); }} />}
    </div>
  );
};

const SkillModal: React.FC<{currentSkills: string[], onSave: (skills: string[]) => void, onClose: () => void}> = ({ currentSkills, onSave, onClose }) => {
    const [selectedSkills, setSelectedSkills] = useState(new Set(currentSkills));

    const handleToggleSkill = (skill: string) => {
        setSelectedSkills(prev => {
            const newSet = new Set(prev);
            if (newSet.has(skill)) {
                newSet.delete(skill);
            } else {
                newSet.add(skill);
            }
            return newSet;
        });
    };

    return (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
            <div className="bg-white rounded-lg shadow-xl w-full max-w-2xl max-h-[90vh] flex flex-col">
                <div className="p-6 border-b">
                    <h2 className="text-2xl font-bold">Edit Keahlian</h2>
                </div>
                <div className="p-6 overflow-y-auto space-y-6">
                    {Object.entries(allSkills).map(([category, skills]) => (
                        <div key={category}>
                            <h3 className="font-semibold text-brand-dark mb-3">{category}</h3>
                            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                                {skills.map(skill => {
                                    const isSelected = selectedSkills.has(skill);
                                    return (
                                        <label key={skill} className={`flex items-center gap-2 p-3 rounded-md cursor-pointer border transition-colors ${isSelected ? 'bg-brand-dark/5 border-brand-dark/50' : 'bg-brand-extralight border-transparent hover:bg-brand-light'}`}>
                                            <input type="checkbox" checked={isSelected} onChange={() => handleToggleSkill(skill)} className="h-4 w-4 accent-brand-dark" />
                                            <span className="text-sm font-medium">{skill}</span>
                                            {isSelected && <CheckCircleIcon className="w-5 h-5 text-brand-dark ml-auto"/>}
                                        </label>
                                    )
                                })}
                            </div>
                        </div>
                    ))}
                </div>
                <div className="p-6 border-t flex justify-end gap-3">
                    <button onClick={onClose} className="bg-brand-light text-brand-dark px-5 py-2 font-semibold rounded-lg hover:bg-brand-light/80">Batal</button>
                    <button onClick={() => onSave(Array.from(selectedSkills))} className="bg-brand-dark text-white px-5 py-2 font-semibold rounded-lg hover:bg-black/80">Oke</button>
                </div>
            </div>
        </div>
    );
};

const PortfolioModal: React.FC<{item: PortfolioItem | null, onSave: (item: PortfolioItem) => void, onClose: () => void}> = ({ item, onSave, onClose }) => {
    const [title, setTitle] = useState(item?.title || '');
    const [description, setDescription] = useState(item?.description || '');

    const handleSubmit = () => {
        // FIX: Add missing 'type' and 'style' properties to conform to PortfolioItem type.
        // This ensures existing values are preserved on edit and defaults are set for new items.
        onSave({
            id: item?.id || '',
            type: item?.type || 'image',
            imageUrl: item?.imageUrl || `https://picsum.photos/800/600?random=${Date.now()}`,
            videoUrl: item?.videoUrl,
            title,
            description,
            style: item?.style || 'Modern',
        });
    };

    return (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
            <div className="bg-white rounded-lg shadow-xl w-full max-w-lg">
                <div className="p-6 border-b">
                    <h2 className="text-2xl font-bold">{item ? 'Edit Portofolio' : 'Unggah Karya Baru'}</h2>
                </div>
                <div className="p-6 space-y-4">
                     <div>
                        <label className="font-semibold text-sm">Unggah Gambar</label>
                        <div className="mt-1 w-full p-8 border-2 border-dashed border-brand-light rounded-md text-center text-brand-muted">
                           Area Unggah File (Simulasi)
                        </div>
                    </div>
                    <div>
                        <label className="font-semibold text-sm">Judul Karya</label>
                        <input type="text" value={title} onChange={e => setTitle(e.target.value)} className="w-full mt-1 p-2 border rounded-md" />
                    </div>
                     <div>
                        <label className="font-semibold text-sm">Deskripsi Singkat</label>
                        <textarea value={description} onChange={e => setDescription(e.target.value)} className="w-full mt-1 p-2 border rounded-md h-28"></textarea>
                    </div>
                </div>
                 <div className="p-6 border-t flex justify-end gap-3">
                    <button onClick={onClose} className="bg-brand-light text-brand-dark px-5 py-2 font-semibold rounded-lg hover:bg-brand-light/80">Batal</button>
                    <button onClick={handleSubmit} className="bg-brand-dark text-white px-5 py-2 font-semibold rounded-lg hover:bg-black/80">Simpan</button>
                </div>
            </div>
        </div>
    )
}

export default ProfilePage;