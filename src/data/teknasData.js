export const NAV_LINKS = [
  { label: 'Home', href: '#hero' },
  { label: 'About', href: '#about' },
  { label: 'Products', href: '#collection' },
  { label: 'Applications', href: '#applications' },
  { label: 'How to Use', href: '#how-to-use' },
  { label: 'Contact', href: '#contact' },
];

// Shown in the footer. Anything left empty is hidden.
export const CONTACT = {
  phone: '',
  email: '',
  address: '',
};

export const HERO_FEATURES = [
  {
    num: '01',
    title: 'PAINT THINNING',
    desc: 'For compatible oil-based paints.',
  },
  {
    num: '02',
    title: 'BRUSH CLEANING',
    desc: 'Helps remove suitable paint residue.',
  },
  {
    num: '03',
    title: 'TOOL MAINTENANCE',
    desc: 'For compatible painting equipment.',
  },
  {
    num: '04',
    title: 'PAINTING PREPARATION',
    desc: 'For appropriate cleaning applications.',
  },
];

export const ABOUT_INDICATORS = [
  'PAINT THINNING',
  'BRUSH CLEANING',
  'TOOL MAINTENANCE',
  'SOLVENT APPLICATIONS',
];

export const PRODUCT_USES = [
  {
    num: '01',
    title: 'PAINT THINNING',
    desc: 'Helps adjust the consistency of compatible oil-based paints.',
    tag: 'CONSISTENCY',
    image:
      'https://images.unsplash.com/photo-1589939705384-5185137a7f0f?auto=format&fit=crop&w=1200&q=80',
  },
  {
    num: '02',
    title: 'BRUSH CLEANING',
    desc: 'Helps remove suitable paint residue from brushes.',
    tag: 'RESTORATION',
    image:
      'https://images.unsplash.com/photo-1513364776144-60967b0f800f?auto=format&fit=crop&w=1200&q=80',
  },
  {
    num: '03',
    title: 'TOOL MAINTENANCE',
    desc: 'Supports cleaning of compatible painting equipment.',
    tag: 'LONGEVITY',
    image:
      'https://images.unsplash.com/photo-1504148455328-c376907d081c?auto=format&fit=crop&w=1200&q=80',
  },
  {
    num: '04',
    title: 'SURFACE PREPARATION',
    desc: 'For appropriate cleaning tasks, subject to compatibility.',
    tag: 'PREPARATION',
    image:
      'https://images.unsplash.com/photo-1562259949-e8e7689d7828?auto=format&fit=crop&w=1200&q=80',
  },
];

export const APPLICATIONS = [
  {
    id: 'furniture',
    num: '01',
    title: 'Furniture Painting',
    subtitle: 'Fine joinery & interior cabinetry',
    image:
      'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=1000&q=80',
  },
  {
    id: 'wood',
    num: '02',
    title: 'Wood Painting',
    subtitle: 'Timber, doors & architectural millwork',
    image:
      'https://images.unsplash.com/photo-1533090161767-e6ffed986c88?auto=format&fit=crop&w=1000&q=80',
  },
  {
    id: 'metal',
    num: '03',
    title: 'Metal Painting',
    subtitle: 'Gates, grilles & structural steelwork',
    image:
      'https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?auto=format&fit=crop&w=1000&q=80',
  },
  {
    id: 'decorative',
    num: '04',
    title: 'Decorative Painting',
    subtitle: 'Detail finishes & studio craft',
    image:
      'https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?auto=format&fit=crop&w=1000&q=80',
  },
];

export const HOW_TO_USE_STEPS = [
  {
    num: '01',
    title: 'CHECK COMPATIBILITY',
    desc: 'Confirm the paint is suitable for turpentine oil.',
  },
  {
    num: '02',
    title: 'MEASURE',
    desc: "Follow the paint manufacturer's recommended quantity.",
  },
  {
    num: '03',
    title: 'MIX',
    desc: 'Add gradually and mix thoroughly.',
  },
  {
    num: '04',
    title: 'APPLY',
    desc: 'Use the prepared paint according to its instructions.',
  },
  {
    num: '05',
    title: 'CLEAN',
    desc: 'Clean suitable painting tools as directed.',
  },
];

export const WHY_TEKNAS_FEATURES = [
  {
    num: '01',
    title: 'RELIABLE QUALITY',
    desc: 'A product focused on consistent performance.',
    icon: 'ShieldCheck',
  },
  {
    num: '02',
    title: 'VERSATILE APPLICATIONS',
    desc: 'Suitable for compatible painting and cleaning needs.',
    icon: 'Layers',
  },
  {
    num: '03',
    title: 'CONVENIENT PACKAGING',
    desc: 'Available in multiple packaging options.',
    icon: 'Package',
  },
  {
    num: '04',
    title: 'PROFESSIONAL UTILITY',
    desc: 'A practical addition to painting supplies.',
    icon: 'Wrench',
  },
];

// Quantities from here up are labelled as bulk.
export const BULK_MIN_QTY = 6;

export const PRODUCT_SIZES = [
  {
    id: '200ml',
    label: '200ML',
    name: 'TEKNAS Turpentine Oil — 200ML',
    image: '/assets/teknas-200ml.webp',
    tagline: 'Compact Precision Pack',
    description:
      'Ideal for small-scale touch-ups, brush cleaning, and studio or household painting tasks.',
    usageNote: 'Convenient pocket-sized bottle with ribbed grip cap.',
    container: 'Compact Bottle with Ribbed Screw Cap',
    idealFor: 'Touch-ups, detail brushwork, and studio craft',
    highlights: [
      'Easy-to-handle 200ML net volume',
      'Suitable for thinning compatible oil-based paints',
      'Helps clean paint residue from small brushes',
    ],
    heightClass: 'h-44 sm:h-52 md:h-56',
  },
  {
    id: '500ml',
    label: '500ML',
    name: 'TEKNAS Turpentine Oil — 500ML',
    image: '/assets/teknas-500ml.webp',
    tagline: 'Signature Workshop Standard',
    description:
      'Balanced everyday volume for thinning compatible oil-based paints and maintaining painting tools.',
    usageNote: 'The flagship TEKNAS bottle for decorators and workshops.',
    container: 'Standard Bottle with Ribbed Screw Cap',
    idealFor: 'Furniture painting, wood joinery, and everyday workshop use',
    highlights: [
      'Versatile 500ML workshop standard size',
      'Supports smooth consistency for oil-based paints',
      'Practical for brush cleaning and tool maintenance',
    ],
    heightClass: 'h-52 sm:h-60 md:h-68',
  },
  {
    id: '1l',
    label: '1L',
    name: 'TEKNAS Turpentine Oil — 1L',
    image: '/assets/teknas-1l.webp',
    tagline: 'Extended Project Capacity',
    description:
      'Designed for larger wood, furniture, and metal painting projects requiring sustained solvent supply.',
    usageNote: 'Full 1-litre bottle engineered for continuous site use.',
    container: 'Tall 1-Litre Bottle with Ribbed Screw Cap',
    idealFor: 'Multi-coat wood, door, and metal painting projects',
    highlights: [
      'Full 1L capacity for sustained site work',
      'Ideal for thinning primers and oil-based topcoats',
      'Supports thorough cleaning of rollers, trays, and brushes',
    ],
    heightClass: 'h-60 sm:h-72 md:h-80',
  },
  {
    id: '5l',
    label: '5L',
    name: 'TEKNAS Turpentine Oil — 5L',
    image: '/assets/teknas-5l.webp',
    tagline: 'Heavy-Duty Contractor Jug',
    description:
      'High-volume 5L container with integrated top carry handle for professional crews and industrial painting workflows.',
    usageNote: 'Moulded ergonomic handle with secure screw cap.',
    container: '5-Litre Jug with Integrated Top Carry Handle',
    idealFor: 'Contractors, fabrication yards, and high-volume site work',
    highlights: [
      'High-capacity 5L contractor jug',
      'Integrated carry handle for safe transport and pouring',
      'Built for continuous thinning and equipment cleaning',
    ],
    heightClass: 'h-64 sm:h-76 md:h-88',
  },
];

export const SAFETY_GUIDELINES = [
  {
    icon: 'Wind',
    text: 'Use in a well-ventilated area.',
  },
  {
    icon: 'Flame',
    text: 'Keep away from flames, sparks and heat.',
  },
  {
    icon: 'EyeOff',
    text: 'Avoid inhalation and direct skin or eye contact.',
  },
  {
    icon: 'HardHat',
    text: 'Wear appropriate protective equipment.',
  },
  {
    icon: 'Lock',
    text: 'Keep the container tightly closed.',
  },
  {
    icon: 'AlertTriangle',
    text: 'Store away from children and ignition sources.',
  },
];

export const FAQ_ITEMS = [
  {
    question: 'What is TEKNAS Turpentine Oil used for?',
    answer:
      'TEKNAS Turpentine Oil is a versatile paint thinner and cleaning solvent commonly used in compatible painting applications for thinning suitable oil-based paints and cleaning brushes and painting tools.',
  },
  {
    question: 'Which packaging sizes are available?',
    answer:
      'TEKNAS Turpentine Oil is available in four packaging options: 200ML, 500ML, 1L bottles, and a 5L jug with an integrated carry handle.',
  },
  {
    question: 'How should I use TEKNAS Turpentine Oil for thinning paint?',
    answer:
      "First confirm that your paint is compatible with turpentine oil, then measure according to the paint manufacturer's recommended quantity, add gradually, and mix thoroughly before applying.",
  },
  {
    question: 'Can it be used to clean brushes and painting equipment?',
    answer:
      'Yes. It helps remove suitable oil-based paint residue from brushes and supports cleaning of compatible painting tools and equipment.',
  },
  {
    question: 'What painting applications is it suited for?',
    answer:
      'It is suitable for compatible furniture painting, wood painting, metal painting, and decorative painting workflows, as well as appropriate surface preparation tasks subject to compatibility.',
  },
  {
    question: 'How should TEKNAS Turpentine Oil be handled and stored?',
    answer:
      'Use in a well-ventilated area, wear appropriate protective equipment, avoid inhalation and direct skin or eye contact, keep the container tightly closed, and store away from flames, sparks, heat, ignition sources, and children.',
  },
];
