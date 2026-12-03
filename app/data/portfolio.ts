export type Project = {
  id: string;
  title: string;
  category: string;
  description: string;
  image: string;
  url?: string;
  video?: string;
  ctaLabel?: string;
};

export type Category = {
  id: string;
  label: string;
  description: string;
};

export const categories: Category[] = [
  { id: "fitness", label: "Fitness", description: "High-energy websites for gyms, trainers, and wellness brands." },
  { id: "ecommerce", label: "E-Commerce", description: "Conversion-focused online stores with smooth buying experiences." },
  { id: "restaurant", label: "Restaurant", description: "Appetizing digital experiences for food and hospitality brands." },
  { id: "real-estate", label: "Real Estate", description: "Property platforms designed to build trust and drive inquiries." },
  { id: "portfolio", label: "Portfolio", description: "Personal and brand portfolios that make a strong first impression." },
  { id: "edtech", label: "EdTech", description: "Learning platforms built for engagement and growth." },
  { id: "media", label: "Media & Streaming", description: "Content platforms with immersive viewing experiences." },
  { id: "ai-saas", label: "AI & SaaS", description: "Smart digital products and modern SaaS interfaces." },
  { id: "mobility", label: "Mobility", description: "On-demand platforms with real-time, user-friendly flows." },
  { id: "mobile-app", label: "Mobile Apps", description: "Mobile experiences crafted for performance and usability." },
  { id: "gaming", label: "Gaming", description: "Interactive desktop/game experiences with strong visual impact." },
];

export const projects: Project[] = [
  {
    id: "real-estate-1",
    title: "Real Estate Platform",
    category: "real-estate",
    description: "A modern real estate website designed to showcase properties and capture leads.",
    image: "https://res.cloudinary.com/etod5oub/image/upload/v1796323857/Screenshot_2026-12-03_234830.png",
    url: "https://real-estate-kappa-gules-83.vercel.app/",
    ctaLabel: "View Live",
  },
  {
    id: "fitness-1",
    title: "Mindora Fitness",
    category: "fitness",
    description: "A bold fitness brand website built to inspire action and membership.",
    image: "https://res.cloudinary.com/etod5oub/image/upload/v1796323857/Screenshot_2026-12-03_234803.png",
    url: "https://mindora-ashy.vercel.app/",
    ctaLabel: "View Live",
  },
  {
    id: "chinese-food",
    title: "ChinFood Restaurant",
    category: "restaurant",
    description: "A flavorful restaurant website experience for a Chinese food brand.",
    image: "https://res.cloudinary.com/etod5oub/image/upload/v1796323856/Screenshot_2026-12-03_234906.png",
    url: "https://chinfood.vercel.app/",
    ctaLabel: "View Live",
  },
  {
    id: "pizza",
    title: "Pizza Brand Website",
    category: "restaurant",
    description: "A vibrant fast-food website designed to make ordering irresistible.",
    image: "https://res.cloudinary.com/etod5oub/image/upload/v1796323856/Screenshot_2026-12-03_234743.png",
    url: "https://pizza-psi-eight.vercel.app/",
    ctaLabel: "View Live",
  },
  {
    id: "personal-portfolio",
    title: "Personify Portfolio",
    category: "portfolio",
    description: "A clean personal portfolio website showcasing identity and work.",
    image: "https://res.cloudinary.com/etod5oub/image/upload/v1796323856/Screenshot_2026-12-03_234716.png",
    url: "https://personify-seven.vercel.app/",
    ctaLabel: "View Live",
  },
  {
    id: "mobilehub",
    title: "MobileHub E-Commerce",
    category: "ecommerce",
    description: "A complete mobile accessories e-commerce store with admin panel, cart, and buying features.",
    image: "https://res.cloudinary.com/etod5oub/image/upload/v1796323855/Screenshot_2026-12-03_234959.png",
    url: "https://mobilehub-nine.vercel.app/",
    ctaLabel: "View Live",
  },
  {
    id: "fitness-2",
    title: "Fitness Center",
    category: "fitness",
    description: "A fitness center website focused on programs, energy, and conversions.",
    image: "https://res.cloudinary.com/etod5oub/image/upload/v1796323854/Screenshot_2026-12-03_234932.png",
    url: "https://fitnessecenter.vercel.app/",
    ctaLabel: "View Live",
  },
  {
    id: "edumarket",
    title: "EduMarket LMS",
    category: "edtech",
    description: "A learning management platform experience for modern online education.",
    image: "https://res.cloudinary.com/dpsqzixmj/image/upload/v1765044833/adrn23zymybkpv1ayb2s.png",
    url: "https://edu-front-end-xi.vercel.app/",
    ctaLabel: "View Live",
  },
  {
    id: "tunein",
    title: "TuneIn Streaming Platform",
    category: "media",
    description: "A video streaming platform experience inspired by modern content apps.",
    image: "https://res.cloudinary.com/dpsqzixmj/image/upload/v1765089485/Screenshot_2025-12-07_113612_qoy8ot.png",
    url: "https://tune-in-frontend.vercel.app/",
    ctaLabel: "View Live",
  },
  {
    id: "quickgpt",
    title: "QuickGPT Chatbot",
    category: "ai-saas",
    description: "An AI chatbot product interface designed for fast, helpful conversations.",
    image: "https://res.cloudinary.com/dpsqzixmj/image/upload/v1772795753/Screenshot_2026-03-06_161242_d4viu4.png",
    url: "https://complete-quick-gpt.vercel.app/",
    ctaLabel: "View Live",
  },
  {
    id: "uberlike",
    title: "Ride Platform",
    category: "mobility",
    description: "An Uber-like ride platform frontend with a clean on-demand booking flow.",
    image: "https://res.cloudinary.com/dpsqzixmj/image/upload/v1765101678/Screenshot_2025-12-07_145908_ljclvd.png",
    url: "https://uber-frontend-navy.vercel.app/",
    ctaLabel: "View Live",
  },
  {
    id: "healthharbour",
    title: "HealthHarbour Mobile App",
    category: "mobile-app",
    description: "A healthcare mobile app release focused on accessible patient experiences.",
    image: "https://res.cloudinary.com/dpsqzixmj/image/upload/c_crop,w_1080,h_608,ar_16:9/v1765124077/title_w4xblq.jpg",
    url: "https://github.com/AhsanHafeez-dev/HealthHarbour/releases/tag/trial",
    ctaLabel: "View Release",
  },
  {
    id: "geometry-wars",
    title: "Geometry Wars Desktop Game",
    category: "gaming",
    description: "A desktop geometry wars game with dynamic gameplay and visual effects.",
    image: "https://res.cloudinary.com/dpsqzixmj/image/upload/v1765125510/Screenshot_2025-12-07_213619_ckyldp.png",
    video: "https://res.cloudinary.com/dpsqzixmj/video/upload/v1765157153/Screen_Recording_2025-12-08_062159_un2lwa.mp4",
    ctaLabel: "Watch Video",
  },
];
