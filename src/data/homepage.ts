export interface RecipientItem {
  id: string;
  title: string;
  subtitle: string;
  startingSen: number;
  toneTag: string;
  filterKey: string;
}

export interface StorytellingChapter {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  description: string;
  provenance: string;
  glowColor: string;
}

export interface ReadyMadeCollection {
  id: string;
  slug: string;
  title: string;
  subtitle: string;
  priceSen: number;
  itemCount: number;
  editionBadge: string;
  zoneBadge?: string;
  recipientTags: string[];
  image: string;
  alt: string;
  whatsInside: string[];
}

export interface AtelierBoxTier {
  id: string;
  name: string;
  capacityUnits: number;
  maxWeightKg: string;
  basePriceSen: number;
  dimensions: string;
  idealFor: string;
}

export interface MiraPreviewPrompt {
  id: string;
  prompt: string;
  recipientSummary: string;
  explanation: string;
  items: { name: string; priceSen: number }[];
  boxFeeSen: number;
  totalSen: number;
  zoneNote: string;
}

export interface TestimonialItem {
  id: string;
  quote: string;
  author: string;
  location: string;
  occasion: string;
}

export const RECIPIENT_DISCOVERY_ITEMS: RecipientItem[] = [
  {
    id: "her",
    title: "For Her",
    subtitle: "Fine fragrance, sculptural blooms, jewellery, and silk keepsakes.",
    startingSen: 16800,
    toneTag: "Warm & Refined",
    filterKey: "her",
  },
  {
    id: "him",
    title: "For Him",
    subtitle: "Precision timepieces, smoked woods, and single-origin cacao.",
    startingSen: 17500,
    toneTag: "Grounded & Modern",
    filterKey: "him",
  },
  {
    id: "friend",
    title: "Best Friend",
    subtitle: "Matcha rituals, artisanal candles, and personalised keepsakes.",
    startingSen: 13800,
    toneTag: "Effortless & Personal",
    filterKey: "friend",
  },
  {
    id: "parents",
    title: "Parents",
    subtitle: "Heritage teas, artisanal confections, and calm home accents.",
    startingSen: 19500,
    toneTag: "Respectful & Warm",
    filterKey: "parents",
  },
  {
    id: "colleague",
    title: "Colleague & Client",
    subtitle: "Architectural desk pieces and refined Malaysian gourmet edits.",
    startingSen: 14800,
    toneTag: "Executive & Clean",
    filterKey: "colleague",
  },
  {
    id: "celebrations",
    title: "Festive & Milestones",
    subtitle: "Seasonal editions, anniversaries, convocation, and housewarming.",
    startingSen: 18800,
    toneTag: "Seasonal Atelier",
    filterKey: "celebrations",
  },
];

export const STORYTELLING_CHAPTERS: StorytellingChapter[] = [
  {
    id: "fragrance",
    number: "01",
    title: "Fragrance",
    subtitle: "Scent & Memory",
    description:
      "A smoked-amber Eau de Parfum descends into the obsidian box—warm oud, white tea, and brushed brass crafted to linger long after the moment passes.",
    provenance: "Small-Batch Extrait · Smoked Glass & Brass",
    glowColor: "#C89B62",
  },
  {
    id: "accessories",
    number: "02",
    title: "Accessories",
    subtitle: "Timepieces & Jewellery",
    description:
      "A dress wristwatch rotates to catch the light before settling into its velvet cushion, joined beside it by a delicate brushed-gold chain bracelet.",
    provenance: "Combined Edit · Watchmaking & Fine Links",
    glowColor: "#D4AF72",
  },
  {
    id: "flowers",
    number: "03",
    title: "Flowers",
    subtitle: "Sculptural Blooms",
    description:
      "Warm ivory-blush and muted rose blooms with silver eucalyptus descend with natural depth—balanced, inclusive, and free of cliché.",
    provenance: "Atelier Botanicals · Preserved & Fresh Stems",
    glowColor: "#8C4A58",
  },
  {
    id: "chocolates",
    number: "04",
    title: "Chocolates & Personalisation",
    subtitle: "Cacao & Handwritten Words",
    description:
      "Single-origin Pahang dark cacao pralines settle beside an uncoated ivory cotton card bearing your handwritten-style message and a gold wax seal.",
    provenance: "Pahang 70% Cacao · Textured Cotton Card",
    glowColor: "#6B4226",
  },
  {
    id: "completed",
    number: "05",
    title: "YOUR GIFT SET IS READY.",
    subtitle: "Every detail, thoughtfully chosen.",
    description:
      "Champagne satin ribbon completes the composition as every piece rests in harmony inside one signature AUREVÉ rigid box.",
    provenance: "Signature Obsidian Box · Price-Hidden Gift Slip",
    glowColor: "#D4AF72",
  },
];

export const READY_MADE_COLLECTIONS: ReadyMadeCollection[] = [
  {
    id: "crimson-velvet",
    slug: "crimson-velvet-keepsake-set",
    title: "Crimson Velvet Keepsake Set",
    subtitle: "Deep crimson velvet box with champagne bow, amber parfum, heart pendant, lipstick & red rose.",
    priceSen: 24800,
    itemCount: 4,
    editionBadge: "Collection for Her",
    recipientTags: ["her", "friend"],
    image: "/images/catalog/her-box-2.jpg",
    alt: "Crimson Velvet Keepsake Set in deep red velvet box with champagne bow",
    whatsInside: [
      "Faceted Amber Glass Parfum Flacon",
      "Gold & Pearl Heart Pendant Necklace",
      "Deep Crimson Rose Stem & Red Lipstick",
      "Champagne-Bowed Crimson Velvet Box",
    ],
  },
  {
    id: "espresso-executive",
    slug: "espresso-leather-executive-box",
    title: "Espresso Leather Executive Box",
    subtitle: "Stitched espresso-brown suede box with cream-dial watch, driving gloves, wallet, belt & amber parfum.",
    priceSen: 29800,
    itemCount: 4,
    editionBadge: "Collection for Him",
    recipientTags: ["him", "colleague", "parents"],
    image: "/images/catalog/him-box-4.jpg",
    alt: "Espresso Leather Executive Box in stitched brown suede with watch, wallet, belt, and amber parfum",
    whatsInside: [
      "Cream-Dial Gold Dress Watch",
      "Espresso Driving Gloves, Wallet & Belt",
      "Amber Glass Eau de Parfum Flacon",
      "Fountain Pen & Leather Key Fob",
    ],
  },
  {
    id: "sage-atelier",
    slug: "sage-atelier-gift-box",
    title: "Sage Atelier Gift Box",
    subtitle: "Soft sage-green rigid box with sage satin bow, woven zip wallet, gold-mesh watch & parfum flacon.",
    priceSen: 21800,
    itemCount: 4,
    editionBadge: "Collection for Her",
    recipientTags: ["her", "friend", "colleague"],
    image: "/images/catalog/her-box-3.jpg",
    alt: "Sage Atelier Gift Box in soft sage green with wallet, gold-mesh watch, and glass perfume bottle",
    whatsInside: [
      "Woven Sage Zip Wallet with Bow Clasp",
      "Gold-Mesh Bracelet Dress Watch",
      "Clear Glass Eau de Parfum Flacon",
      "Sage Satin Ribbon & Ivory Gift Card",
    ],
  },
  {
    id: "blush-satin",
    slug: "rose-velvet-edition-set",
    title: "Champagne & Noir Heart Jewellery Box",
    subtitle: "Champagne-ivory keepsake box with rectangular gold-and-black watch and matching heart jewellery set.",
    priceSen: 23800,
    itemCount: 4,
    editionBadge: "Collection for Her",
    recipientTags: ["her", "friend"],
    image: "/images/catalog/her-box-4.jpg",
    alt: "Champagne & Noir Heart Jewellery Box with rectangular watch and heart jewellery set",
    whatsInside: [
      "Rectangular Gold & Black Dress Watch",
      "Pavé Heart Bangle & Ring",
      "Black & Gold Heart Necklace & Earrings",
    ],
  },
  {
    id: "charcoal-essential",
    slug: "charcoal-essential-gift-box",
    title: "Midnight Navy Velvet Executive Box",
    subtitle: "Deep navy velvet box with silver wristwatch, navy leather wallets, fountain pen, cufflinks & parfum.",
    priceSen: 23500,
    itemCount: 4,
    editionBadge: "Collection for Him",
    recipientTags: ["him", "colleague"],
    image: "/images/catalog/him-box-3.jpg",
    alt: "Midnight Navy Velvet Executive Box with silver wristwatch and navy leather wallets",
    whatsInside: [
      "Brushed Silver Dress Wristwatch",
      "Navy Leather Wallets & Fountain Pen",
      "Sapphire Cufflinks & Clear Glass Parfum",
    ],
  },
  {
    id: "obsidian-gentleman",
    slug: "obsidian-gentleman-gift-box",
    title: "Obsidian & Gold Gentleman Box",
    subtitle: "Matte black & gold-ribbon box with taupe suede lining, watch, wallet, parfum & scarf.",
    priceSen: 24500,
    itemCount: 4,
    editionBadge: "Collection for Him",
    recipientTags: ["him", "colleague", "parents"],
    image: "/images/catalog/him-box-1.jpg",
    alt: "Obsidian & Gold Gentleman Box in matte black with taupe suede lining",
    whatsInside: [
      "Black & Gold Dress Watch",
      "Amber Glass Parfum Flacon",
      "Black Leather Wallet, Chocolates & Charcoal Scarf",
    ],
  },
];

export const ATELIER_BOX_TIERS: AtelierBoxTier[] = [
  {
    id: "petite",
    name: "Petite Box",
    capacityUnits: 6,
    maxWeightKg: "1.5 kg",
    basePriceSen: 1800,
    dimensions: "20 × 20 × 9 cm",
    idealFor: "2–3 intimate keepsakes (e.g., Perfume + Chocolate)",
  },
  {
    id: "signature",
    name: "Signature Box",
    capacityUnits: 12,
    maxWeightKg: "3.5 kg",
    basePriceSen: 2800,
    dimensions: "28 × 24 × 11 cm",
    idealFor: "4–5 balanced pieces across Fragrance, Accessories, Flowers & Cacao",
  },
  {
    id: "grand",
    name: "Grand Box",
    capacityUnits: 20,
    maxWeightKg: "6.0 kg",
    basePriceSen: 3800,
    dimensions: "34 × 28 × 13 cm",
    idealFor: "6–8 milestone pieces for anniversaries & family celebrations",
  },
];

export const MIRA_PREVIEW_PROMPTS: MiraPreviewPrompt[] = [
  {
    id: "birthday-kl",
    prompt: "Thoughtful birthday gift for my best friend in KL under RM 200",
    recipientSummary: "Best Friend · Birthday · Kuala Lumpur · Budget ≤ RM 200",
    explanation:
      "Selected pieces inspired by our Sage Atelier Gift Box that fit comfortably together, pairing a minimalist watch with a fine fragrance and artisanal pralines for KL delivery.",
    items: [
      { name: "Uji Matcha Ceremonial Tin (30g)", priceSen: 6800 },
      { name: "Amber Sandalwood Soy Candle", priceSen: 7200 },
      { name: "Pahang 70% Dark Cacao Pralines", priceSen: 3800 },
    ],
    boxFeeSen: 1800,
    totalSen: 19600,
    zoneNote: "Eligible for Same-Day Klang Valley delivery",
  },
  {
    id: "anniversary-him",
    prompt: "Anniversary box for my partner who likes coffee and minimal design",
    recipientSummary: "Partner · Anniversary · Minimalist & Coffee · Budget ~RM 230",
    explanation:
      "Composed a Signature Box balancing our Matte Obsidian Tumbler with Smoked Cedar Extrait and Sea-Salt Cacao—sophisticated, practical, and tailored for daily use.",
    items: [
      { name: "Matte Obsidian Insulated Tumbler", priceSen: 8500 },
      { name: "Smoked Cedar & Bergamot Extrait", priceSen: 7800 },
      { name: "Pahang Sea-Salt Dark Chocolate Bar", priceSen: 3500 },
    ],
    boxFeeSen: 2800,
    totalSen: 22600,
    zoneNote: "Ships nationwide across Peninsular Malaysia",
  },
  {
    id: "parents-outstation",
    prompt: "Refined thank-you gift for parents in Penang",
    recipientSummary: "Parents · Appreciation · Penang (Outstation)",
    explanation:
      "Selected courier-safe artisanal pieces tailored for Penang transit, pairing White Tea Linen Mist with gilded Medjool dates and gula melaka shortbread.",
    items: [
      { name: "Medjool Stuffed Dates in Gold Tin", priceSen: 7800 },
      { name: "Artisanal Gula Melaka Shortbread", priceSen: 4800 },
      { name: "White Tea & Fig Linen Mist", priceSen: 6400 },
    ],
    boxFeeSen: 2800,
    totalSen: 21800,
    zoneNote: "Courier-safe for Penang (1–3 Business Days)",
  },
];

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: "t1",
    quote:
      "Finally a Malaysian gifting brand that feels like a design atelier instead of a noisy marketplace. My sister kept the obsidian box on her dresser.",
    author: "Aina N.",
    location: "Bangsar South, Kuala Lumpur",
    occasion: "Sister's 27th Birthday",
  },
  {
    id: "t2",
    quote:
      "Knowing immediately which pieces travel safely to my parents in Ipoh—and seeing the exact composition before checkout—saved me hours of guessing.",
    author: "Haziq R.",
    location: "Petaling Jaya, Selangor",
    occasion: "Parents' Anniversary",
  },
  {
    id: "t3",
    quote:
      "The Espresso Leather Executive Box was genuinely sleek—balanced, modern, and understated. Even the wax-sealed cotton card felt considered.",
    author: "Mei Ling C.",
    location: "George Town, Penang",
    occasion: "Partner's Promotion",
  },
  {
    id: "t4",
    quote:
      "Mira narrowed down three real combinations within my RM 200 budget in seconds and even helped me write a card that didn't sound generic.",
    author: "Devika S.",
    location: "Subang Jaya, Selangor",
    occasion: "Best Friend's Convocation",
  },
];
