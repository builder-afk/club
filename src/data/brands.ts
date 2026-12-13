export interface Brand {
  id: string;
  slug: string;
  name: string;
  tagline: string;
  description: string;
  logo: string;
  image: string;
  accentColor: string;
  productCount: number;
}

export const BRANDS: Brand[] = [
  // --- ROW 1 ---
  {
    id: 'brand-01',
    slug: 'manyavar',
    name: 'Manyavar',
    tagline: 'Celebrations Made Grand',
    description:
      'India\'s iconic celebration wear brand. Rich Banarasi, regal sherwanis, and festive kurta sets crafted for weddings & occasions.',
    logo: '/photo/photo-02-collections.jpeg',
    image: '/photo/photo-02-collections.jpeg',
    accentColor: '#7B2638',
    productCount: 4,
  },
  {
    id: 'brand-02',
    slug: 'peter-england',
    name: 'Peter England',
    tagline: 'Honest Fashion',
    description:
      'Affordable formal and casual shirts, trousers, and blazers for the modern professional.',
    logo: '/photo/photo-06-linen-yuxus.jpeg',
    image: '/photo/photo-06-linen-yuxus.jpeg',
    accentColor: '#1C2938',
    productCount: 3,
  },
  {
    id: 'brand-03',
    slug: 'libas',
    name: 'Libas',
    tagline: 'Everyday Ethnic Elegance',
    description:
      'Contemporary ethnic wear for women. Printed kurtas, co-ord sets, and versatile fusion pieces for daily and festive styling.',
    logo: '/photo/photo-13-editorial-17.jpeg',
    image: '/photo/photo-13-editorial-17.jpeg',
    accentColor: '#D8A49B',
    productCount: 3,
  },
  {
    id: 'brand-04',
    slug: 'allen-solly',
    name: 'Allen Solly',
    tagline: 'My World. My Way.',
    description:
      'Smart-casual workwear and weekend fashion. Linen shirts, chinos, and tailored co-ords that blend comfort with style.',
    logo: '/photo/photo-08-streetwear-red.jpeg',
    image: '/photo/photo-08-streetwear-red.jpeg',
    accentColor: '#184E68',
    productCount: 3,
  },
  {
    id: 'brand-05',
    slug: 'biba',
    name: 'BIBA',
    tagline: 'Change is Beautiful',
    description:
      'Vibrant ethnic wear for every woman. Printed cotton kurtis, palazzo sets, and festive lehenga cholis.',
    logo: '/photo/photo-15-editorial-19.jpeg',
    image: '/photo/photo-15-editorial-19.jpeg',
    accentColor: '#D6456E',
    productCount: 3,
  },
  {
    id: 'brand-06',
    slug: 'monte-carlo',
    name: 'Monte Carlo',
    tagline: 'Redefine Your Style',
    description:
      'Premium winter wear, jackets, and seasonal fashion. Wool overcoats, velvet blazers, and cozy knits.',
    logo: '/photo/photo-14-editorial-18.jpeg',
    image: '/photo/photo-14-editorial-18.jpeg',
    accentColor: '#3B2F2F',
    productCount: 3,
  },
  {
    id: 'brand-07',
    slug: 'us-polo',
    name: 'U.S. Polo Assn.',
    tagline: 'The Official Brand',
    description:
      'Classic American casual wear. Polo tees, denim, and athleisure co-ords for a sporty yet refined everyday look.',
    logo: '/photo/photo-11-sail-tee.jpeg',
    image: '/photo/photo-11-sail-tee.jpeg',
    accentColor: '#1E3A5F',
    productCount: 3,
  },
  {
    id: 'brand-08',
    slug: 'global-desi',
    name: 'Global Desi',
    tagline: 'Free Spirit Fashion',
    description:
      'Boho-inspired, globally influenced women\'s fashion. Vibrant prints, flowy silhouettes, and effortless fusion wear.',
    logo: '/photo/photo-12-fall-to-rise.jpeg',
    image: '/photo/photo-12-fall-to-rise.jpeg',
    accentColor: '#B85D43',
    productCount: 3,
  },

  // --- ROW 2 ---
  {
    id: 'brand-09',
    slug: 'raymond',
    name: 'Raymond',
    tagline: 'The Complete Man',
    description:
      'Finest crafted suitings, premium wools, and tailored gentlemen\'s formals with timeless Indian legacy.',
    logo: '/photo/photo-04-gullyside.jpeg',
    image: '/photo/photo-04-gullyside.jpeg',
    accentColor: '#2C3E50',
    productCount: 3,
  },
  {
    id: 'brand-10',
    slug: 'fabindia',
    name: 'FabIndia',
    tagline: 'Celebrate India',
    description:
      'Authentic hand-woven textiles, organic cottons, and craft-rich ethnic essentials for men, women, and kids.',
    logo: '/photo/photo-03-mardona.jpeg',
    image: '/photo/photo-03-mardona.jpeg',
    accentColor: '#8E44AD',
    productCount: 2,
  },
  {
    id: 'brand-11',
    slug: 'w-for-woman',
    name: 'W for Woman',
    tagline: 'Be Exceptional',
    description:
      'Trend-forward fusion apparel, asymmetrical kurtas, and chic coordinated separates for everyday elegance.',
    logo: '/photo/photo-05-instagram.jpeg',
    image: '/photo/photo-05-instagram.jpeg',
    accentColor: '#E67E22',
    productCount: 3,
  },
  {
    id: 'brand-12',
    slug: 'louis-philippe',
    name: 'Louis Philippe',
    tagline: 'The Upper Crest',
    description:
      'Luxury formal shirts, bespoke blazers, and sophisticated statement menswear for high-profile occasions.',
    logo: '/photo/photo-07-monoic-concrete.jpeg',
    image: '/photo/photo-07-monoic-concrete.jpeg',
    accentColor: '#16A085',
    productCount: 2,
  },
  {
    id: 'brand-13',
    slug: 'mufti',
    name: 'Mufti',
    tagline: 'Anything But Ordinary',
    description:
      'Expressive alternative streetwear, authentic washed denims, and graphic casuals designed for free thinkers.',
    logo: '/photo/photo-09-sail-tee-1.jpeg',
    image: '/photo/photo-09-sail-tee-1.jpeg',
    accentColor: '#D35400',
    productCount: 2,
  },
  {
    id: 'brand-14',
    slug: 'aurelia',
    name: 'Aurelia',
    tagline: 'Effortlessly Ethnic',
    description:
      'Modern Indian ethnic casuals and festive workwear tailored for seamless all-day comfort.',
    logo: '/photo/photo-16-editorial-20.jpeg',
    image: '/photo/photo-16-editorial-20.jpeg',
    accentColor: '#C0392B',
    productCount: 2,
  },
  {
    id: 'brand-15',
    slug: 'flying-machine',
    name: 'Flying Machine',
    tagline: 'The New Cool',
    description:
      'Youth-centric streetwear, relaxed denim fits, and vibrant graphic tees inspired by urban culture.',
    logo: '/photo/photo-10-sail-tee-2.jpeg',
    image: '/photo/photo-10-sail-tee-2.jpeg',
    accentColor: '#2980B9',
    productCount: 2,
  },
  {
    id: 'brand-16',
    slug: 'blackberrys',
    name: 'Blackberrys',
    tagline: 'Keep Rising',
    description:
      'Sharp razor-cut suits, tailored waistcoats, and tech-stretch shirts designed for effortless power dressing.',
    logo: '/photo/photo-17-merch-design.jpeg',
    image: '/photo/photo-17-merch-design.jpeg',
    accentColor: '#34495E',
    productCount: 2,
  },
];

/** Display name for a product's brand slug. */
export function getBrandName(slug?: string): string {
  if (!slug) return 'Clubhouse';
  const known = BRANDS.find((b) => b.slug.toLowerCase() === slug.toLowerCase());
  if (known) return known.name;
  return slug
    .split('-')
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ');
}
