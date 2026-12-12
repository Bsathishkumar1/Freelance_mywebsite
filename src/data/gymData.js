import {
  Activity,
  Dumbbell,
  Droplets,
  Flame,
  HeartPulse,
  Lock,
  PersonStanding,
  Repeat,
  Shield,
  ShowerHead,
  Sparkles,
  TrendingUp,
  UserCheck,
  Users,
  Wind,
  Zap,
} from 'lucide-react';

import heroGymImg from '../assets/images/hero-gym.jpg';
import aboutGymImg from '../assets/images/about-gym.jpg';
import facilityStrengthImg from '../assets/images/facility-strength.jpg';
import facilityCardioImg from '../assets/images/facility-cardio.jpg';
import facilityDumbbellsImg from '../assets/images/facility-dumbbells.jpg';
import facilityStretchingImg from '../assets/images/facility-stretching.jpg';
import facilityRecoveryImg from '../assets/images/facility-recovery.jpg';
import gallerySessionImg from '../assets/images/gallery-session.jpg';
import trainer1Img from '../assets/images/trainer-1.jpg';
import trainer2Img from '../assets/images/trainer-2.jpg';
import trainer3Img from '../assets/images/trainer-3.jpg';

/**
 * ============================================================================
 * CENTRALIZED SITE & GYM CONFIGURATION
 * Edit this file to customize the gym name, prices, images, contact info,
 * trainers, programs, and facilities without touching UI components.
 * ============================================================================
 */
export const SITE_CONFIG = {
  gymName: 'IRON EDGE FITNESS',
  tagline: 'BUILD STRENGTH. BUILD CONFIDENCE.',
  startingPrice: '₹1,500',
  heroIntro:
    'Step into a high-performance training club engineered with Olympic strength racks, precision cardio zones, dedicated functional turf, and certified coaches who turn consistency into visible results.',

  // Placeholder Contact Details — replace with real business details before launch
  address: '2nd Floor, Sample Commercial Plaza, Main Road (Placeholder Address)',
  addressShort: 'Sample Commercial Plaza, Main Road (Placeholder)',
  phoneDisplay: '+91 00000 00000 (Placeholder)',
  phoneHref: '+910000000000',
  whatsappNumber: '910000000000', // Country code + digits only (no + or spaces)
  email: 'contact@ironedgefitness.example (Placeholder)',
  instagramHandle: '@ironedgefitness.placeholder',
  instagramUrl: 'https://instagram.com/',
  googleMapsUrl: 'https://maps.google.com/',
  hoursWeekdays: 'Mon – Sat: 5:30 AM – 10:30 PM',
  hoursWeekend: 'Sunday: 7:00 AM – 2:00 PM',
};

export const NAV_LINKS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'facilities', label: 'Facilities' },
  { id: 'membership', label: 'Membership' },
  { id: 'programs', label: 'Programs' },
  { id: 'trainers', label: 'Trainers' },
  { id: 'gallery', label: 'Gallery' },
  { id: 'contact', label: 'Contact' },
];

export const HERO_STATS = [
  {
    value: '₹1,500 / MO',
    label: 'Memberships starting price (sample)',
    accent: true,
  },
  {
    value: '12+ ZONES',
    label: 'Strength, cardio, functional & recovery',
    accent: false,
  },
  {
    value: '5:30 AM – 10:30 PM',
    label: 'Extended daily training hours',
    accent: false,
  },
];

export const ABOUT_CONTENT = {
  intro:
    'IRON EDGE FITNESS was built for people who take their health seriously—combining international-grade equipment, immaculate locker and shower amenities, and supportive coaching inside an energizing, distraction-free space.',
  mission:
    'To empower every member—from first-time lifters to competitive athletes—with structured training systems, safe biomechanics, and lasting physical confidence.',
  vision:
    'To set the local benchmark for modern fitness studios where disciplined strength training, attentive coaching, and spotless hospitality come together every day.',
  whyChooseUs: [
    'Commercial Olympic racks & calibrated free weights',
    'Dedicated cardio, functional & cross-training zones',
    'Certified coaches focused on form & measurable progress',
    'Spotless changing rooms, lockers & climate-controlled floor',
  ],
};

export const FACILITIES = [
  {
    id: 'strength-equipment',
    title: 'Modern Strength Training Equipment',
    description:
      'Biomechanically engineered plate-loaded machines, dual cable crossovers, and heavy-duty squat racks built for progressive overload.',
    image: facilityStrengthImg,
    icon: Dumbbell,
  },
  {
    id: 'cardio-zone',
    title: 'Cardio Training Zone',
    description:
      'High-performance commercial treadmills, curved slat-belt runners, ellipticals, and stationary bikes with heart-rate tracking.',
    image: facilityCardioImg,
    icon: HeartPulse,
  },
  {
    id: 'dumbbells-free-weights',
    title: 'Dumbbells and Free Weights',
    description:
      'Full racks of urethane dumbbells, Olympic barbells, EZ curl bars, and competition bumper plates across every weight increment.',
    image: facilityDumbbellsImg,
    icon: Shield,
  },
  {
    id: 'personal-training',
    title: 'Personal Training',
    description:
      'One-on-one coaching tailored to your body composition, movement screening, technique refinement, and weekly accountability.',
    image: aboutGymImg,
    icon: UserCheck,
  },
  {
    id: 'functional-training',
    title: 'Functional Training',
    description:
      'Dedicated turf lanes equipped with kettlebells, medicine balls, plyometric boxes, and suspension trainers for real-world athleticism.',
    image: gallerySessionImg,
    icon: Activity,
  },
  {
    id: 'cross-training',
    title: 'Cross Training',
    description:
      'High-output conditioning zone featuring battle ropes, pull-up rigs, sleds, and metabolic circuit stations for total-body endurance.',
    image: trainer1Img,
    icon: Flame,
  },
  {
    id: 'stretching-area',
    title: 'Dedicated Stretching Area',
    description:
      'Quiet cushioned mobility bay with mats, foam rollers, resistance bands, and recovery benches for warm-ups and cool-downs.',
    image: facilityStretchingImg,
    icon: PersonStanding,
  },
  {
    id: 'changing-rooms',
    title: 'Separate Changing Rooms',
    description:
      'Spacious, private, and hygienically maintained men’s and women’s changing suites designed for comfort before and after work.',
    image: facilityRecoveryImg,
    icon: Users,
  },
  {
    id: 'lockers',
    title: 'Lockers',
    description:
      'Secure individual storage lockers to keep your gym bag, keys, and personal valuables safe throughout every session.',
    image: facilityRecoveryImg,
    icon: Lock,
  },
  {
    id: 'shower-facilities',
    title: 'Shower Facilities',
    description:
      'Modern enclosed hot-and-cold shower cubicles with sleek stone finishes so you can refresh immediately after training.',
    image: facilityRecoveryImg,
    icon: ShowerHead,
  },
  {
    id: 'drinking-water',
    title: 'Drinking Water',
    description:
      'Chilled purified RO drinking water refill stations positioned conveniently near the main training floor to keep you hydrated.',
    image: heroGymImg,
    icon: Droplets,
  },
  {
    id: 'ac-workout-area',
    title: 'Air-Conditioned Workout Area',
    description:
      'Centralized climate control and fresh-air ventilation maintaining an ideal training temperature even during peak evening hours.',
    image: heroGymImg,
    icon: Wind,
  },
];

export const MEMBERSHIP_PLANS = [
  {
    id: 'monthly',
    name: 'Monthly Membership',
    duration: '1 Month Access',
    price: '₹1,500',
    periodLabel: '/ month',
    bestValue: false,
    features: [
      'One month access',
      'All gym equipment',
      'Cardio and strength training',
    ],
  },
  {
    id: 'quarterly',
    name: 'Quarterly Membership',
    duration: '3 Months Access',
    price: '₹4,000',
    periodLabel: '/ 3 months',
    bestValue: false,
    features: [
      'Three months access',
      'All gym facilities',
      'Fitness assessment',
    ],
  },
  {
    id: 'half-yearly',
    name: 'Half-Yearly Membership',
    duration: '6 Months Access',
    price: '₹7,000',
    periodLabel: '/ 6 months',
    bestValue: false,
    features: [
      'Six months access',
      'All gym facilities',
      'Fitness assessment',
      'Training guidance',
    ],
  },
  {
    id: 'yearly',
    name: 'Yearly Membership',
    duration: '12 Months Access',
    price: '₹12,000',
    periodLabel: '/ year',
    bestValue: true,
    features: [
      'Twelve months access',
      'All gym facilities',
      'Fitness assessment',
      'Training guidance',
      'Best value membership',
    ],
  },
];

export const PROGRAMS = [
  {
    id: 'weight-loss',
    title: 'Weight Loss',
    focus: 'Fat Burn & Conditioning',
    description:
      'Structured calorie-torching metabolic circuits paired with sustainable cardio pacing and habit guidance to shed fat while preserving lean muscle.',
    icon: Flame,
  },
  {
    id: 'muscle-building',
    title: 'Muscle Building',
    focus: 'Hypertrophy Splits',
    description:
      'Targeted hypertrophy programming using progressive volume, controlled tempo, and full-range compound & isolation movements for balanced size.',
    icon: Dumbbell,
  },
  {
    id: 'body-transformation',
    title: 'Body Transformation',
    focus: '12-Week Recomposition',
    description:
      'Comprehensive body recomposition blending strength blocks, body-composition check-ins, and structured weekly targets for visible change.',
    icon: Sparkles,
  },
  {
    id: 'strength-training',
    title: 'Strength Training',
    focus: 'Barbell & Power Focus',
    description:
      'Master squat, deadlift, bench, and overhead press mechanics with periodized load progression designed to build raw functional power.',
    icon: TrendingUp,
  },
  {
    id: 'personal-training',
    title: 'Personal Training',
    focus: '1-on-1 Dedicated Coaching',
    description:
      'Custom workout programming, real-time form correction, and flexible scheduling with a dedicated coach focused 100% on your goals.',
    icon: UserCheck,
  },
  {
    id: 'general-fitness',
    title: 'General Fitness',
    focus: 'Mobility & Stamina',
    description:
      'Well-rounded workouts improving posture, joint mobility, core stability, and daily energy levels for busy professionals and beginners.',
    icon: Repeat,
  },
];

// Placeholder Trainer Profiles — clearly marked for owner replacement
export const TRAINERS = [
  {
    id: 'trainer-1',
    name: 'Arjun Nair (Sample)',
    specialization: 'Strength & Cross Training',
    experience: '7+ Years Experience',
    bio: 'Focuses on Olympic barbell mechanics, athletic conditioning, and sustainable strength progression for all levels.',
    image: trainer1Img,
  },
  {
    id: 'trainer-2',
    name: 'Meera Kapoor (Sample)',
    specialization: 'Body Transformation & Hypertrophy',
    experience: '6+ Years Experience',
    bio: 'Specializes in physique recomposition, progressive resistance programming, and confidence-building coaching.',
    image: trainer2Img,
  },
  {
    id: 'trainer-3',
    name: 'Priya Menon (Sample)',
    specialization: 'Weight Loss & Core Mobility',
    experience: '5+ Years Experience',
    bio: 'Guides members through sustainable fat loss, core stability, and posture-safe functional fitness routines.',
    image: trainer3Img,
  },
];

export const GALLERY_CATEGORIES = [
  'All',
  'Gym Interior',
  'Weight Training',
  'Cardio Equipment',
  'Trainers',
  'Workout Sessions',
];

export const GALLERY_ITEMS = [
  {
    id: 'gal-1',
    title: 'Main Olympic Strength Floor',
    category: 'Gym Interior',
    image: heroGymImg,
  },
  {
    id: 'gal-2',
    title: 'Plate-Loaded Machines & Cable Zone',
    category: 'Gym Interior',
    image: facilityStrengthImg,
  },
  {
    id: 'gal-3',
    title: 'Urethane Dumbbell & Free Weight Deck',
    category: 'Weight Training',
    image: facilityDumbbellsImg,
  },
  {
    id: 'gal-4',
    title: 'Heavy Barbell Preparation',
    category: 'Weight Training',
    image: aboutGymImg,
  },
  {
    id: 'gal-5',
    title: 'Commercial Cardio & Conditioning Row',
    category: 'Cardio Equipment',
    image: facilityCardioImg,
  },
  {
    id: 'gal-6',
    title: 'Battle Ropes & Cross-Training Coaching',
    category: 'Workout Sessions',
    image: gallerySessionImg,
  },
  {
    id: 'gal-7',
    title: 'Coach-Led Functional Conditioning',
    category: 'Trainers',
    image: trainer1Img,
  },
  {
    id: 'gal-8',
    title: 'Strength & Barbell Coaching',
    category: 'Trainers',
    image: trainer2Img,
  },
  {
    id: 'gal-9',
    title: 'Mobility, Stretching & Recovery Lounge',
    category: 'Workout Sessions',
    image: facilityStretchingImg,
  },
];
