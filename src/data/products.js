import matchdayJerseyImg from '../assets/matchday-jersey.jpg';
import sidelineTrackPantImg from '../assets/sideline-track-pant.jpg';
import clubCapImg from '../assets/club-cap.png';

export const PRODUCT_CATEGORIES = ['All Gear', 'Jerseys', 'Track Pants', 'Caps'];

export const PRODUCTS = [
  {
    id: 'matchday-jersey',
    number: '/ 01',
    name: 'Matchday Jersey',
    category: 'Jerseys',
    image: matchdayJerseyImg,
    imageMode: 'blend',
    shortDesc:
      'A lightweight breathable match jersey engineered with room for your team crest, sponsor marks, player names, and numbers.',
    details:
      'Built from 155gsm moisture-wicking micro-mesh knit with articulated raglan sleeves, flatlock underarm seams, and fade-resistant custom sublimation.',
    sizes: ['XS', 'S', 'M', 'L', 'XL', '2XL'],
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
    name: 'Sideline Track Pant',
    category: 'Track Pants',
    image: sidelineTrackPantImg,
    imageMode: 'blend',
    shortDesc:
      'A tapered warm-up and travel layer designed to carry your team identity from the locker room to the touchline.',
    details:
      'Crafted with four-way stretch woven fleece, zip ankle gussets for fast boot transitions, zippered pockets, and custom embroidered club insignia.',
    sizes: ['XS', 'S', 'M', 'L', 'XL', '2XL'],
    colors: [
      { name: 'Obsidian Black', hex: '#111111' },
      { name: 'Dark Charcoal', hex: '#282825' },
      { name: 'Stone Grey', hex: '#B8B7B0' },
    ],
  },
  {
    id: 'club-cap',
    number: '/ 03',
    name: 'Club Cap',
    category: 'Caps',
    image: clubCapImg,
    imageMode: 'contain',
    shortDesc:
      'A structured six-panel sideline and travel cap finished with crisp tonal stitching and raised custom club embroidery.',
    details:
      'Features laser-perforated side panels for airflow, moisture-absorbent internal sweatband, and an adjustable matte metal buckle strap.',
    sizes: ['Youth', 'One Size (Adjustable)', 'XL Crown'],
    colors: [
      { name: 'Slate Navy', hex: '#434A59' },
      { name: 'Obsidian Black', hex: '#111111' },
      { name: 'Warm Stone', hex: '#D6D3C9' },
    ],
  },
];
