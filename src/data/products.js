import matchdayJerseyImg from '../assets/matchday-jersey.jpg';
import sidelineTrackPantImg from '../assets/sideline-track-pant.jpg';
import clubCapImg from '../assets/club-cap.png';

export const SHIPPING_FEE = 149;

export function formatPrice(amount) {
  return `₹${Number(amount).toLocaleString('en-IN')}`;
}

export const PRODUCT_CATEGORIES = ['All Gear', 'Jerseys', 'Track Pants', 'Caps'];

export const PRODUCTS = [
  {
    id: 'matchday-jersey',
    number: '/ 01',
    badge: 'BEST SELLER',
    specTag: 'Breathable · Quick-Dry',
    name: 'Matchday Jersey',
    category: 'Jerseys',
    price: 1499,
    image: matchdayJerseyImg,
    imageMode: 'blend',
    shortDesc:
      'A lightweight breathable match jersey engineered with room for your team crest, sponsor marks, player names, and numbers.',
    details:
      'Built from 155gsm moisture-wicking micro-mesh knit with articulated raglan sleeves, flatlock underarm seams, and fade-resistant custom sublimation.',
    sizes: ['XS', 'S', 'M', 'L', 'XL', 'XXL'],
    colors: [
      { name: 'Obsidian Black', hex: '#111111' },
      { name: 'Warm White', hex: '#F5F4F0' },
      { name: 'Volt Lime', hex: '#D7FF38' },
      { name: 'Slate Charcoal', hex: '#3A3A36' },
    ],
  },
  {
    id: 'sideline-track-pant',
    number: '/ 02',
    badge: 'TEAM FAVORITE',
    specTag: '4-Way Stretch · Zip Pockets',
    name: 'Sideline Track Pant',
    category: 'Track Pants',
    price: 1999,
    image: sidelineTrackPantImg,
    imageMode: 'blend',
    shortDesc:
      'A tapered warm-up and travel layer designed to carry your team identity from the locker room to the touchline.',
    details:
      'Crafted with four-way stretch woven fleece, zip ankle gussets for fast boot transitions, zippered pockets, and custom embroidered club insignia.',
    sizes: ['XS', 'S', 'M', 'L', 'XL', 'XXL'],
    colors: [
      { name: 'Obsidian Black', hex: '#111111' },
      { name: 'Dark Charcoal', hex: '#282825' },
      { name: 'Stone Grey', hex: '#B8B7B0' },
    ],
  },
  {
    id: 'club-cap',
    number: '/ 03',
    badge: 'CLUB ESSENTIAL',
    specTag: 'Laser-Perforated · Adjustable',
    name: 'Club Cap',
    category: 'Caps',
    price: 799,
    image: clubCapImg,
    imageMode: 'contain',
    shortDesc:
      'A structured six-panel sideline and travel cap finished with crisp tonal stitching and raised custom club embroidery.',
    details:
      'Features laser-perforated side panels for airflow, moisture-absorbent internal sweatband, and an adjustable matte metal buckle strap.',
    sizes: ['Youth', 'One Size', 'XL Crown'],
    colors: [
      { name: 'Slate Navy', hex: '#434A59' },
      { name: 'Obsidian Black', hex: '#111111' },
      { name: 'Warm Stone', hex: '#D6D3C9' },
    ],
  },
];

export const JERSEY_PATTERNS = [
  { id: 'apex-chevron', label: 'Apex Chevron' },
  { id: 'velocity-split', label: 'Velocity Split' },
  { id: 'heritage-vertical', label: 'Heritage Stripe' },
  { id: 'contour-horizon', label: 'Contour Band' },
  { id: 'minimal-pro', label: 'Minimal Pro' },
];

export const JERSEY_SLEEVES = [
  { id: 'set-in', label: 'Set-In Pro' },
  { id: 'raglan', label: 'Raglan Cut' },
  { id: 'sleeveless', label: 'Sleeveless' },
];

export const JERSEY_PRIMARY_COLORS = [
  { id: 'obsidian', name: 'Obsidian', hex: '#151515' },
  { id: 'chalk', name: 'Warm Chalk', hex: '#F3F2ED' },
  { id: 'midnight', name: 'Midnight Navy', hex: '#14213D' },
  { id: 'royal', name: 'Pitch Royal', hex: '#1D4ED8' },
  { id: 'crimson', name: 'Club Crimson', hex: '#991B1B' },
  { id: 'forest', name: 'Turf Forest', hex: '#14532D' },
];

export const JERSEY_SECONDARY_COLORS = [
  { id: 'volt', name: 'Volt Lime', hex: '#D7FF38' },
  { id: 'graphite', name: 'Graphite', hex: '#2B2B28' },
  { id: 'chalk', name: 'Warm Chalk', hex: '#F3F2ED' },
  { id: 'sky', name: 'Sky Cyan', hex: '#38BDF8' },
  { id: 'amber', name: 'Match Gold', hex: '#FACC15' },
  { id: 'ember', name: 'Signal Orange', hex: '#EA580C' },
];

export const JERSEY_ACCENT_COLORS = [
  { id: 'volt', name: 'Volt Lime', hex: '#D7FF38' },
  { id: 'obsidian', name: 'Obsidian', hex: '#111111' },
  { id: 'white', name: 'Pure White', hex: '#FFFFFF' },
  { id: 'gold', name: 'Gold Trim', hex: '#EAB308' },
  { id: 'ice', name: 'Ice Cyan', hex: '#22D3EE' },
];

export const JERSEY_SIZES = ['XS', 'S', 'M', 'L', 'XL', 'XXL'];

export const CUSTOM_JERSEY_BASE_PRICE = 1499;
export const CUSTOM_PERSONALISATION_FEE = 200;
