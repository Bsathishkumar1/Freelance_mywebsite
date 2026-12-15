import {
  Activity,
  Award,
  CheckCircle2,
  ClipboardList,
  Code2,
  Compass,
  Cpu,
  Dumbbell,
  Figma,
  Globe,
  Hammer,
  HeartPulse,
  Layers,
  Layout,
  MonitorSmartphone,
  Palette,
  RefreshCw,
  Rocket,
  Search,
  Server,
  ShieldCheck,
  ShoppingBag,
  Smartphone,
  Sofa,
  Sparkles,
  Store,
  UtensilsCrossed,
  Wrench,
  Zap,
} from 'lucide-react';

import gymHeroImg from '../assets/images/hero-gym.jpg';
import medicareHeroImg from '../assets/images/demos/medicare-hero.jpg';
import timbercraftHeroImg from '../assets/images/demos/timbercraft-hero.jpg';
import spacecraftLivingImg from '../assets/images/demos/spacecraft-living.jpg';
import urbanbitesHeroImg from '../assets/images/demos/urbanbites-hero.jpg';
import trendzoneHeroImg from '../assets/images/demos/trendzone-hero.jpg';

/**
 * ============================================================================
 * CENTRALIZED AGENCY CONFIGURATION (WEBFORGE STUDIO)
 * Change the studio brand name, logo badge, tagline, contact details,
 * pricing packages, and demo portfolio metadata from this single file.
 * ============================================================================
 */
export const STUDIO_CONFIG = {
  brandName: 'WEBFORGE STUDIO',
  brandFirst: 'WEBFORGE',
  brandSecond: 'STUDIO',
  brandMarkText: 'W',
  tagline: 'Digital Craftsmanship for Local Businesses & Startups',
  location: 'India (Serving Businesses Pan-India)',

  // Replace these placeholders with your real contact details before launch
  phoneDisplay: '+91 00000 00000 (Placeholder)',
  phoneHref: '+910000000000',
  whatsappNumber: '910000000000', // Country code + digits only (no + or spaces)
  email: 'hello@webforgestudio.example (Placeholder)',
  instagramHandle: '@webforgestudio.placeholder',
  instagramUrl: 'https://instagram.com/',
  linkedinUrl: 'https://linkedin.com/',
  githubUrl: 'https://github.com/',
};

export const AGENCY_NAV_LINKS = [
  { id: 'hero', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'services', label: 'Services' },
  { id: 'demos', label: 'Industry Demos' },
  { id: 'process', label: 'Process' },
  { id: 'pricing', label: 'Pricing' },
  { id: 'faq', label: 'FAQ' },
  { id: 'contact', label: 'Contact' },
];

export const HERO_HIGHLIGHTS = [
  {
    icon: Smartphone,
    title: 'Mobile-First UI/UX',
    text: 'Built to look crisp and fast on every phone screen.',
  },
  {
    icon: Zap,
    title: 'Fast & SEO-Ready',
    text: 'Clean code engineered for speed and local search.',
  },
  {
    icon: Layers,
    title: 'Tailored by Industry',
    text: 'Custom layouts designed for your business goals.',
  },
];

export const ABOUT_STUDIO = {
  eyebrow: 'About Our Studio',
  title: 'Crafting High-Impact Websites for Growing Local Businesses',
  whoWeAre:
    'WEBFORGE STUDIO is an independent freelance web design and frontend development studio dedicated to helping local businesses, shop owners, and emerging startups in India establish a credible, modern online presence.',
  whatWeDo:
    'We plan, design, and build fast, responsive websites—from business showcase sites and product catalogues to conversion-focused landing pages—so your customers can discover your offerings and reach you effortlessly on WhatsApp or phone.',
  whyWebsitesMatter:
    'Today, customers search online before visiting a gym, medical store, restaurant, furniture showroom, or boutique. A clear, trustworthy website acts as your 24/7 digital storefront, builds instant confidence, and turns local searches into real enquiries.',
  pillars: [
    {
      title: 'Structured Discovery',
      description:
        'We understand your customers, services, and local market before sketching a single screen.',
    },
    {
      title: 'Modern, Distinct Visuals',
      description:
        'No cookie-cutter templates—every industry gets typography, colors, and layouts tailored to its audience.',
    },
    {
      title: 'Responsive Engineering',
      description:
        'Every section is tested across mobile phones, tablets, and desktops for smooth navigation and fast loading.',
    },
    {
      title: 'Direct Lead Channels',
      description:
        'Clear enquiry forms and one-tap WhatsApp integration make it effortless for customers to contact you.',
    },
  ],
};

export const SERVICES = [
  {
    id: 'business-website',
    title: 'Business Website Development',
    icon: Globe,
    accent: 'from-violet-500 to-indigo-500',
    description:
      'Complete multi-section company websites that present your brand story, services, gallery, location, and direct enquiry channels clearly.',
  },
  {
    id: 'portfolio-website',
    title: 'Portfolio Website Development',
    icon: Sparkles,
    accent: 'from-cyan-400 to-blue-500',
    description:
      'Visually rich showcase websites for interior designers, architects, studios, and creatives to highlight completed projects and attract premium clients.',
  },
  {
    id: 'product-catalogue',
    title: 'Product Catalogue Websites',
    icon: ShoppingBag,
    accent: 'from-orange-500 to-amber-500',
    description:
      'Organized digital catalogues with categories, product specifications, and instant WhatsApp quote or enquiry buttons—without complex e-commerce overhead.',
  },
  {
    id: 'landing-page',
    title: 'Landing Page Development',
    icon: Rocket,
    accent: 'from-fuchsia-500 to-purple-600',
    description:
      'Focused single-page websites crafted for promotions, new store launches, offers, and local ad campaigns to maximize customer enquiries.',
  },
  {
    id: 'website-redesign',
    title: 'Website Redesign',
    icon: RefreshCw,
    accent: 'from-blue-500 to-cyan-400',
    description:
      'Transform outdated, slow, or cluttered websites into crisp, modern, mobile-friendly experiences that reflect the true quality of your business.',
  },
  {
    id: 'mobile-responsive',
    title: 'Mobile Responsive Website Development',
    icon: Smartphone,
    accent: 'from-emerald-400 to-teal-500',
    description:
      'Thumb-friendly layouts, readable typography, and fast touch interactions built specifically for customers browsing on smartphones.',
  },
  {
    id: 'domain-hosting',
    title: 'Domain and Hosting Setup',
    icon: Server,
    accent: 'from-indigo-400 to-violet-500',
    description:
      'Guidance and technical configuration to connect your custom domain name, SSL security certificate, and reliable static cloud hosting.',
  },
  {
    id: 'website-maintenance',
    title: 'Website Maintenance',
    icon: Wrench,
    accent: 'from-amber-400 to-orange-500',
    description:
      'Ongoing content updates, seasonal offer changes, photo replacements, and technical health checks to keep your website fresh.',
  },
  {
    id: 'basic-seo',
    title: 'Basic SEO Setup',
    icon: Search,
    accent: 'from-pink-500 to-rose-500',
    description:
      'Clean page titles, meta descriptions, semantic HTML headings, and Open Graph tags to help search engines index your business properly.',
  },
];

/**
 * SIX LIVE INDUSTRY WEBSITE DEMOS
 * All businesses below are clearly labeled as DEMO CONCEPTS.
 */
export const INDUSTRY_DEMOS = [
  {
    id: 'iron-edge-fitness',
    route: '/demos/iron-edge-fitness',
    name: 'Iron Edge Fitness',
    industry: 'Gym & Fitness Club',
    badge: 'DEMO CONCEPT',
    tagline: 'High-voltage dark athletic UI with membership & trainer showcase',
    description:
      'Bold dark-mode fitness website featuring club facilities, tiered membership plans, training programs, certified coach profiles, filterable photo gallery, and WhatsApp joining.',
    technologies: ['React', 'CSS Design System', 'WhatsApp API', 'Lightbox Gallery'],
    image: gymHeroImg,
    icon: Dumbbell,
    themeColors: ['#09090b', '#ff5500', '#ffffff'],
    accentGradient: 'from-orange-500 via-red-500 to-amber-500',
    highlights: ['4 Membership Tiers', '12 Facility Zones', 'Filterable Gallery'],
  },
  {
    id: 'medicare-pharmacy',
    route: '/demos/medicare-pharmacy',
    name: 'MediCare Pharmacy',
    industry: 'Medical Store & Wellness',
    badge: 'DEMO CONCEPT',
    tagline: 'Clean clinical light UI with OTC catalogue & store enquiry',
    description:
      'Trustworthy healthcare retail storefront showcasing medicine categories, wellness & diagnostic devices, store hours, safety assurance, and direct WhatsApp availability enquiry.',
    technologies: ['React', 'Tailwind CSS', 'Category Filter', 'WhatsApp Enquiry'],
    image: medicareHeroImg,
    icon: HeartPulse,
    themeColors: ['#f8fafc', '#0d9488', '#0f172a'],
    accentGradient: 'from-emerald-400 via-teal-500 to-cyan-500',
    highlights: ['OTC Product Catalogue', 'Category Search', 'Store Timings & Support'],
  },
  {
    id: 'timbercraft-interiors',
    route: '/demos/timbercraft-interiors',
    name: 'TimberCraft Interiors',
    industry: 'Furniture & Wood Shop',
    badge: 'DEMO CONCEPT',
    tagline: 'Warm artisanal timber UI for custom woodwork & plywood',
    description:
      'Earthy, craft-focused showroom website for solid teak furniture, designer doors & windows, marine plywood & timber grades, project gallery, and custom quotation requests.',
    technologies: ['React', 'Tailwind CSS', 'Framer Motion', 'Custom Quote Form'],
    image: timbercraftHeroImg,
    icon: Hammer,
    themeColors: ['#faf6f0', '#7c2d12', '#d97706'],
    accentGradient: 'from-amber-500 via-orange-600 to-yellow-600',
    highlights: ['Furniture & Doors', 'Plywood & Timber', 'Custom Quote Builder'],
  },
  {
    id: 'spacecraft-interiors',
    route: '/demos/spacecraft-interiors',
    name: 'SpaceCraft Interiors',
    industry: 'Interior Design Studio',
    badge: 'DEMO CONCEPT',
    tagline: 'Editorial architectural portfolio for turnkey home interiors',
    description:
      'Refined minimalist studio website highlighting modular kitchens, serene bedrooms, contemporary living rooms, room-wise portfolio filtering, and consultation booking.',
    technologies: ['React', 'Tailwind CSS', 'Framer Motion', 'Portfolio Filter'],
    image: spacecraftLivingImg,
    icon: Sofa,
    themeColors: ['#18181b', '#c9a66b', '#f5f2eb'],
    accentGradient: 'from-amber-300 via-stone-400 to-yellow-600',
    highlights: ['Kitchen, Living & Bedroom', 'Completed Projects', 'Design Consultation'],
  },
  {
    id: 'urban-bites',
    route: '/demos/urban-bites',
    name: 'Urban Bites',
    industry: 'Restaurant & Cafe',
    badge: 'DEMO CONCEPT',
    tagline: 'Atmospheric dining UI with interactive food menu & specials',
    description:
      'Appetizing bistro and cafe website with interactive menu tabs (Starters, Mains, Wood-Fired, Beverages), chef specials, ambience gallery, opening hours, and table enquiry.',
    technologies: ['React', 'Tailwind CSS', 'Interactive Menu', 'Table Enquiry'],
    image: urbanbitesHeroImg,
    icon: UtensilsCrossed,
    themeColors: ['#160f0d', '#f59e0b', '#dc2626'],
    accentGradient: 'from-rose-500 via-orange-500 to-amber-400',
    highlights: ['Tabbed Food Menu', 'Chef Specials', 'Hours & Table Booking'],
  },
  {
    id: 'trendzone',
    route: '/demos/trendzone',
    name: 'TrendZone',
    industry: 'Retail & Lifestyle Shop',
    badge: 'DEMO CONCEPT',
    tagline: 'High-energy lookbook storefront with offers & brand showcase',
    description:
      'Vibrant fashion and lifestyle retail website featuring seasonal collections, category filters, featured products in INR, festive offers banner, brand showcase, and store locator.',
    technologies: ['React', 'Tailwind CSS', 'Product Filter', 'Offer Showcase'],
    image: trendzoneHeroImg,
    icon: Store,
    themeColors: ['#ffffff', '#2563eb', '#f43f5e'],
    accentGradient: 'from-blue-500 via-indigo-500 to-pink-500',
    highlights: ['Featured Lookbook', 'Seasonal Offers', 'Brand Showcase'],
  },
];

export const PROCESS_STEPS = [
  {
    step: '01',
    title: 'Understand Business Requirements',
    description:
      'We discuss your business type, target customers, services or products, and goals so every page has a clear purpose.',
    icon: ClipboardList,
  },
  {
    step: '02',
    title: 'Plan Website Structure',
    description:
      'We organize the sitemap, page sections, call-to-action flow, and content hierarchy for effortless visitor navigation.',
    icon: Compass,
  },
  {
    step: '03',
    title: 'Design UI/UX',
    description:
      'We craft a bespoke color palette, typography, and modern visual layout tailored to your industry and brand personality.',
    icon: Palette,
  },
  {
    step: '04',
    title: 'Develop Website',
    description:
      'We build the frontend cleanly with React, responsive grids, smooth animations, and optimized assets.',
    icon: Code2,
  },
  {
    step: '05',
    title: 'Test on Desktop & Mobile',
    description:
      'We test layouts, interactive controls, forms, and page speed across mobile screens, tablets, and desktop browsers.',
    icon: MonitorSmartphone,
  },
  {
    step: '06',
    title: 'Deploy Website',
    description:
      'We publish the static build to reliable cloud hosting (such as Vercel) with fast global delivery and HTTPS.',
    icon: Rocket,
  },
  {
    step: '07',
    title: 'Connect Custom Domain',
    description:
      'We configure DNS records to point your custom `.in` or `.com` domain cleanly to your live website.',
    icon: Globe,
  },
];

export const PRICING_PACKAGES = [
  {
    id: 'starter',
    name: 'STARTER WEBSITE',
    price: '₹4,999',
    suffix: 'onwards',
    badge: 'Ideal for New Local Businesses',
    featured: false,
    description:
      'A clean, professional online presence to help customers find your shop or service and contact you directly.',
    features: [
      'Up to 5 pages or structured sections',
      'Responsive mobile & desktop design',
      'Contact section with map & timings',
      'WhatsApp enquiry integration',
      'Basic SEO setup (titles & meta tags)',
    ],
  },
  {
    id: 'business',
    name: 'BUSINESS WEBSITE',
    price: '₹9,999',
    suffix: 'onwards',
    badge: 'Most Popular',
    featured: true,
    description:
      'Built for established shops, gyms, restaurants, and service brands ready to showcase offerings and drive daily enquiries.',
    features: [
      'Up to 10 pages or rich sections',
      'Premium custom UI/UX design',
      'Product or service showcase',
      'Interactive photo gallery',
      'WhatsApp enquiry integration',
      'Basic SEO setup',
    ],
  },
  {
    id: 'premium',
    name: 'PREMIUM WEBSITE',
    price: '₹19,999',
    suffix: 'onwards',
    badge: 'Custom Studio Experience',
    featured: false,
    description:
      'A bespoke, animated flagship website with extensive catalogues and custom interactive flows tailored to your brand.',
    features: [
      'Custom premium design & layout',
      'Advanced Framer Motion animations',
      'Multiple tailored business sections',
      'Filterable product catalogue',
      'Enhanced SEO metadata setup',
      'Custom features based on requirements',
    ],
  },
];

export const WHY_CHOOSE_US = [
  {
    title: 'Modern Designs',
    description:
      'Contemporary layouts, clean typography, and visual polish that make your local business stand out immediately.',
    icon: Sparkles,
  },
  {
    title: 'Mobile-Friendly Websites',
    description:
      'Designed smartphone-first so customers browsing on mobile can read, tap, and enquire effortlessly.',
    icon: Smartphone,
  },
  {
    title: 'Affordable Packages',
    description:
      'Transparent starting packages in INR tailored for Indian local businesses, shops, and early-stage startups.',
    icon: Award,
  },
  {
    title: 'Fast-Loading Pages',
    description:
      'Lightweight static React architecture with optimized assets—no bloated templates slowing visitors down.',
    icon: Zap,
  },
  {
    title: 'Customised Business Designs',
    description:
      'Every industry has different customer expectations; we tailor colors, structure, and CTAs specifically for yours.',
    icon: Cpu,
  },
  {
    title: 'Support After Delivery',
    description:
      'Clear handover documentation plus ongoing maintenance options whenever you need updates or new sections.',
    icon: ShieldCheck,
  },
];

export const FAQS = [
  {
    question: 'How much does a website cost?',
    answer:
      'Indicative packages start at ₹4,999 for a Starter Website, ₹9,999 for a Business Website, and ₹19,999 for a Premium custom website. Final pricing depends on the number of pages, custom design scope, product catalogue size, and specific features you require. Domain registration, third-party hosting upgrades, or paid tools are billed separately unless explicitly included in your quote.',
  },
  {
    question: 'How long does development take?',
    answer:
      'A Starter Website typically takes around 5–7 working days once your business details, photos, and text are ready. Larger Business or Premium websites with custom catalogues or animations usually take 2–3 weeks depending on feedback and content readiness.',
  },
  {
    question: 'Can I update website content?',
    answer:
      'Yes. All text, pricing, product lists, contact numbers, and gallery photos are organized cleanly in centralized configuration files, and we provide a straightforward guide—or you can opt for our Website Maintenance service so we handle updates for you.',
  },
  {
    question: 'Can I connect my own domain?',
    answer:
      'Yes. If you already own a `.in`, `.com`, or other domain (or purchase one from a registrar), we help connect it to your deployed website with HTTPS SSL enabled.',
  },
  {
    question: 'Will the website work on mobile?',
    answer:
      'Absolutely. Every website we build is mobile-responsive by default and tested across smartphone, tablet, and desktop screen sizes.',
  },
  {
    question: 'Do you provide maintenance?',
    answer:
      'Yes, we offer flexible post-delivery maintenance and update support for adding new products, seasonal offers, photos, or content edits whenever your business evolves.',
  },
  {
    question: 'Can you redesign my existing website?',
    answer:
      'Yes. If your current site looks outdated, isn’t mobile-friendly, or loads slowly, we can redesign it from the ground up with a modern UI while keeping your brand identity and key information intact.',
  },
];

export const BUSINESS_TYPES = [
  'Gym & Fitness Center',
  'Medical Store / Pharmacy',
  'Furniture & Wood Shop',
  'Interior Design Studio',
  'Restaurant / Cafe',
  'Retail / Fashion Shop',
  'Startup / Service Business',
  'Other Local Business',
];
