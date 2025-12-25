import type { Designer, Project, UserProfile, PortfolioItem, Conversation, RevisionHistoryItem, DesignerDashboardData } from '../types';

export const designers: Designer[] = [
  {
    id: '1',
    name: 'Aria Sentosa',
    avatarUrl: 'https://i.pravatar.cc/150?u=aria',
    specialty: 'UI/UX Design',
    rating: 4.9,
    reviews: 124,
    rate: 95,
    isVerified: true,
    isHumanOnly: true,
    skills: ['Figma', 'Webflow', 'User Research'],
    availability: 'Available for freelance',
    software: ['Figma', 'Sketch', 'Adobe XD'],
    style: ['Minimalis', 'Modern', 'Clean'],
  },
  {
    id: '2',
    name: 'Bima Wijaya',
    avatarUrl: 'https://i.pravatar.cc/150?u=bima',
    specialty: 'Branding & Logo',
    rating: 5.0,
    reviews: 88,
    rate: 120,
    isVerified: true,
    isHumanOnly: true,
    skills: ['Illustrator', 'Brand Strategy', 'Typography'],
    availability: 'Full-time',
    software: ['Adobe Illustrator', 'Adobe Photoshop'],
    style: ['Vintage', 'Bold', 'Typography'],
  },
  {
    id: '3',
    name: 'Citra Lestari',
    avatarUrl: 'https://i.pravatar.cc/150?u=citra',
    specialty: 'Illustration',
    rating: 4.8,
    reviews: 210,
    rate: 80,
    isVerified: true,
    isHumanOnly: false,
    skills: ['Procreate', 'Character Design', 'Photoshop'],
    availability: 'Part-time',
    software: ['Procreate', 'Adobe Photoshop', 'Clip Studio Paint'],
    style: ['Ilustratif', 'Kartun', 'Fantasi'],
  },
  {
    id: '4',
    name: 'Dharma Putra',
    avatarUrl: 'https://i.pravatar.cc/150?u=dharma',
    specialty: '3D & Motion',
    rating: 4.9,
    reviews: 75,
    rate: 150,
    isVerified: true,
    isHumanOnly: true,
    skills: ['Blender', 'After Effects', 'Cinema 4D'],
    availability: 'Available for freelance',
    software: ['Blender', 'Cinema 4D', 'Adobe After Effects'],
    style: ['Realis', 'Futuristik', 'Motion Graphics'],
  },
  {
    id: '5',
    name: 'Elara Puspita',
    avatarUrl: 'https://i.pravatar.cc/150?u=elara',
    specialty: 'UI/UX Design',
    rating: 4.7,
    reviews: 95,
    rate: 90,
    isVerified: false,
    isHumanOnly: true,
    skills: ['Sketch', 'InVision', 'Mobile UI'],
    availability: 'Full-time',
    software: ['Sketch', 'InVision', 'Figma'],
    style: ['Minimalis', 'Mobile-first', 'Modern'],
  },
  {
    id: '6',
    name: 'Faris Mahendra',
    avatarUrl: 'https://i.pravatar.cc/150?u=faris',
    specialty: 'Web Design',
    rating: 4.8,
    reviews: 150,
    rate: 110,
    isVerified: true,
    isHumanOnly: false,
    skills: ['HTML/CSS', 'JavaScript', 'Responsive Design'],
    availability: 'Part-time',
    software: ['Webflow', 'Visual Studio Code', 'Figma'],
    style: ['Modern', 'Interaktif', 'Clean'],
  },
    {
    id: '7',
    name: 'Gita Cahyani',
    avatarUrl: 'https://i.pravatar.cc/150?u=gita',
    specialty: 'Illustration',
    rating: 5.0,
    reviews: 180,
    rate: 85,
    isVerified: true,
    isHumanOnly: true,
    skills: ['Watercolor', 'Vector Art', 'Editorial'],
    availability: 'Available for freelance',
    software: ['Adobe Illustrator', 'Procreate'],
    style: ['Ilustratif', 'Botanical', 'Watercolor'],
  },
  {
    id: '8',
    name: 'Haris Setiawan',
    avatarUrl: 'https://i.pravatar.cc/150?u=haris',
    specialty: 'Branding & Logo',
    rating: 4.9,
    reviews: 99,
    rate: 135,
    isVerified: true,
    isHumanOnly: true,
    skills: ['Logo Design', 'Brand Guidelines', 'Packaging'],
    availability: 'Full-time',
    software: ['Adobe Illustrator', 'Adobe InDesign'],
    style: ['Korporat', 'Minimalis', 'Bold'],
  },
];

export const designersPortfolio: { [key: string]: PortfolioItem[] } = {
    '1': [
        { id: 'p1a', type: 'image', imageUrl: 'https://picsum.photos/seed/design1/800/600', title: 'Aplikasi Fin-Tech', description: 'Desain ulang aplikasi mobile banking dengan fokus pada pengalaman pengguna.', style: 'Minimalis' },
        { id: 'p1b', type: 'image', imageUrl: 'https://picsum.photos/seed/design2/800/600', title: 'Dashboard Analitik', description: 'Antarmuka untuk visualisasi data yang kompleks.', style: 'Modern' },
        { id: 'p1c', type: 'video', imageUrl: 'https://picsum.photos/seed/design3/800/600', videoUrl: 'https://test-videos.co.uk/vids/bigbuckbunny/mp4/h264/360/Big_Buck_Bunny_360_10s_1MB.mp4', title: 'Prototipe Interaktif Webflow', description: 'Demonstrasi animasi dan interaksi micro pada landing page.', style: 'Clean' },
        { id: 'p1d', type: 'image', imageUrl: 'https://picsum.photos/seed/design4/800/600', title: 'Sistem Desain', description: 'Pengembangan komponen UI yang reusable.', style: 'Modern' }
    ]
};

export const projects: Project[] = [
    {
        id: 'p1',
        title: 'Desain Ulang Aplikasi Mobile Banking',
        designer: designers[0],
        status: 'Aktif',
        price: 2500,
        lastUpdate: '2 jam yang lalu',
    },
    {
        id: 'p2',
        title: 'Logo & Brand Identity untuk Kopi Senja',
        designer: designers[1],
        status: 'Aktif',
        price: 800,
        lastUpdate: '1 hari yang lalu',
    },
     {
        id: 'p3',
        title: 'Ilustrasi untuk Kampanye Media Sosial',
        designer: designers[2],
        status: 'Menunggu',
        price: 450,
        lastUpdate: '3 hari yang lalu',
    },
    {
        id: 'p4',
        title: 'Landing Page Produk SaaS',
        designer: designers[5],
        status: 'Selesai',
        price: 1200,
        lastUpdate: '2 minggu yang lalu',
    },
    {
        id: 'p5',
        title: 'Motion Graphics untuk Video Explainer',
        designer: designers[3],
        status: 'Selesai',
        price: 1800,
        lastUpdate: '1 bulan yang lalu',
    }
];

export const userProfile: UserProfile = {
  name: "Nama Pengguna",
  email: "pengguna@email.com",
  phone: "+62 812-3456-7890",
  bio: "Klien yang mencari desainer berbakat untuk proyek inovatif.",
  skills: ['Branding', 'UI Design', 'Marketing'],
  portfolio: [
    {
      id: 'port1',
      type: 'image',
      imageUrl: 'https://picsum.photos/800/600?random=1',
      title: 'Branding untuk Startup Teknologi',
      description: 'Pengembangan identitas visual yang komprehensif, mulai dari logo hingga panduan merek, untuk startup yang berfokus pada solusi AI.',
      style: 'Korporat',
    },
    {
      id: 'port2',
      type: 'image',
      imageUrl: 'https://picsum.photos/800/600?random=2',
      title: 'Desain Aplikasi Mobile E-commerce',
      description: 'Merancang antarmuka pengguna (UI) dan pengalaman pengguna (UX) untuk aplikasi belanja mobile, dengan fokus pada alur checkout yang mulus dan navigasi yang intuitif.',
      style: 'Modern',
    },
    {
      id: 'port3',
      type: 'image',
      imageUrl: 'https://picsum.photos/800/600?random=3',
      title: 'Ilustrasi Editorial untuk Majalah Digital',
      description: 'Membuat serangkaian ilustrasi konseptual untuk artikel utama tentang masa depan kerja jarak jauh (remote work).',
      style: 'Ilustratif',
    },
  ],
};

export const conversations: Conversation[] = [
    {
        designerId: '1',
        messages: [
            { id: 1, sender: 'user', text: 'Halo Aria, saya tertarik dengan portofolio Anda. Apakah Anda bersedia untuk proyek baru?', time: 'Kemarin' },
            { id: 2, sender: 'designer', text: 'Halo! Tentu, saya sedang ada slot tersedia. Boleh diceritakan detail proyeknya seperti apa?', time: 'Kemarin' },
            { id: 3, sender: 'user', text: 'Ini untuk aplikasi mobile banking. Saya sudah lampirkan brief awal di halaman pemesanan ya.', time: '10:30' },
            { id: 4, sender: 'designer', text: 'Oke, brief sudah saya terima. Saya pelajari dulu ya. Nanti saya kabari jika ada pertanyaan.', time: '10:32' },
        ],
    },
    {
        designerId: '2',
        messages: [
            { id: 1, sender: 'user', text: 'Hai Bima, saya butuh logo untuk brand kopi baru. Bisa bantu?', time: '2 hari lalu' },
            { id: 2, sender: 'designer', text: 'Tentu bisa! Saya sangat suka proyek branding. Konsepnya seperti apa yang Anda inginkan?', time: '2 hari lalu' },
        ],
    },
    {
        designerId: '3',
        messages: [
            { id: 1, sender: 'user', text: 'Hi Citra, ilustrasinya bagus-bagus. Apakah bisa membuat dengan gaya kartun untuk anak-anak?', time: '3 hari lalu' },
            { id: 2, sender: 'designer', text: 'Terima kasih! Iya, saya sering mengerjakan ilustrasi untuk buku anak. Sangat bisa.', time: '3 hari lalu' },
            { id: 3, sender: 'user', text: 'Oke, saya akan segera kirim briefnya.', time: '3 hari lalu' },
        ],
    },
];

export const allSkills = {
    "Desain Grafis": ["Desain Logo", "Branding", "Tipografi", "Desain Cetak", "Infografis", "Desain Kemasan"],
    "UI/UX": ["User Research", "Wireframing", "Prototyping", "Desain Antarmuka (UI)", "Pengalaman Pengguna (UX)", "Figma", "Sketch", "Adobe XD"],
    "Web & Mobile": ["Desain Web Responsif", "HTML/CSS", "JavaScript", "Webflow", "Desain Aplikasi Mobile"],
    "Ilustrasi & Seni": ["Ilustrasi Digital", "Seni Karakter", "Lukisan Digital", "Seni Vektor", "Procreate"],
    "3D & Animasi": ["Animasi Motion Graphics", "Modeling 3D", "Blender", "Cinema 4D", "After Effects"]
};

export const filterOptions = {
    categories: ['UI/UX Design', 'Branding & Logo', 'Illustration', '3D & Motion', 'Web Design'],
    priceRange: {
        min: 50,
        max: 200,
    },
    styles: ['Minimalis', 'Modern', 'Vintage', 'Ilustratif', 'Korporat', 'Futuristik'],
    software: ['Figma', 'Adobe XD', 'Sketch', 'Adobe Illustrator', 'Procreate', 'Blender'],
    availability: ['Full-time', 'Part-time', 'Available for freelance'],
};

export const pricingOptions = {
    types: [
        { name: 'Desain Logo', price: 200, description: "Logo unik & serbaguna." },
        { name: 'Desain UI/UX', price: 500, description: "Antarmuka aplikasi/web." },
        { name: 'Ilustrasi', price: 150, description: "Karya seni kustom." }
    ],
    packages: [
        { name: 'Basic', price: 0, description: "1 Konsep, 2x Revisi" },
        { name: 'Premium', price: 150, description: "3 Konsep, 5x Revisi" },
        { name: 'Ultimate', price: 300, description: "5 Konsep, Revisi Tak Terbatas" }
    ],
    addOns: [
        { name: 'Panduan Brand', price: 120, description: "Aturan penggunaan logo & warna." },
        { name: 'Desain Stationary', price: 80, description: "Kartu nama, kop surat, dll." },
        { name: 'File Master (Vektor)', price: 50, description: "File sumber yang dapat di-edit." },
        { name: 'Hak Cipta Penuh', price: 250, description: "Transfer kepemilikan hak cipta." }
    ]
};

export const briefingOptions = {
    projectGoals: ['Meningkatkan penjualan', 'Meningkatkan brand awareness', 'Meluncurkan produk baru', 'Memperbarui citra brand', 'Menjangkau audiens baru'],
    toneOfVoice: ['Profesional', 'Santai & Ramah', 'Mewah & Elegan', 'Modern & Berani', 'Serius & Informatif'],
    deliverables: ['Logo (Vektor & Raster)', 'Panduan Brand Lengkap', 'Desain UI (Figma/XD)', 'Prototipe Interaktif', 'Ilustrasi Kustom', 'Desain Kemasan']
};

export const revisionHistory: RevisionHistoryItem[] = [
    {
        version: 3,
        date: '24 Juli 2024',
        notes: [
            'Finalisasi ikonografi berdasarkan feedback terakhir.',
            'Penyesuaian spasi pada tombol utama.',
            'Ekspor semua aset ke format SVG dan PNG.'
        ],
        imageUrl: 'https://picsum.photos/seed/finaldesign/1200/900',
    },
    {
        version: 2,
        date: '22 Juli 2024',
        notes: [
            'Mengganti skema warna menjadi lebih cerah sesuai permintaan.',
            'Mengubah jenis font pada judul menjadi "Montserrat".',
            'Memperbesar ukuran logo pada header.'
        ],
        imageUrl: 'https://picsum.photos/seed/rev2design/1200/900',
    },
    {
        version: 1,
        date: '20 Juli 2024',
        notes: [
            'Draf awal berdasarkan brief proyek.',
            'Struktur layout utama dan alur pengguna.',
            'Konsep awal ikonografi.'
        ],
        imageUrl: 'https://picsum.photos/seed/rev1design/1200/900',
    }
];

export const designerDashboardData: DesignerDashboardData = {
    earnings: {
        total: 12450,
        month: 2800,
    },
    stats: {
        projectsCompleted: 34,
        reviews: 28,
        avgRating: 4.9,
    },
    worksForSale: [
        { id: 'ws1', title: 'Icon Set - Finance', imageUrl: 'https://picsum.photos/seed/work1/400/300', price: 25, category: 'Icons' },
        { id: 'ws2', title: 'UI Kit - Mobile Banking', imageUrl: 'https://picsum.photos/seed/work2/400/300', price: 99, category: 'UI Kit' },
        { id: 'ws3', title: 'Webflow Template - Agency', imageUrl: 'https://picsum.photos/seed/work3/400/300', price: 79, category: 'Template' },
        { id: 'ws4', title: 'Illustration Pack - Startup', imageUrl: 'https://picsum.photos/seed/work4/400/300', price: 45, category: 'Illustration' },
    ]
};