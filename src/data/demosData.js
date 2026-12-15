import medicareHeroImg from '../assets/images/demos/medicare-hero.jpg';
import medicareProductsImg from '../assets/images/demos/medicare-products.jpg';
import timbercraftHeroImg from '../assets/images/demos/timbercraft-hero.jpg';
import timbercraftDoorsImg from '../assets/images/demos/timbercraft-doors.jpg';
import spacecraftKitchenImg from '../assets/images/demos/spacecraft-kitchen.jpg';
import spacecraftLivingImg from '../assets/images/demos/spacecraft-living.jpg';
import spacecraftBedroomImg from '../assets/images/demos/spacecraft-bedroom.jpg';
import urbanbitesHeroImg from '../assets/images/demos/urbanbites-hero.jpg';
import urbanbitesDishesImg from '../assets/images/demos/urbanbites-dishes.jpg';
import trendzoneHeroImg from '../assets/images/demos/trendzone-hero.jpg';
import trendzoneProductsImg from '../assets/images/demos/trendzone-products.jpg';

/**
 * ============================================================================
 * CENTRALIZED DATA FOR THE 5 NEW INDUSTRY DEMO CONCEPTS
 * All names, addresses, phone numbers, and products are fictional DEMO CONCEPTS.
 * ============================================================================
 */

export const MEDICARE_DATA = {
  brandName: 'MediCare Pharmacy',
  tagline: 'Your Neighbourhood Health & Wellness Store (Demo Concept)',
  whatsappNumber: '910000000000',
  phoneDisplay: '+91 00000 00000 (Demo Placeholder)',
  email: 'care@medicare-demo.example',
  address: 'Shop 4, Green Park Avenue, Main Market Road (Demo Address)',
  hours: {
    weekdays: 'Mon – Sat: 8:00 AM – 10:30 PM',
    sunday: 'Sunday: 9:00 AM – 9:00 PM',
  },
  heroImage: medicareHeroImg,
  wellnessImage: medicareProductsImg,
  safetyNotice:
    'Demo Concept Notice: MediCare Pharmacy is a fictional showcase website. No medical advice is provided, and prescription medicines are not sold online. Visit our retail counter with a valid prescription or enquire about over-the-counter wellness products.',
  categories: [
    {
      id: 'vitamins',
      title: 'Vitamins & Daily Wellness',
      count: '45+ Items',
      description: 'Multivitamins, Vitamin C, calcium, omega-3, and immunity boosters.',
    },
    {
      id: 'first-aid',
      title: 'First Aid & Wound Care',
      count: '30+ Items',
      description: 'Antiseptic solutions, sterile bandages, pain relief sprays, and travel kits.',
    },
    {
      id: 'diagnostics',
      title: 'Home Diagnostics',
      count: '20+ Items',
      description: 'Digital thermometers, BP monitors, pulse oximeters, and glucometer strips.',
    },
    {
      id: 'baby-care',
      title: 'Baby & Mother Care',
      count: '35+ Items',
      description: 'Gentle baby lotions, diapers, feeding essentials, and hygiene care.',
    },
    {
      id: 'personal-care',
      title: 'Skin & Personal Hygiene',
      count: '50+ Items',
      description: 'Dermatologist-tested cleansers, sunscreens, moisturizers, and oral care.',
    },
    {
      id: 'senior-care',
      title: 'Mobility & Senior Support',
      count: '25+ Items',
      description: 'Orthopedic knee supports, posture belts, hot water bags, and adult care.',
    },
  ],
  products: [
    {
      id: 'mc-1',
      name: 'Digital Blood Pressure Monitor (Sample)',
      category: 'Home Diagnostics',
      price: '₹1,850',
      unit: '1 Unit • 2-Year Warranty',
      badge: 'Best Seller',
    },
    {
      id: 'mc-2',
      name: 'Daily Multivitamin & Zinc Tablets (Sample)',
      category: 'Vitamins & Daily Wellness',
      price: '₹390',
      unit: 'Pack of 30 Tablets',
      badge: 'Wellness',
    },
    {
      id: 'mc-3',
      name: 'Contactless Infrared Thermometer (Sample)',
      category: 'Home Diagnostics',
      price: '₹1,199',
      unit: '1 Unit • LED Display',
      badge: 'Home Care',
    },
    {
      id: 'mc-4',
      name: 'Complete Family First-Aid Box (Sample)',
      category: 'First Aid & Wound Care',
      price: '₹540',
      unit: '24-Piece Kit',
      badge: 'Essential',
    },
    {
      id: 'mc-5',
      name: 'Gentle Hydrating Sunshield SPF 50 (Sample)',
      category: 'Skin & Personal Hygiene',
      price: '₹460',
      unit: '50g Tube',
      badge: 'Skincare',
    },
    {
      id: 'mc-6',
      name: 'Orthopedic Compression Knee Brace (Sample)',
      category: 'Mobility & Senior Support',
      price: '₹420',
      unit: 'Pair • Breathable Knit',
      badge: 'Comfort',
    },
  ],
};

export const TIMBERCRAFT_DATA = {
  brandName: 'TimberCraft Interiors',
  tagline: 'Handcrafted Furniture, Doors & Seasoned Timber (Demo Concept)',
  whatsappNumber: '910000000000',
  phoneDisplay: '+91 00000 00000 (Demo Placeholder)',
  email: 'quotes@timbercraft-demo.example',
  address: 'Plot 18, Timber Market Road, Industrial Estate (Demo Address)',
  hours: 'Mon – Sat: 9:30 AM – 8:00 PM | Sun: By Appointment',
  heroImage: timbercraftHeroImg,
  workshopImage: timbercraftDoorsImg,
  divisions: [
    {
      id: 'wooden-furniture',
      title: 'Wooden Furniture',
      subtitle: 'Dining Tables, Beds, Sofas & Consoles',
      description:
        'Kiln-seasoned solid teak and sheesham furniture finished with natural matte oil or PU polish for decades of everyday use.',
    },
    {
      id: 'doors-windows',
      title: 'Doors & Windows',
      subtitle: 'Main Entrance Doors, Flush Doors & Frames',
      description:
        'CNC and hand-carved solid teakwood entrance doors, waterproof bathroom doors, and precision-fitted wooden window shutters.',
    },
    {
      id: 'plywood-timber',
      title: 'Plywood & Timber',
      subtitle: 'BWP Marine Ply, Blockboards & Veneers',
      description:
        'Termite-treated IS-grade plywood sheets, hardwood battens, decorative teak veneers, and cut-to-size timber planks.',
    },
    {
      id: 'custom-furniture',
      title: 'Custom Furniture',
      subtitle: 'Built to Your Room Measurements',
      description:
        'Bring a reference photo or rough sketch—our carpenters craft custom wardrobes, pooja mandirs, study units, and TV panels.',
    },
  ],
  gallery: [
    {
      id: 'tc-1',
      title: '6-Seater Burma Teak Dining Set',
      category: 'Wooden Furniture',
      spec: 'Solid Teak • Natural Matte Finish',
      priceRange: '₹48,000 onwards (Sample)',
      image: timbercraftHeroImg,
    },
    {
      id: 'tc-2',
      title: 'Hand-Planed Hardwood Door Frames',
      category: 'Doors & Windows',
      spec: 'Seasoned Sal & Teak • Custom Sizes',
      priceRange: '₹14,500 onwards (Sample)',
      image: timbercraftDoorsImg,
    },
    {
      id: 'tc-3',
      title: 'BWP 710 Marine Grade Plywood & Veneer',
      category: 'Plywood & Timber',
      spec: '19mm & 12mm • Borer & Termite Resistant',
      priceRange: '₹115 / sq. ft. onwards (Sample)',
      image: timbercraftDoorsImg,
    },
    {
      id: 'tc-4',
      title: 'Custom Cafe & Restaurant Solid Wood Tables',
      category: 'Custom Furniture',
      spec: 'Commercial Heavy-Duty Finish',
      priceRange: 'Bulk Quotation Available',
      image: timbercraftHeroImg,
    },
  ],
};

export const SPACECRAFT_DATA = {
  brandName: 'SpaceCraft Interiors',
  tagline: 'Bespoke Residential & Turnkey Interior Architecture (Demo Concept)',
  whatsappNumber: '910000000000',
  phoneDisplay: '+91 00000 00000 (Demo Placeholder)',
  email: 'studio@spacecraft-demo.example',
  address: 'Studio 204, Design Arcade, City Center (Demo Address)',
  hours: 'Tue – Sun: 10:30 AM – 7:30 PM',
  spaces: [
    {
      id: 'kitchen',
      title: 'Modular Kitchens',
      subtitle: 'L-Shaped, Island & Parallel Layouts',
      description:
        'Ergonomic work triangles, soft-close German hardware, quartz countertops, and moisture-resistant cabinetry engineered for Indian cooking.',
      image: spacecraftKitchenImg,
    },
    {
      id: 'living',
      title: 'Living Room Designs',
      subtitle: 'Statement Walls, Lighting & Seating',
      description:
        'Fluted timber panelling, layered warm ambient lighting, custom TV consoles, and curated furniture layouts that invite conversation.',
      image: spacecraftLivingImg,
    },
    {
      id: 'bedroom',
      title: 'Bedroom Designs',
      subtitle: 'Serene Suites & Floor-to-Ceiling Wardrobes',
      description:
        'Calm earthy palettes, upholstered headboards, sliding or hinged wardrobes with internal organizers, and indirect cove lighting.',
      image: spacecraftBedroomImg,
    },
  ],
  projects: [
    {
      id: 'sc-1',
      title: 'Ivory & Walnut Island Kitchen',
      room: 'Kitchen',
      area: '210 sq. ft. • Sample Concept',
      finish: 'Satin Lacquer + White Quartz',
      image: spacecraftKitchenImg,
    },
    {
      id: 'sc-2',
      title: 'Botanical Courtyard Lounge',
      room: 'Living Room',
      area: '360 sq. ft. • Sample Concept',
      finish: 'Textured Mural + Black Marquina Marble',
      image: spacecraftLivingImg,
    },
    {
      id: 'sc-3',
      title: 'Sage Slate Master Suite',
      room: 'Bedroom',
      area: '240 sq. ft. • Sample Concept',
      finish: 'Panel Moulding + Brass Globe Pendants',
      image: spacecraftBedroomImg,
    },
    {
      id: 'sc-4',
      title: 'Open-Plan 3BHK Turnkey Residence',
      room: 'Full Home',
      area: '1,650 sq. ft. • Sample Concept',
      finish: 'Warm Minimalist Turnkey Package',
      image: spacecraftLivingImg,
    },
  ],
};

export const URBANBITES_DATA = {
  brandName: 'Urban Bites',
  tagline: 'Wood-Fired Plates, Indian Fusion & Craft Coffee (Demo Concept)',
  whatsappNumber: '910000000000',
  phoneDisplay: '+91 00000 00000 (Demo Placeholder)',
  email: 'tables@urbanbites-demo.example',
  address: 'Ground Floor, Corner Plaza, High Street (Demo Address)',
  hours: {
    daily: 'Mon – Sun: 11:30 AM – 11:30 PM',
    happyHours: 'Cafe & Mocktail Hours: 3:00 PM – 6:30 PM',
  },
  heroImage: urbanbitesHeroImg,
  dishesImage: urbanbitesDishesImg,
  specials: [
    {
      name: 'Smoked Paneer Tikka Flatbread',
      tag: 'Chef Special • Veg',
      price: '₹349',
      description: 'Hand-stretched sourdough crust topped with char-grilled malai paneer, makhani glaze, and pickled onions.',
    },
    {
      name: 'Double Smash Brioche Burger',
      tag: 'House Favorite',
      price: '₹379',
      description: 'Crisp seared patties, aged cheddar, caramelized onions, house chipotle aioli, and spiced potato wedges.',
    },
    {
      name: 'Rosemary Citrus Cold Brew',
      tag: 'Signature Cooler',
      price: '₹199',
      description: '18-hour slow-steeped espresso tonic shaken with fresh Nagpur orange zest and charred rosemary.',
    },
  ],
  menuCategories: {
    Starters: [
      { name: 'Peri-Peri Loaded Nachos Bowl', price: '₹269', veg: true, desc: 'Warm cheddar queso, jalapenos, salsa fresca & sour cream.' },
      { name: 'Crispy Lotus Stem Honey Chilli', price: '₹299', veg: true, desc: 'Wok-tossed lotus crisps with toasted sesame and spring scallions.' },
      { name: 'Tandoori Chicken Skewers', price: '₹359', veg: false, desc: 'Charcoal-grilled morsels glazed with saffron butter and mint chutney.' },
      { name: 'Truffle Parmesan Garlic Fries', price: '₹249', veg: true, desc: 'Double-cooked skin-on fries tossed with truffle oil and herbs.' },
    ],
    'Wood-Fired & Mains': [
      { name: 'Smoked Paneer Tikka Flatbread', price: '₹349', veg: true, desc: 'Artisanal sourdough base, makhani sauce & charred peppers.' },
      { name: 'Classic Margherita Napoletana', price: '₹319', veg: true, desc: 'San Marzano tomato crush, fresh mozzarella & sweet basil.' },
      { name: 'Double Smash Brioche Burger', price: '₹379', veg: false, desc: 'Toasted butter brioche, double cheddar & crispy fries.' },
      { name: 'Creamy Pesto Mushroom Pasta', price: '₹339', veg: true, desc: 'Penne tossed with basil walnut pesto, cremini mushrooms & garlic bread.' },
    ],
    'Cafe & Beverages': [
      { name: 'Rosemary Citrus Cold Brew', price: '₹199', veg: true, desc: 'Chilled espresso tonic with orange peel.' },
      { name: 'Hazelnut Iced Caramel Latte', price: '₹219', veg: true, desc: 'Double shot Arabica espresso over milk and roasted hazelnut.' },
      { name: 'Spiced Jamun Kala Khatta Fizz', price: '₹179', veg: true, desc: 'Tangy Indian berry cooler with rock salt rim.' },
      { name: 'Warm Chocolate Brownie Skillet', price: '₹259', veg: true, desc: 'Served sizzling with Madagascar vanilla bean ice cream.' },
    ],
  },
};

export const TRENDZONE_DATA = {
  brandName: 'TrendZone',
  tagline: 'Contemporary Streetwear, Footwear & Lifestyle Store (Demo Concept)',
  whatsappNumber: '910000000000',
  phoneDisplay: '+91 00000 00000 (Demo Placeholder)',
  email: 'shop@trendzone-demo.example',
  address: '1st Floor, Metro Lifestyle Hub, MG Road (Demo Address)',
  hours: 'Open All Days: 10:30 AM – 9:30 PM',
  heroImage: trendzoneHeroImg,
  rackImage: trendzoneProductsImg,
  offers: [
    {
      code: 'FESTIVE20',
      title: 'Flat 20% Off Weekend Sneaker Drop',
      subtitle: 'Valid on selected new-arrival streetwear & lifestyle sneakers (Sample Offer).',
    },
    {
      code: 'COMBO999',
      title: 'Buy 2 Oversized Tees @ ₹1,499',
      subtitle: 'Mix & match across solid, graphic, and washed cotton essentials (Sample Offer).',
    },
  ],
  categories: ['All', 'Apparel', 'Footwear', 'Accessories'],
  products: [
    {
      id: 'tz-1',
      name: 'Cobalt Runner Chunky Sneakers (Sample)',
      category: 'Footwear',
      price: '₹2,899',
      originalPrice: '₹3,499',
      tag: '20% Off',
      image: trendzoneHeroImg,
    },
    {
      id: 'tz-2',
      name: 'Relaxed Linen & Cotton Overshirt (Sample)',
      category: 'Apparel',
      price: '₹1,499',
      originalPrice: '₹1,899',
      tag: 'New Drop',
      image: trendzoneProductsImg,
    },
    {
      id: 'tz-3',
      name: 'Everyday Trail Tan Sneakers (Sample)',
      category: 'Footwear',
      price: '₹2,499',
      originalPrice: '₹2,999',
      tag: 'Trending',
      image: trendzoneHeroImg,
    },
    {
      id: 'tz-4',
      name: 'Artisan Dyed Resort Shirt (Sample)',
      category: 'Apparel',
      price: '₹1,299',
      originalPrice: '₹1,599',
      tag: 'Limited',
      image: trendzoneProductsImg,
    },
    {
      id: 'tz-5',
      name: 'Structured Urban Crossbody Sling (Sample)',
      category: 'Accessories',
      price: '₹1,099',
      originalPrice: '₹1,399',
      tag: 'Bestseller',
      image: trendzoneProductsImg,
    },
    {
      id: 'tz-6',
      name: 'Minimalist Polarized Shades (Sample)',
      category: 'Accessories',
      price: '₹799',
      originalPrice: '₹999',
      tag: 'Hot Deal',
      image: trendzoneHeroImg,
    },
  ],
  featuredBrands: [
    'URBAN LOOM (Demo)',
    'STRIDE LABS (Demo)',
    'NORTHBOUND CO. (Demo)',
    'MONO CRAFT (Demo)',
    'KINETIC FOOTWEAR (Demo)',
  ],
};
