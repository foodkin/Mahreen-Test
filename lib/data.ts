export const HERO_IMAGE =
  "https://images.unsplash.com/photo-1498050108023-c5249f4df085?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1400";
export const CARD_IMG_1 =
  "https://images.unsplash.com/photo-1555066931-4365d14bab8c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=600";
export const CARD_IMG_2 =
  "https://images.unsplash.com/photo-1461749280684-dccba630e2f6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=600";
export const CARD_IMG_3 =
  "https://images.unsplash.com/photo-1522071820081-009f0129c71c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=600";

export const STATS = [
  { value: "8.500+", label: "Developer Bergabung" },
  { value: "34", label: "Provinsi Terlibat" },
  { value: "300+", label: "Proyek Open Source" },
  { value: "Rp 1.5M", label: "Dana Hibah Tersalur" },
];

export type ProgramIconName = "Code2" | "Paintbrush" | "Users";

export type WhyIconName = "Rocket" | "Star" | "Globe" | "Zap" | "Heart";

export type WhyItem = {
  iconName: WhyIconName;
  title: string;
  desc: string;
};

export type Program = {
  iconName: ProgramIconName;
  title: string;
  desc: string;
  img: string;
  tag: string;
  detail: {
    about: string;
    topics: string[];
    outcomes: string[];
    duration: string;
    level: string;
    mentors: string;
  };
};

export const PROGRAMS: Program[] = [
  {
    iconName: "Code2",
    title: "Build for Impact",
    desc: "Bangun aplikasi web & mobile yang menjawab masalah nyata dari platform edukasi desa, sistem kesehatan komunitas, hingga tools pemberdayaan UMKM lokal.",
    img: CARD_IMG_2,
    tag: "Web Development",
    detail: {
      about:
        "Program ini mengajak kamu membangun produk digital nyata yang berdampak langsung pada kehidupan masyarakat Indonesia. Bukan sekadar portfolio kamu akan shipping ke production dan digunakan orang beneran.",
      topics: [
        "Full-stack web development (React, Next.js, Node.js)",
        "Mobile development (React Native / Flutter)",
        "Arsitektur aplikasi skala produksi",
        "API design & integrasi layanan pemerintah",
        "DevOps dasar: CI/CD, deployment, monitoring",
        "User research & problem validation",
      ],
      outcomes: [
        "1 produk live yang dipakai komunitas nyata",
        "Sertifikat Mahreen Indonesia Build for Impact",
        "Kesempatan pitching ke investor & NGO",
        "Akses ke kredit cloud AWS / GCP senilai Rp 5 juta",
      ],
      duration: "16 minggu (part-time, ~10 jam/minggu)",
      level: "Intermediate minimal 1 tahun pengalaman coding",
      mentors: "Engineer dari Tokopedia, Gojek, Traveloka, dan startup lokal",
    },
  },
  {
    iconName: "Paintbrush",
    title: "Desain untuk Semua",
    desc: "Rancang UI/UX yang inklusif dan indah untuk produk digital Indonesia. Dari wireframe hingga design system, kreativitasmu menentukan pengalaman jutaan pengguna.",
    img: CARD_IMG_1,
    tag: "UI/UX Design",
    detail: {
      about:
        "Web yang bagus bukan cuma soal kode tapi soal visual. Program ini membekali kamu dengan skill desain produk digital yang berpusat pada manusia, dengan konteks lokal Indonesia yang kaya keberagaman.",
      topics: [
        "UI design principles & visual hierarchy",
        "UX research: interview, usability testing, persona",
        "Figma: wireframe, prototyping, auto-layout",
        "Design system & component library",
        "Aksesibilitas & inclusive design",
        "Kolaborasi desainer–developer di tim produk",
      ],
      outcomes: [
        "Design system lengkap untuk produk nyata",
        "Portofolio Figma siap rekrutmen",
        "Sertifikat Mahreen Indonesia Design untuk Semua",
        "Lisensi Figma Professional selama program",
      ],
      duration: "12 minggu (part-time, ~8 jam/minggu)",
      level: "Beginner–Intermediate terbuka untuk semua, termasuk developer yang ingin belajar desain",
      mentors: "Product & UI designer dari Shopee, Bukalapak, dan agensi desain lokal",
    },
  },
  {
    iconName: "Users",
    title: "Dev Community Hub",
    desc: "Terhubung dengan ribuan web developer dari Sabang sampai Merauke. Hackathon, code review, mentorship, dan kolaborasi lintas daerah.",
    img: CARD_IMG_3,
    tag: "Komunitas",
    detail: {
      about:
        "Indonesia punya developer berbakat di setiap sudut nusantara tapi sering terisolasi. Dev Community Hub hadir sebagai ruang berkumpul, belajar bareng, dan membangun jejaring yang solid lintas kota dan latar belakang.",
      topics: [
        "Monthly hackathon bertemakan isu lokal",
        "Weekly code review & pair programming session",
        "Tech talk dari developer aktif industri",
        "Open source contribution sprint",
        "Regional meetup (online & offline)",
        "Job board & referral network eksklusif member",
      ],
      outcomes: [
        "Jaringan profesional 8.500+ developer Indonesia",
        "Badge komunitas & recognition system",
        "Akses Discord eksklusif + channel mentorship",
        "Prioritas undangan ke event Mahreen Indonesia nasional",
      ],
      duration: "Ongoing bergabung kapan saja, aktif selamanya",
      level: "Semua level dari pemula hingga senior developer",
      mentors: "Komunitas peer-to-peer + tech leads dari berbagai kota",
    },
  },
];

export const WHY_ITEMS: WhyItem[] = [
  {
    iconName: "Rocket",
    title: "Kode yang Berdampak",
    desc: "Setiap baris kode yang kamu tulis bisa mengubah kehidupan nyata masyarakat Indonesia.",
  },
  {
    iconName: "Star",
    title: "Mentorship Senior Dev",
    desc: "Belajar langsung dari engineer senior di perusahaan teknologi terkemuka Indonesia.",
  },
  {
    iconName: "Globe",
    title: "Panggung Nasional",
    desc: "Showcase projectmu di tingkat nasional dan buka peluang karier atau funding.",
  },
  {
    iconName: "Zap",
    title: "Akses Cloud & Tools",
    desc: "Kredit cloud gratis, akses API premium, dan lisensi tools developer untuk wujudkan ideamu.",
  },
  {
    iconName: "Heart",
    title: "Terbuka untuk Semua Stack",
    desc: "React, Vue, Laravel, Django stack apapun diterima, yang penting semangat berkarya.",
  },
];