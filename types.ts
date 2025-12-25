
export interface Designer {
  id: string;
  name: string;
  avatarUrl: string;
  specialty: string;
  rating: number;
  reviews: number;
  rate: number;
  isVerified: boolean;
  isHumanOnly: boolean;
  skills: string[];
  availability: 'Full-time' | 'Part-time' | 'Available for freelance';
  software: string[];
  style: string[];
}

export interface Project {
  id: string;
  title: string;
  // FIX: Added 'specialty' to the designer type to allow its use in ProjectDetailPage.tsx.
  designer: Pick<Designer, 'id' | 'name' | 'avatarUrl' | 'specialty'>;
  status: 'Aktif' | 'Menunggu' | 'Selesai';
  price: number;
  lastUpdate: string;
}

export interface PortfolioItem {
  id: string;
  type: 'image' | 'video';
  imageUrl: string;
  videoUrl?: string;
  title: string;
  description: string;
  style: string;
}

export interface UserProfile {
    name: string;
    email: string;
    phone: string;
    bio: string;
    skills: string[];
    portfolio: PortfolioItem[];
}

export interface ChatMessage {
  id: number;
  text: string;
  time: string;
  sender: 'user' | 'designer';
}

export interface Conversation {
  designerId: string;
  messages: ChatMessage[];
}

export interface RevisionHistoryItem {
  version: number;
  date: string;
  notes: string[];
  imageUrl: string;
}

export interface WorkForSale {
    id: string;
    title: string;
    imageUrl: string;
    price: number;
    category: string;
}

export interface DesignerDashboardData {
    earnings: {
        total: number;
        month: number;
    };
    stats: {
        projectsCompleted: number;
        reviews: number;
        avgRating: number;
    };
    worksForSale: WorkForSale[];
}
