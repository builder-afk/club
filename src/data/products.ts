import { Product } from '@/types';
import { OUTERWEAR_PRODUCTS } from './outerwear';
import { LOOKBOOK_PRODUCTS } from './lookbookPieces';

export const PRODUCTS: Product[] = [
  {
    id: 'prod-01',
    name: "YUXUS Blaze Linen Wide-Leg Pants",
    category: 'ethnic',
    categoryLabel: "Trousers",
    gender: 'women',
    collection: "Everyday Bottoms",
    tag: 'New Arrival',
    priceNote: 'Enquire on WhatsApp or visit store',
    priceEstimate: "Everyday Tier",
    description:
      "Breezy cotton-linen wide-leg pants with a drawcord waist, branded cotton cord and a bold red YUXUS print running down the right leg.",
    details: [
      "Cotton-linen blend that stays cool in the heat",
      "Elasticated drawcord waist with branded cord",
      "Red YUXUS print on the right leg",
      "Wide, floor-skimming leg",
    ],
    fabric: "70% Cotton, 30% Linen",
    fit: "Relaxed Wide-Leg Fit",
    sizes: ['S (36)', 'M (38)', 'L (40)', 'XL (42)', 'XXL (44)'],
    colors: [
      { name: "Natural Beige", hex: "#E3D9C6" },
    ],
    images: [
      '/photo/photo-06-linen-yuxus.jpeg',
      '/photo/photo-04-gullyside.jpeg',
    ],
    featured: true,
    newArrival: true,
    season: "FW 2026",
    inStockNotice: 'Available in store. WhatsApp for current size availability.',
    brand: 'manyavar',
  },
  {
    id: 'prod-02',
    name: "Endless Hustle Longsleeve Tee",
    category: 'men',
    categoryLabel: "T-Shirts",
    gender: 'men',
    collection: "Graphic Tees",
    tag: 'Bestseller',
    priceNote: 'Enquire on WhatsApp or visit store',
    priceEstimate: "Everyday Tier",
    description:
      "An off-white longsleeve tee covered in a repeated hand-drawn \"Endless Hustle\" script across the back and sleeves.",
    details: [
      "Soft midweight cotton jersey",
      "All-over black script print on the back",
      "Long sleeves with ribbed cuffs",
      "Oversized, dropped-shoulder cut",
    ],
    fabric: "100% Cotton Jersey",
    fit: "Relaxed Oversized Fit",
    sizes: ['38 (S)', '40 (M)', '42 (L)', '44 (XL)', '46 (XXL)'],
    colors: [
      { name: "Off White", hex: "#F1EEE8" },
    ],
    images: [
      '/photo/photo-04-gullyside.jpeg',
      '/photo/photo-08-streetwear-red.jpeg',
    ],
    featured: true,
    newArrival: false,
    season: "FW 2026",
    inStockNotice: 'Full size run in-stock at our showroom.',
    brand: 'peter-england',
  },
  {
    id: 'prod-03',
    name: "Corpus Red-Print Graphic Tee",
    category: 'ethnic',
    categoryLabel: "T-Shirts",
    gender: 'women',
    collection: "Graphic Tees",
    tag: "Street Pick",
    priceNote: 'Enquire on WhatsApp or visit store',
    priceEstimate: "Everyday Tier",
    description:
      "A black heavyweight tee with bold red typography: \"Corpus Concordia\" on the chest and a large \"Thugs\" print across the back.",
    details: [
      "Front chest print and full back print",
      "Heavyweight cotton jersey",
      "Boxy fit with dropped shoulders",
      "Ribbed crew neck",
    ],
    fabric: "100% Heavyweight Cotton",
    fit: "Relaxed Oversized Fit",
    sizes: ['36 (S)', '38 (M)', '40 (L)', '42 (XL)'],
    colors: [
      { name: "Jet Black", hex: "#141414" },
    ],
    images: [
      '/photo/photo-08-streetwear-red.jpeg',
      '/photo/photo-09-sail-tee-1.jpeg',
    ],
    featured: true,
    newArrival: true,
    season: "FW 2026",
    inStockNotice: 'Limited batch in store.',
    brand: 'libas',
  },
  {
    id: 'prod-04',
    name: "Sail Ship Graphic Tee",
    category: 'men',
    categoryLabel: "T-Shirts",
    gender: 'men',
    collection: "Graphic Tees",
    tag: 'Staff Favorite',
    priceNote: 'Enquire on WhatsApp or visit store',
    priceEstimate: "Everyday Tier",
    description:
      "A white oversized tee with a painted sailing ship on rough blue seas across the chest.",
    details: [
      "Large painted ship print on the front",
      "Heavyweight cotton jersey",
      "Boxy fit with dropped shoulders",
      "Ribbed crew neck",
    ],
    fabric: "100% Heavyweight Cotton",
    fit: "Relaxed Oversized Fit",
    sizes: ['38 (S)', '40 (M)', '42 (L)', '44 (XL)', '46 (XXL)'],
    colors: [
      { name: "Optic White", hex: "#F7F7F5" },
    ],
    images: [
      '/photo/photo-09-sail-tee-1.jpeg',
      '/photo/photo-10-sail-tee-2.jpeg',
    ],
    featured: false,
    newArrival: false,
    season: "FW 2026",
    inStockNotice: 'Ready for trial at our store.',
    brand: 'manyavar',
  },
  {
    id: 'prod-05',
    name: "Navigate Script Back-Print Tee",
    category: 'kids',
    categoryLabel: "T-Shirts",
    gender: 'kids',
    collection: "Graphic Tees",
    tag: "Street Pick",
    priceNote: 'Enquire on WhatsApp or visit store',
    priceEstimate: "Everyday Tier",
    description:
      "A white tee with the handwritten line \"You cannot change the wind, but you can navigate the sail\" printed across the upper back.",
    details: [
      "Handwritten script print on the back",
      "Heavyweight cotton jersey",
      "Oversized, dropped-shoulder cut",
      "Ribbed crew neck",
    ],
    fabric: "100% Heavyweight Cotton",
    fit: "Relaxed Oversized Fit",
    sizes: ['2-3 Yrs', '4-5 Yrs', '6-7 Yrs', '8-9 Yrs', '10-11 Yrs'],
    colors: [
      { name: "Optic White", hex: "#F7F7F5" },
    ],
    images: [
      '/photo/photo-10-sail-tee-2.jpeg',
      '/photo/photo-11-sail-tee.jpeg',
    ],
    featured: true,
    newArrival: true,
    season: "FW 2026",
    inStockNotice: "Available in store. WhatsApp for current size availability.",
    brand: 'fabindia',
  },
  {
    id: 'prod-06',
    name: "Light-Wash Wide-Leg Jeans",
    category: 'western',
    categoryLabel: "Jeans",
    gender: 'women',
    collection: "Everyday Bottoms",
    tag: "Staff Favorite",
    priceNote: 'Enquire on WhatsApp or visit store',
    priceEstimate: "Everyday Tier",
    description:
      "Light-wash rigid denim jeans with a high rise and wide, straight leg. Styled here with the Sail Tee.",
    details: [
      "Rigid cotton denim with a soft light wash",
      "High rise with button fly",
      "Classic five-pocket build",
      "Wide leg that falls straight",
    ],
    fabric: "100% Cotton Denim",
    fit: "Relaxed Wide-Leg Fit",
    sizes: ['XS (34)', 'S (36)', 'M (38)', 'L (40)', 'XL (42)'],
    colors: [
      { name: "Light Wash", hex: "#A9BFD3" },
    ],
    images: [
      '/photo/photo-11-sail-tee.jpeg',
      '/photo/photo-12-fall-to-rise.jpeg',
    ],
    featured: false,
    newArrival: true,
    season: "FW 2026",
    inStockNotice: 'Available in sizes S to XL in store.',
    brand: 'global-desi',
  },
  {
    id: 'prod-07',
    name: "Motion Squad Oversized Black Tee",
    category: 'ethnic',
    categoryLabel: "T-Shirts",
    gender: 'women',
    collection: "Graphic Tees",
    tag: "Street Pick",
    priceNote: 'Enquire on WhatsApp or visit store',
    priceEstimate: "Everyday Tier",
    description:
      "A black oversized tee with a white swirl \"Motion Squad\" graphic on the back and a small chest logo.",
    details: [
      "Large back graphic and small front logo",
      "Heavyweight cotton jersey",
      "Extra-boxy fit with dropped shoulders",
      "Unisex sizing",
    ],
    fabric: "100% Heavyweight Cotton",
    fit: "Relaxed Oversized Fit",
    sizes: ['Free Size (6.3m)'],
    colors: [
      { name: "Jet Black", hex: "#141414" },
    ],
    images: [
      '/photo/photo-12-fall-to-rise.jpeg',
      '/photo/photo-01-winter-story.jpeg',
    ],
    featured: true,
    newArrival: false,
    season: "FW 2026",
    inStockNotice: "Available in store. WhatsApp for current size availability.",
    brand: 'manyavar',
  },
  {
    id: 'prod-08',
    name: "Make Good Stories Graphic Tee",
    category: 'men',
    categoryLabel: "T-Shirts",
    gender: 'men',
    collection: "Graphic Tees",
    tag: "Street Pick",
    priceNote: 'Enquire on WhatsApp or visit store',
    priceEstimate: "Everyday Tier",
    description:
      "A white oversized tee with a large brown \"Make Good Stories\" print ringed by \"Bad Decisions\" lettering on the back.",
    details: [
      "Large back print in brown and white",
      "Heavyweight cotton jersey",
      "Boxy fit with dropped shoulders",
      "Unisex sizing",
    ],
    fabric: "100% Heavyweight Cotton",
    fit: "Relaxed Oversized Fit",
    sizes: ['38 (S)', '40 (M)', '42 (L)', '44 (XL)', '46 (XXL)'],
    colors: [
      { name: "Optic White", hex: "#F7F7F5" },
    ],
    images: [
      '/photo/photo-01-winter-story.jpeg',
      '/photo/photo-07-monoic-concrete.jpeg',
    ],
    featured: false,
    newArrival: true,
    season: "FW 2026",
    inStockNotice: 'Multiple colors ready at our store.',
    brand: 'manyavar',
  },
  {
    id: 'prod-09',
    name: "Concrete Dreams Gradient Knit Sweater",
    category: 'ethnic',
    categoryLabel: "Knitwear",
    gender: 'women',
    collection: "Layering Edit",
    tag: 'Daily Comfort',
    priceNote: 'Enquire on WhatsApp or visit store',
    priceEstimate: "Everyday Tier",
    description:
      "A chunky knit sweater that fades from sand to dark brown, from the Concrete Dreams drop.",
    details: [
      "Chunky gauge knit",
      "Sand-to-brown gradient",
      "Ribbed neck, cuffs and hem",
      "Relaxed fit",
    ],
    fabric: "Cotton-Acrylic Knit",
    fit: "Relaxed Fit",
    sizes: ['S (36)', 'M (38)', 'L (40)', 'XL (42)', 'XXL (44)', '3XL (46)'],
    colors: [
      { name: "Sand Brown", hex: "#B89A7A" },
    ],
    images: [
      '/photo/photo-07-monoic-concrete.jpeg',
      '/photo/photo-02-collections.jpeg',
    ],
    featured: false,
    newArrival: false,
    season: "FW 2026",
    inStockNotice: 'Large inventory in-stock at our showroom.',
    brand: 'libas',
  },
  {
    id: 'prod-10',
    name: "Focus Graphic Tee",
    category: 'western',
    categoryLabel: "T-Shirts",
    gender: 'women',
    collection: "Graphic Tees",
    tag: "Street Pick",
    priceNote: 'Enquire on WhatsApp or visit store',
    priceEstimate: "Everyday Tier",
    description:
      "A white oversized tee with an orange \"Focus / Let Me Alone\" portrait print across the back.",
    details: [
      "Large orange back print",
      "Heavyweight cotton jersey",
      "Boxy fit with dropped shoulders",
      "Unisex sizing",
    ],
    fabric: "100% Heavyweight Cotton",
    fit: "Relaxed Oversized Fit",
    sizes: ['XS (34)', 'S (36)', 'M (38)', 'L (40)', 'XL (42)'],
    colors: [
      { name: "Optic White", hex: "#F7F7F5" },
    ],
    images: [
      '/photo/photo-02-collections.jpeg',
      '/photo/photo-03-mardona.jpeg',
    ],
    featured: false,
    newArrival: true,
    season: "FW 2026",
    inStockNotice: 'Available in our showroom.',
    brand: 'allen-solly',
  },
  {
    id: 'prod-11',
    name: "Mardona Vintage Graphic Tee",
    category: 'kids',
    categoryLabel: "T-Shirts",
    gender: 'kids',
    collection: "Graphic Tees",
    tag: "Street Pick",
    priceNote: 'Enquire on WhatsApp or visit store',
    priceEstimate: "Everyday Tier",
    description:
      "A vintage-inspired cream tee with a large portrait print and bold blue \"Mardona\" lettering. Relaxed fit with dropped shoulders and a wide neck rib.",
    details: [
      "High-detail front portrait print",
      "Premium heavyweight cotton",
      "Wide ribbed neck",
      "Oversized fit with dropped shoulders",
    ],
    fabric: "Premium Heavyweight Cotton",
    fit: "Relaxed Oversized Fit",
    sizes: ['3-4 Yrs', '5-6 Yrs', '7-8 Yrs', '9-10 Yrs', '11-12 Yrs'],
    colors: [
      { name: "Washed Cream", hex: "#E6DCC3" },
    ],
    images: [
      '/photo/photo-03-mardona.jpeg',
      '/photo/photo-05-instagram.jpeg',
    ],
    featured: true,
    newArrival: true,
    season: "FW 2026",
    inStockNotice: "Available in store. WhatsApp for current size availability.",
    brand: 'biba',
  },
  {
    id: 'prod-12',
    name: "Tutto Bene Black Zip Jacket",
    category: 'men',
    categoryLabel: "Outerwear",
    gender: 'men',
    collection: "Layering Edit",
    tag: 'Weekend Edit',
    priceNote: 'Enquire on WhatsApp or visit store',
    priceEstimate: "Everyday Tier",
    description:
      "A black zip-up jacket from the Tutto Bene drop, with a clean collar and a boxy, cropped body.",
    details: [
      "Full front zip",
      "Point collar",
      "Boxy, slightly cropped body",
      "Side pockets",
    ],
    fabric: "Cotton-Blend Twill",
    fit: "Boxy Fit",
    sizes: ['38 (S)', '40 (M)', '42 (L)', '44 (XL)'],
    colors: [
      { name: "Jet Black", hex: "#141414" },
    ],
    images: [
      '/photo/photo-05-instagram.jpeg',
      '/photo/photo-13-editorial-17.jpeg',
    ],
    featured: false,
    newArrival: true,
    season: "FW 2026",
    inStockNotice: 'Fresh stock available in our showroom.',
    brand: 'allen-solly',
  },

  // ----------------------------------------------------
  // 28 NEW CURATED FASHION STYLES (PROD-13 TO PROD-40)
  // ----------------------------------------------------

  {
    id: 'prod-13',
    name: "Crew Flame Graphic Tee",
    category: 'ethnic',
    categoryLabel: "T-Shirts",
    gender: 'women',
    collection: "Graphic Tees",
    tag: "Street Pick",
    priceNote: 'Enquire on WhatsApp or visit store',
    priceEstimate: "Everyday Tier",
    description:
      "A black oversized tee with a red flame graphic and white \"Crew\" lettering on the back.",
    details: [
      "Large back print",
      "Heavyweight cotton jersey",
      "Boxy fit with dropped shoulders",
      "Unisex sizing",
    ],
    fabric: "100% Heavyweight Cotton",
    fit: "Relaxed Oversized Fit",
    sizes: ['Free Size (6.3m)'],
    colors: [
      { name: "Jet Black", hex: "#141414" },
    ],
    images: [
      '/photo/photo-13-editorial-17.jpeg',
      '/photo/photo-14-editorial-18.jpeg',
    ],
    featured: true,
    newArrival: true,
    season: "FW 2026",
    inStockNotice: "Available in store. WhatsApp for current size availability.",
    brand: 'fabindia',
  },
  {
    id: 'prod-14',
    name: "R Varsity Graphic Tee",
    category: 'ethnic',
    categoryLabel: "T-Shirts",
    gender: 'women',
    collection: "Graphic Tees",
    tag: "Street Pick",
    priceNote: 'Enquire on WhatsApp or visit store',
    priceEstimate: "Everyday Tier",
    description:
      "A cream oversized tee with a large green varsity-style \"R\" and star on the back.",
    details: [
      "Large green back print",
      "Heavyweight cotton jersey",
      "Boxy fit with dropped shoulders",
      "Unisex sizing",
    ],
    fabric: "100% Heavyweight Cotton",
    fit: "Relaxed Oversized Fit",
    sizes: ['36 (S)', '38 (M)', '40 (L)', '42 (XL)', '44 (XXL)'],
    colors: [
      { name: "Cream", hex: "#EFE5C9" },
      { name: "Washed Black", hex: "#2A2A2A" },
    ],
    images: [
      '/photo/photo-14-editorial-18.jpeg',
      '/photo/photo-15-editorial-19.jpeg',
    ],
    featured: true,
    newArrival: true,
    season: "FW 2026",
    inStockNotice: 'Available for trial in our showroom.',
    brand: 'libas',
  },
  {
    id: 'prod-15',
    name: "Flower Vase Graphic Tee",
    category: 'ethnic',
    categoryLabel: "T-Shirts",
    gender: 'women',
    collection: "Graphic Tees",
    tag: 'Contemporary Chic',
    priceNote: 'Enquire on WhatsApp or visit store',
    priceEstimate: "Everyday Tier",
    description:
      "A white oversized tee with a colourful flower-vase print across the back.",
    details: [
      "Full-colour back print",
      "Heavyweight cotton jersey",
      "Boxy fit with dropped shoulders",
      "Unisex sizing",
    ],
    fabric: "100% Heavyweight Cotton",
    fit: "Relaxed Oversized Fit",
    sizes: ['Free Size (6.3m)'],
    colors: [
      { name: "Optic White", hex: "#F7F7F5" },
    ],
    images: [
      '/photo/photo-15-editorial-19.jpeg',
      '/photo/photo-16-editorial-20.jpeg',
    ],
    featured: false,
    newArrival: true,
    season: "FW 2026",
    inStockNotice: 'Ready in stock at our showroom.',
    brand: 'w-for-woman',
  },
  {
    id: 'prod-16',
    name: "Scripted Cream Cotton Pants",
    category: 'ethnic',
    categoryLabel: "Trousers",
    gender: 'women',
    collection: "Everyday Bottoms",
    tag: "Staff Favorite",
    priceNote: 'Enquire on WhatsApp or visit store',
    priceEstimate: "Everyday Tier",
    description:
      "Cream essential cotton pants with a large brown script print running down the leg.",
    details: [
      "Soft midweight cotton",
      "Brown script print down the leg",
      "Elasticated waist with drawcord",
      "Relaxed straight leg",
    ],
    fabric: "100% Cotton",
    fit: "Relaxed Straight Fit",
    sizes: ['38 (M)', '40 (L)', '42 (XL)', '44 (XXL)'],
    colors: [
      { name: "Cream", hex: "#E8E1D3" },
    ],
    images: [
      '/photo/photo-16-editorial-20.jpeg',
      '/photo/photo-17-merch-design.jpeg',
    ],
    featured: true,
    newArrival: true,
    season: "FW 2026",
    inStockNotice: 'Sizes M to XXL available in store.',
    brand: 'peter-england',
  },
  {
    id: 'prod-17',
    name: "Capsula Print Boxy Tee",
    category: 'ethnic',
    categoryLabel: "T-Shirts",
    gender: 'women',
    collection: "Graphic Tees",
    tag: "Street Pick",
    priceNote: 'Enquire on WhatsApp or visit store',
    priceEstimate: "Everyday Tier",
    description:
      "A white textured boxy tee with a pink-and-black \"Capsula Branding Agency\" print on the back.",
    details: [
      "Textured cotton jersey",
      "Large pink-and-black back print",
      "Small front logo",
      "Boxy, cropped body",
    ],
    fabric: "Textured Cotton Jersey",
    fit: "Boxy Fit",
    sizes: ['36 (S)', '38 (M)', '40 (L)', '42 (XL)', '44 (XXL)'],
    colors: [
      { name: "Optic White", hex: "#F7F7F5" },
    ],
    images: [
      '/photo/photo-17-merch-design.jpeg',
      '/photo/photo-06-linen-yuxus.jpeg',
    ],
    featured: false,
    newArrival: false,
    season: "FW 2026",
    inStockNotice: "Available in store. WhatsApp for current size availability.",
    brand: 'biba',
  },
  {
    id: 'prod-18',
    name: "Essential White Crew Tee",
    category: 'ethnic',
    categoryLabel: "T-Shirts",
    gender: 'women',
    collection: "Graphic Tees",
    tag: 'Trendsetter',
    priceNote: 'Enquire on WhatsApp or visit store',
    priceEstimate: "Everyday Tier",
    description:
      "A clean white heavyweight tee with a small chest print and dropped shoulders. The easy base layer for every look.",
    details: [
      "Heavyweight cotton jersey that holds its shape",
      "Small printed logo on the chest",
      "Dropped shoulders and boxy body",
      "Ribbed crew neck",
    ],
    fabric: "100% Heavyweight Cotton",
    fit: "Relaxed Oversized Fit",
    sizes: ['S-M (Comfort)', 'L-XL (Comfort)', 'XXL (Comfort)'],
    colors: [
      { name: "Optic White", hex: "#F7F7F5" },
    ],
    images: [
      '/photo/photo-06-linen-yuxus.jpeg',
      '/photo/photo-04-gullyside.jpeg',
    ],
    featured: false,
    newArrival: true,
    season: "FW 2026",
    inStockNotice: 'Available in store.',
    brand: 'us-polo',
  },
  {
    id: 'prod-19',
    name: "Cream Relaxed Sweatpants",
    category: 'ethnic',
    categoryLabel: "Trousers",
    gender: 'women',
    collection: "Everyday Bottoms",
    tag: "Staff Favorite",
    priceNote: 'Enquire on WhatsApp or visit store',
    priceEstimate: "Everyday Tier",
    description:
      "Soft cream fleece sweatpants with an elasticated waist and a straight relaxed leg. Pairs with any oversized tee or longsleeve.",
    details: [
      "Brushed cotton fleece inside",
      "Elasticated drawcord waist",
      "Side pockets",
      "Straight, relaxed leg",
    ],
    fabric: "Cotton Fleece",
    fit: "Relaxed Straight Fit",
    sizes: ['Free Size (6.3m)'],
    colors: [
      { name: "Cream", hex: "#E8E1D3" },
      { name: "Heather Grey", hex: "#B9B9B6" },
    ],
    images: [
      '/photo/photo-04-gullyside.jpeg',
      '/photo/photo-08-streetwear-red.jpeg',
    ],
    featured: false,
    newArrival: false,
    season: "FW 2026",
    inStockNotice: "Available in store. WhatsApp for current size availability.",
    brand: 'w-for-woman',
  },
  {
    id: 'prod-20',
    name: "Taupe Wide-Leg Trousers",
    category: 'ethnic',
    categoryLabel: "Trousers",
    gender: 'women',
    collection: "Everyday Bottoms",
    tag: "Staff Favorite",
    priceNote: 'Enquire on WhatsApp or visit store',
    priceEstimate: "Everyday Tier",
    description:
      "Taupe cotton-twill trousers with a wide, straight leg that breaks over the shoe. Easy to wear with a graphic tee.",
    details: [
      "Sturdy cotton twill",
      "Button and zip fly with belt loops",
      "Front and back pockets",
      "Wide, straight leg",
    ],
    fabric: "Cotton Twill",
    fit: "Relaxed Wide-Leg Fit",
    sizes: ['36 (S)', '38 (M)', '40 (L)', '42 (XL)'],
    colors: [
      { name: "Taupe", hex: "#8A7D70" },
    ],
    images: [
      '/photo/photo-08-streetwear-red.jpeg',
      '/photo/photo-09-sail-tee-1.jpeg',
    ],
    featured: true,
    newArrival: true,
    season: "FW 2026",
    inStockNotice: 'Ready for trial in our showroom.',
    brand: 'louis-philippe',
  },

  // ---------------- MENSWEAR EXPANSIONS ----------------

  {
    id: 'prod-21',
    name: "Sage Green Camp-Collar Shirt",
    category: 'men',
    categoryLabel: "Shirts",
    gender: 'men',
    collection: "Everyday Essentials",
    tag: "Staff Favorite",
    priceNote: 'Enquire on WhatsApp or visit store',
    priceEstimate: "Everyday Tier",
    description:
      "A short-sleeve sage green shirt with an open camp collar, chest pocket and a straight hem for wearing untucked.",
    details: [
      "Textured cotton weave",
      "Open camp collar",
      "Single chest pocket",
      "Straight hem with side vents",
    ],
    fabric: "Textured Cotton",
    fit: "Relaxed Fit",
    sizes: ['38 (S)', '40 (M)', '42 (L)', '44 (XL)', '46 (XXL)'],
    colors: [
      { name: "Sage Green", hex: "#7A8C74" },
    ],
    images: [
      "/categories/cat_shirts.jpg",
    ],
    featured: true,
    newArrival: true,
    season: "FW 2026",
    inStockNotice: "Available in store. WhatsApp for current size availability.",
    brand: 'peter-england',
  },
  {
    id: 'prod-22',
    name: "Vintage Athletic Rugby Polo",
    category: 'men',
    categoryLabel: "Polos",
    gender: 'men',
    collection: "Everyday Essentials",
    tag: "Staff Favorite",
    priceNote: 'Enquire on WhatsApp or visit store',
    priceEstimate: "Everyday Tier",
    description:
      "A plum long-sleeve rugby polo with a white collar and an embroidered \"Vintage Athletic Club\" crest.",
    details: [
      "Heavyweight cotton jersey",
      "Contrast white woven collar",
      "Embroidered chest crest",
      "Long sleeves with ribbed cuffs",
    ],
    fabric: "Heavyweight Cotton Jersey",
    fit: "Relaxed Fit",
    sizes: ['38 (S)', '40 (M)', '42 (L)', '44 (XL)', '46 (XXL)'],
    colors: [
      { name: "Plum", hex: "#4B2346" },
    ],
    images: [
      "/categories/cat_polos.jpg",
    ],
    featured: false,
    newArrival: true,
    season: "FW 2026",
    inStockNotice: 'Full color range in store.',
    brand: 'biba',
  },
  {
    id: 'prod-23',
    name: "Dusty Blue Camp-Collar Shirt",
    category: 'men',
    categoryLabel: "Shirts",
    gender: 'men',
    collection: "Everyday Essentials",
    tag: 'Smart Casual',
    priceNote: 'Enquire on WhatsApp or visit store',
    priceEstimate: "Everyday Tier",
    description:
      "A short-sleeve dusty blue shirt with an open camp collar and chest pocket. Also available in extended sizes.",
    details: [
      "Textured cotton weave",
      "Open camp collar",
      "Single chest pocket",
      "Straight hem with side vents",
    ],
    fabric: "Textured Cotton",
    fit: "Relaxed Fit",
    sizes: ['38 (S)', '40 (M)', '42 (L)', '44 (XL)'],
    colors: [
      { name: "Dusty Blue", hex: "#6F7FA3" },
    ],
    images: [
      "/categories/cat_plussize.jpg",
    ],
    featured: false,
    newArrival: false,
    season: "FW 2026",
    inStockNotice: 'In store now.',
    brand: 'allen-solly',
  },
  {
    id: 'prod-24',
    name: "Brown Relaxed Track Pants",
    category: 'men',
    categoryLabel: "Trousers",
    gender: 'men',
    collection: "Everyday Bottoms",
    tag: 'Pure Cotton',
    priceNote: 'Enquire on WhatsApp or visit store',
    priceEstimate: "Everyday Tier",
    description:
      "Brown track pants with an elasticated waist, a small leg patch and a relaxed straight leg.",
    details: [
      "Elasticated drawcord waist",
      "Woven patch on the leg",
      "Side pockets",
      "Relaxed straight leg",
    ],
    fabric: "Cotton-Poly Twill",
    fit: "Relaxed Straight Fit",
    sizes: ['38 (S)', '40 (M)', '42 (L)', '44 (XL)', '46 (XXL)'],
    colors: [
      { name: "Chocolate Brown", hex: "#5B4636" },
    ],
    images: [
      '/photo/photo-12-fall-to-rise.jpeg',
      '/photo/photo-01-winter-story.jpeg',
    ],
    featured: false,
    newArrival: false,
    season: "FW 2026",
    inStockNotice: 'Wide stock available at our store.',
    brand: 'w-for-woman',
  },
  {
    id: 'prod-25',
    name: "Light-Wash Straight Jeans",
    category: 'men',
    categoryLabel: "Jeans",
    gender: 'men',
    collection: "Everyday Bottoms",
    tag: "Staff Favorite",
    priceNote: 'Enquire on WhatsApp or visit store',
    priceEstimate: "Everyday Tier",
    description:
      "Everyday light-wash jeans with a straight leg and slight fading. The easy pair for every graphic tee.",
    details: [
      "Cotton denim with natural fading",
      "Button fly and five pockets",
      "Mid rise",
      "Straight leg",
    ],
    fabric: "100% Cotton Denim",
    fit: "Relaxed Straight Fit",
    sizes: ['38 (S)', '40 (M)', '42 (L)', '44 (XL)', '46 (XXL)'],
    colors: [
      { name: "Light Wash", hex: "#A9BFD3" },
    ],
    images: [
      "/categories/cat_jeans.jpg",
      "/photo/photo-01-winter-story.jpeg",
    ],
    featured: false,
    newArrival: true,
    season: "FW 2026",
    inStockNotice: 'Available in our showroom.',
    brand: 'monte-carlo',
  },
  {
    id: 'prod-26',
    name: "Concrete Dreams Speckled Knit Sweater",
    category: 'men',
    categoryLabel: "Knitwear",
    gender: 'men',
    collection: "Layering Edit",
    tag: "Staff Favorite",
    priceNote: 'Enquire on WhatsApp or visit store',
    priceEstimate: "Everyday Tier",
    description:
      "A black and white speckled knit sweater from the Concrete Dreams drop, with a spray-paint effect across the body.",
    details: [
      "Chunky gauge knit",
      "Black-and-white speckled pattern",
      "Ribbed neck, cuffs and hem",
      "Relaxed fit",
    ],
    fabric: "Cotton-Acrylic Knit",
    fit: "Relaxed Fit",
    sizes: ['38 (S)', '40 (M)', '42 (L)', '44 (XL)', '46 (XXL)'],
    colors: [
      { name: "Black & White", hex: "#3A3A3A" },
    ],
    images: [
      '/photo/photo-07-monoic-concrete.jpeg',
      '/photo/photo-02-collections.jpeg',
    ],
    featured: false,
    newArrival: false,
    season: "FW 2026",
    inStockNotice: 'Ready for trial at our store.',
    brand: 'raymond',
  },
  {
    "id": "prod-shoe-01",
    "name": "JD Sports Classic Court Sneaker",
    "hindiName": "जेडी स्पोर्ट्स क्लासिक कोर्ट स्नीकर",
    "category": "footwear",
    "categoryLabel": "Footwear & Sneakers",
    "gender": "unisex",
    "collection": "Footwear & Sneakers",
    "tag": "Trending",
    "subCategory": "Low Top Sneakers",
    "priceNote": "Everyday court essential",
    "priceEstimate": "Footwear Tier",
    "description": "Clean low-profile court silhouette crafted with smooth leather, reinforced stitching, and durable gum rubber sole.",
    "details": [
      "Smooth nappa leather upper with perforated toe box",
      "Padded tongue with branded heritage woven label",
      "Durable cupsole construction with traction grooves",
      "Cushioned insole for all-day comfort"
    ],
    "fabric": "Smooth Nappa Leather & Rubber Cupsole",
    "fit": "True to Size Low Fit",
    "sizes": [
      "UK 7",
      "UK 8",
      "UK 9",
      "UK 10",
      "UK 11"
    ],
    "colors": [
      {
        "name": "Classic White & Green",
        "hex": "#2E8B57"
      }
    ],
    "images": [
      "/sneakers/jd-sports-classic-court.jpg"
    ],
    "featured": true,
    "newArrival": true,
    "season": "All-Season Court",
    "inStockNotice": "Full shoe size run available at Clubhouse.",
    "brand": "allen-solly"
  },
  {
    "id": "prod-shoe-02",
    "name": "Aveline Brown Ballet Sneaker",
    "hindiName": "एवेलिन ब्राउन बैले स्नीकर",
    "category": "footwear",
    "categoryLabel": "Footwear & Sneakers",
    "gender": "women",
    "collection": "Footwear & Sneakers",
    "tag": "Trending",
    "banner": "RETRO EVERYDAY BALLET SILHOUETTE",
    "subCategory": "Women Low Top Sneakers",
    "priceNote": "Viral ballet-sneaker crossover",
    "priceEstimate": "Footwear Tier",
    "description": "Feminine low-profile ballet sneaker combining retro brown suede, delicate lace ribbons, and flexible driving gum sole.",
    "details": [
      "Chocolate brown split cow suede with satin ribbon laces",
      "Ultra-thin flexible driving gum rubber sole",
      "Soft leather footbed with arch support",
      "Elasticated collar for glove-like slip-on fit"
    ],
    "fabric": "Split Suede Leather & Driving Gum Rubber",
    "fit": "Snug Ballet Profile",
    "sizes": [
      "UK 4",
      "UK 5",
      "UK 6",
      "UK 7",
      "UK 8"
    ],
    "colors": [
      {
        "name": "Espresso Brown & Cream",
        "hex": "#4B3621"
      }
    ],
    "images": [
      "/sneakers/aveline-brown-ballet-sneaker.jpg"
    ],
    "featured": true,
    "newArrival": true,
    "season": "Viral Aesthetic Edit",
    "inStockNotice": "In-stock now at our showroom.",
    "brand": "us-polo"
  },
  {
    "id": "prod-shoe-03",
    "name": "Chic Summer Samba Court Sneaker",
    "hindiName": "चिक समर साम्बा कोर्ट स्नीकर",
    "category": "footwear",
    "categoryLabel": "Footwear & Sneakers",
    "gender": "unisex",
    "collection": "Footwear & Sneakers",
    "tag": "Bestseller",
    "banner": "SUMMER CLASSIC COURT EDITION",
    "subCategory": "Low Top Sneakers",
    "priceNote": "Summer terrace classic",
    "priceEstimate": "Footwear Tier",
    "description": "Lightweight summer samba edition with buttery soft leather, suede T-toe overlay, and authentic dark gum sole.",
    "details": [
      "Full-grain white leather with suede T-toe reinforcement",
      "Classic serrated 3-stripe styling in summer tones",
      "Translucent dark gum rubber outsole with pivot circle",
      "Ortholite padded sockliner"
    ],
    "fabric": "Calfskin Leather, Suede & Dark Gum Rubber",
    "fit": "Regular Tailored Fit",
    "sizes": [
      "UK 6",
      "UK 7",
      "UK 8",
      "UK 9",
      "UK 10",
      "UK 11"
    ],
    "colors": [
      {
        "name": "Chic White & Tan",
        "hex": "#FDFBF7"
      }
    ],
    "images": [
      "/sneakers/chic-summer-samba.jpg"
    ],
    "featured": true,
    "newArrival": false,
    "season": "Summer Terrace Edit",
    "inStockNotice": "Popular item. High demand.",
    "brand": "flying-machine"
  },
  {
    "id": "prod-shoe-04",
    "name": "Two-Tone Lace-Up Skate Shoe",
    "hindiName": "टू-टोन लेस-अप स्केट शू",
    "category": "footwear",
    "categoryLabel": "Footwear & Sneakers",
    "gender": "women",
    "collection": "Footwear & Sneakers",
    "tag": "Lifestyle",
    "subCategory": "Women Low Top Sneakers",
    "priceNote": "Everyday casual skate low",
    "priceEstimate": "Footwear Tier",
    "description": "Casual two-tone lace-up low-top with cushioned tongue, grippy flat outsole, and clean color-blocked styling.",
    "details": [
      "Dual-tone canvas and synthetic leather upper",
      "Padded foam collar and tongue for skate comfort",
      "Flat vulcanized gum sole for board feel",
      "Reinforced ollie zone stitching"
    ],
    "fabric": "Canvas, Synthetic Leather & Vulcanized Rubber",
    "fit": "Relaxed Skate Fit",
    "sizes": [
      "UK 4",
      "UK 5",
      "UK 6",
      "UK 7",
      "UK 8"
    ],
    "colors": [
      {
        "name": "Two-Tone Pastel & White",
        "hex": "#EAEAEA"
      }
    ],
    "images": [
      "/sneakers/two-tone-lace-skate-shoe.jpg"
    ],
    "featured": false,
    "newArrival": true,
    "season": "Casual Core",
    "inStockNotice": "Full shoe size run available.",
    "brand": "us-polo"
  },
  {
    "id": "prod-shoe-05",
    "name": "Minimalist Beige Everyday Chic Sneaker",
    "hindiName": "मिनिमलिस्ट बेज एवरीडे चिक स्नीकर",
    "category": "footwear",
    "categoryLabel": "Footwear & Sneakers",
    "gender": "women",
    "collection": "Footwear & Sneakers",
    "tag": "Lifestyle",
    "banner": "MINIMALIST EVERYDAY CHIC",
    "subCategory": "Women Low Top Sneakers",
    "priceNote": "Clean quiet luxury palette",
    "priceEstimate": "Footwear Tier",
    "description": "Ultra-refined monochrome beige court sneaker crafted for effortless daily styling with monochromatic stitching and slim profile.",
    "details": [
      "Soft monochrome sand beige nappa leather upper",
      "Tonal beige waxed cotton laces",
      "Streamlined slim rubber cupsole",
      "Breathable calf leather lining"
    ],
    "fabric": "100% Nappa Leather & Slim Rubber",
    "fit": "Slim Profile Low Fit",
    "sizes": [
      "UK 4",
      "UK 5",
      "UK 6",
      "UK 7",
      "UK 8"
    ],
    "colors": [
      {
        "name": "Warm Beige & Oat",
        "hex": "#F5F5DC"
      }
    ],
    "images": [
      "/sneakers/minimalist-beige-chic.jpg"
    ],
    "featured": true,
    "newArrival": true,
    "season": "Quiet Luxury Edit",
    "inStockNotice": "In-stock now at our showroom.",
    "brand": "us-polo"
  },
  {
    "id": "prod-shoe-06",
    "name": "New Balance Low-Profile Vibrant Runner",
    "hindiName": "न्यू बैलेंस लो-प्रोफाइल वाइब्रेंट रनर",
    "category": "footwear",
    "categoryLabel": "Footwear & Sneakers",
    "gender": "unisex",
    "collection": "Footwear & Sneakers",
    "tag": "Trending",
    "banner": "VIBRANT LOW PROFILE EDIT",
    "subCategory": "Low Top Sneakers",
    "priceNote": "Trend-setting low profile update",
    "priceEstimate": "Footwear Tier",
    "description": "Dynamic low-profile running silhouette in vibrant colorway with heritage N branding, lightweight EVA wedge, and studded rubber outsole.",
    "details": [
      "Layered nylon ripstop with pigskin suede overlays",
      "Vibrant retro racing color accents",
      "Die-cut EVA foam wedge for responsive cushion",
      "Iconic wraparound studded rubber tread"
    ],
    "fabric": "Suede, Ripstop Nylon & EVA Wedge",
    "fit": "Athletic Low-Profile Fit",
    "sizes": [
      "UK 6",
      "UK 7",
      "UK 8",
      "UK 9",
      "UK 10",
      "UK 11"
    ],
    "colors": [
      {
        "name": "Vibrant Multi & Slate",
        "hex": "#FF4500"
      }
    ],
    "images": [
      "/sneakers/new-balance-vibrant-low.jpg"
    ],
    "featured": true,
    "newArrival": true,
    "season": "Runner Vault 2026",
    "inStockNotice": "Exclusive release at Clubhouse.",
    "brand": "mufti"
  },
  {
    "id": "prod-shoe-07",
    "name": "Nike Air Street Icon Sneaker",
    "hindiName": "नाइकी एयर स्ट्रीट आइकन स्नीकर",
    "category": "footwear",
    "categoryLabel": "Footwear & Sneakers",
    "gender": "men",
    "collection": "Footwear & Sneakers",
    "tag": "Performance",
    "banner": "ICONIC AIR STREET CULTURE",
    "subCategory": "Men Low Top Sneakers",
    "priceNote": "Timeless street culture classic",
    "priceEstimate": "Footwear Tier",
    "description": "Legendary street court icon featuring encapsulated Air cushioning, premium stitched leather overlays, and circular pivot outsole.",
    "details": [
      "Crisp leather upper with double-stitched durability",
      "Encapsulated Air-Sole unit in heel for lightweight cushioning",
      "Non-marking rubber cupsole with pivot circle",
      "Padded collar for snug ankle comfort"
    ],
    "fabric": "Full-Grain Leather & Air Rubber Sole",
    "fit": "Classic Tailored Fit",
    "sizes": [
      "UK 7",
      "UK 8",
      "UK 9",
      "UK 10",
      "UK 11"
    ],
    "colors": [
      {
        "name": "Triple White & Navy",
        "hex": "#FFFFFF"
      }
    ],
    "images": [
      "/sneakers/nike-air-street-icon.jpg"
    ],
    "featured": true,
    "newArrival": false,
    "season": "Street Core",
    "inStockNotice": "Fast-moving icon. Check store availability.",
    "brand": "flying-machine"
  },
  {
    "id": "prod-shoe-08",
    "name": "Onitsuka Tiger Mexico 66 Cream Brown",
    "hindiName": "ओनित्सुका टाइगर मेक्सिको 66 क्रीम ब्राउन",
    "category": "footwear",
    "categoryLabel": "Footwear & Sneakers",
    "gender": "unisex",
    "collection": "Footwear & Sneakers",
    "tag": "Bestseller",
    "banner": "ICONIC HERITAGE STRIPES",
    "subCategory": "Low Top Sneakers",
    "priceNote": "Original 1966 Japanese heritage silhouette",
    "priceEstimate": "Footwear Tier",
    "description": "Legendary slim-profile Japanese trainer constructed with premium cream suede, rich espresso leather tiger stripes, and signature heel cross reinforcement.",
    "details": [
      "Buttery cream split cow suede upper",
      "Espresso brown leather Onitsuka Tiger cross stripes",
      "Thin flexible rubber driving sole with herringbone pattern",
      "Fold-over signature heel flap with Tiger branding"
    ],
    "fabric": "100% Split Cow Suede, Leather & Gum Rubber",
    "fit": "Low-Profile Slim Fit",
    "sizes": [
      "UK 6",
      "UK 7",
      "UK 8",
      "UK 9",
      "UK 10",
      "UK 11"
    ],
    "colors": [
      {
        "name": "Cream Beige & Espresso",
        "hex": "#D2B48C"
      }
    ],
    "images": [
      "/sneakers/onitsuka-tiger-mexico-66.jpg"
    ],
    "featured": true,
    "newArrival": true,
    "season": "Heritage Archive 2026",
    "inStockNotice": "In-stock now at our showroom.",
    "brand": "allen-solly"
  },
  {
    "id": "prod-shoe-09",
    "name": "Puma Speedcat Elevated Ice Coffee",
    "hindiName": "प्यूमा स्पीडकैट एलिवेटेड आइस कॉफी",
    "category": "footwear",
    "categoryLabel": "Footwear & Sneakers",
    "gender": "women",
    "collection": "Footwear & Sneakers",
    "tag": "Trending",
    "banner": "MOTORSPORT LOW PROFILE ARCHIVE",
    "subCategory": "Women Low Top Sneakers",
    "priceNote": "Motorsport racing heritage low profile",
    "priceEstimate": "Footwear Tier",
    "description": "Streamlined low-profile motorsport racing shoe in plush ice coffee suede with alpine snow formstrip and wrap-around driving heel.",
    "details": [
      "Plush velvet suede upper with embroidered Puma cat at toe",
      "Alpine snow textural boucle formstrip overlay",
      "Rounded driver heel with wrap-around tread for pedal feel",
      "Ultra low-profile stance for modern slim tailoring"
    ],
    "fabric": "Velvet Suede Leather & Driving Rubber Sole",
    "fit": "Streamlined Slim Racing Fit",
    "sizes": [
      "UK 4",
      "UK 5",
      "UK 6",
      "UK 7",
      "UK 8"
    ],
    "colors": [
      {
        "name": "Ice Coffee & Alpine Snow",
        "hex": "#C2B280"
      }
    ],
    "images": [
      "/sneakers/puma-speedcat-elevated.jpg"
    ],
    "featured": true,
    "newArrival": true,
    "season": "Trending Archive 2026",
    "inStockNotice": "High demand piece. Limited stock.",
    "brand": "us-polo"
  },
  {
    "id": "prod-shoe-10",
    "name": "Adidas Samba OG White & Black",
    "hindiName": "एडीडास साम्बा OG व्हाइट ब्लैक",
    "category": "footwear",
    "categoryLabel": "Footwear & Sneakers",
    "gender": "unisex",
    "collection": "Footwear & Sneakers",
    "tag": "Bestseller",
    "banner": "CLASSIC GUM SOLE FOUNDATION",
    "subCategory": "Low Top Sneakers",
    "priceNote": "The global street wardrobe foundation",
    "priceEstimate": "Footwear Tier",
    "description": "The definitive indoor football shoe turned global streetwear staple. Features smooth full-grain leather, grey suede T-toe, and signature dark gum outsole.",
    "details": [
      "Full-grain leather upper with gritty suede T-toe overlay",
      "Contrasting 3-Stripes and trefoil branded heel tab",
      "Soft leather lining with cushioned footbed",
      "Signature dark honey gum rubber cupsole"
    ],
    "fabric": "Full-Grain Leather, Suede & Dark Honey Gum",
    "fit": "True to Size Slim Fit",
    "sizes": [
      "UK 6",
      "UK 7",
      "UK 8",
      "UK 9",
      "UK 10",
      "UK 11"
    ],
    "colors": [
      {
        "name": "Pristine White & Core Black",
        "hex": "#FFFFFF"
      }
    ],
    "images": [
      "/sneakers/adidas-samba-og-white-black.jpg"
    ],
    "featured": true,
    "newArrival": false,
    "season": "Permanent Essential",
    "inStockNotice": "Full shoe size run available at Clubhouse.",
    "brand": "flying-machine"
  },
  {
    "id": "prod-shoe-11",
    "name": "Street Culture High-Top 10",
    "hindiName": "स्ट्रीट कल्चर हाई-टॉप 10",
    "category": "footwear",
    "categoryLabel": "Footwear & Sneakers",
    "gender": "men",
    "collection": "Footwear & Sneakers",
    "tag": "High Tops",
    "banner": "URBAN HIGH-TOP STREETWEAR",
    "subCategory": "Men High Top Sneakers",
    "priceNote": "Urban skate-court high-top profile",
    "priceEstimate": "Footwear Tier",
    "description": "Padded ankle collar high-top sneaker featuring durable synthetic leather paneling, tonal stitching, and flat traction vulcanized outsole.",
    "details": [
      "High-top supportive collar with dense ankle padding",
      "Durable multi-panel synthetic leather upper",
      "Vulcanized rubber sole with herringbone grip",
      "Reinforced heel counter"
    ],
    "fabric": "Synthetic Leather, Padded Textile & Rubber",
    "fit": "High-Top Ankle Support Fit",
    "sizes": [
      "UK 7",
      "UK 8",
      "UK 9",
      "UK 10",
      "UK 11"
    ],
    "colors": [
      {
        "name": "Off-White & Slate",
        "hex": "#E0E0E0"
      }
    ],
    "images": [
      "/sneakers/street-culture-low-10.jpg"
    ],
    "featured": false,
    "newArrival": true,
    "season": "Street Core",
    "inStockNotice": "In-stock in standard sizes.",
    "brand": "allen-solly"
  },
  {
    "id": "prod-shoe-12",
    "name": "Vintage Suede Court Low 11",
    "hindiName": "विंटेज स्वेड कोर्ट लो 11",
    "category": "footwear",
    "categoryLabel": "Footwear & Sneakers",
    "gender": "unisex",
    "collection": "Footwear & Sneakers",
    "tag": "Trending",
    "subCategory": "Low Top Sneakers",
    "priceNote": "Velvety suede vintage court low",
    "priceEstimate": "Footwear Tier",
    "description": "Warm vintage suede low-top sneaker with retro sidewall piping, padded ankle support, and textured gum bumper.",
    "details": [
      "Split cow suede in warm earthy tone",
      "Padded collar with soft breathable lining",
      "Honey gum rubber outsole with pivot circle",
      "Includes spare flat cotton laces"
    ],
    "fabric": "Split Cow Suede & Gum Rubber",
    "fit": "Classic Court Low Fit",
    "sizes": [
      "UK 6",
      "UK 7",
      "UK 8",
      "UK 9",
      "UK 10",
      "UK 11"
    ],
    "colors": [
      {
        "name": "Sandstone & Tan",
        "hex": "#C2B280"
      }
    ],
    "images": [
      "/sneakers/vintage-suede-court-11.jpg"
    ],
    "featured": true,
    "newArrival": false,
    "season": "Autumn Archive",
    "inStockNotice": "In-stock now at our showroom.",
    "brand": "mufti"
  },
  {
    "id": "prod-shoe-13",
    "name": "Chunky Platform Elevated Sneaker 12",
    "hindiName": "चंकी प्लेटफॉर्म एलिवेटेड स्नीकर 12",
    "category": "footwear",
    "categoryLabel": "Footwear & Sneakers",
    "gender": "women",
    "collection": "Footwear & Sneakers",
    "tag": "Lifestyle",
    "banner": "45MM SCULPTED PLATFORM",
    "subCategory": "Women Low Top Sneakers",
    "priceNote": "Dramatic platform elevation with featherlight comfort",
    "priceEstimate": "Footwear Tier",
    "description": "Sculpted chunky platform sole paired with clean aesthetic paneling. Delivers instant height and modern street proportion.",
    "details": [
      "Layered micro-fiber leather upper with tonal stitch accents",
      "45mm lightweight phylon platform midsole",
      "Shock-absorbing heel crash pad for cloud-like step",
      "High-traction rubber outsole pods"
    ],
    "fabric": "Microfiber Leather & Phylon Compound",
    "fit": "Elevated Platform Fit",
    "sizes": [
      "UK 4",
      "UK 5",
      "UK 6",
      "UK 7",
      "UK 8"
    ],
    "colors": [
      {
        "name": "Bone White & Cloud",
        "hex": "#FAF9F6"
      }
    ],
    "images": [
      "/sneakers/chunky-platform-12.jpg"
    ],
    "featured": true,
    "newArrival": true,
    "season": "Platform Edit 2026",
    "inStockNotice": "Full shoe size run available.",
    "brand": "us-polo"
  },
  {
    "id": "prod-shoe-14",
    "name": "Retro Gum Tread Streetwear Sneaker 13",
    "hindiName": "रेट्रो गम ट्रेड स्ट्रीटवियर स्नीकर 13",
    "category": "footwear",
    "categoryLabel": "Footwear & Sneakers",
    "gender": "men",
    "collection": "Footwear & Sneakers",
    "tag": "Easy-wear",
    "subCategory": "Men Low Top Sneakers",
    "priceNote": "Everyday vulcanized street low",
    "priceEstimate": "Footwear Tier",
    "description": "Rugged vulcanized construction with gum toe cap, heavyweight canvas upper, and cushioned memory foam insole.",
    "details": [
      "Heavyweight 12oz cotton canvas with suede trim",
      "Double-wrap vulcanized foxing tape with gum bumper",
      "Waffle traction pattern rubber sole",
      "Comfort ortholite footbed"
    ],
    "fabric": "Canvas, Suede & Vulcanized Rubber",
    "fit": "Relaxed Low Profile",
    "sizes": [
      "UK 7",
      "UK 8",
      "UK 9",
      "UK 10",
      "UK 11"
    ],
    "colors": [
      {
        "name": "Deep Charcoal & Gum",
        "hex": "#333333"
      }
    ],
    "images": [
      "/sneakers/retro-gum-street-13.jpg"
    ],
    "featured": false,
    "newArrival": false,
    "season": "Street Core",
    "inStockNotice": "In-stock at Clubhouse.",
    "brand": "flying-machine"
  },
  {
    "id": "prod-shoe-15",
    "name": "Heritage Runner Suede Sneaker 14",
    "hindiName": "हेरिटेज रनर स्वेड स्नीकर 14",
    "category": "footwear",
    "categoryLabel": "Footwear & Sneakers",
    "gender": "unisex",
    "collection": "Footwear & Sneakers",
    "tag": "Trending",
    "subCategory": "Low Top Sneakers",
    "priceNote": "1980s heritage marathon silhouette",
    "priceEstimate": "Footwear Tier",
    "description": "Heritage running shoe featuring breathable nylon mesh underlays, genuine suede reinforcements, and dual-density EVA foam midsole.",
    "details": [
      "Open sandwich mesh with split suede panels",
      "Molded TPU heel clip for lateral stability",
      "Flexible treaded rubber running sole",
      "Padded foam collar and woven retro label"
    ],
    "fabric": "Nylon Mesh, Split Suede & EVA Foam",
    "fit": "Athletic Runner Fit",
    "sizes": [
      "UK 6",
      "UK 7",
      "UK 8",
      "UK 9",
      "UK 10",
      "UK 11"
    ],
    "colors": [
      {
        "name": "Ash Grey & Navy",
        "hex": "#B2BEB5"
      }
    ],
    "images": [
      "/sneakers/heritage-runner-14.jpg"
    ],
    "featured": true,
    "newArrival": true,
    "season": "Marathon Archive",
    "inStockNotice": "Available now at Clubhouse.",
    "brand": "mufti"
  },
  {
    "id": "prod-shoe-16",
    "name": "Nappa Leather Minimalist Court 15",
    "hindiName": "नापा लेदर मिनिमलिस्ट कोर्ट 15",
    "category": "footwear",
    "categoryLabel": "Footwear & Sneakers",
    "gender": "men",
    "collection": "Footwear & Sneakers",
    "tag": "Easy-wear",
    "subCategory": "Men Low Top Sneakers",
    "priceNote": "Clean minimal wardrobe foundation",
    "priceEstimate": "Footwear Tier",
    "description": "Flawlessly minimalist court silhouette with zero exterior branding, waxed laces, and Italian-style stitched cupsole.",
    "details": [
      "Full-grain calfskin leather with matte treatment",
      "Full leather interior lining for supreme breathability",
      "Stitched cupsole for lifetime durability",
      "Includes two sets of laces (flat & round waxed)"
    ],
    "fabric": "100% Calf Leather & Rubber Cupsole",
    "fit": "Tailored Regular Fit",
    "sizes": [
      "UK 7",
      "UK 8",
      "UK 9",
      "UK 10",
      "UK 11"
    ],
    "colors": [
      {
        "name": "Pure White",
        "hex": "#FFFFFF"
      }
    ],
    "images": [
      "/sneakers/nappa-leather-court-15.jpg"
    ],
    "featured": false,
    "newArrival": false,
    "season": "Permanent Essential",
    "inStockNotice": "In-stock at our showroom.",
    "brand": "allen-solly"
  },
  {
    "id": "prod-shoe-17",
    "name": "Athletic Vintage Track Sneaker 6",
    "hindiName": "एथलेटिक विंटेज ट्रैक स्नीकर 6",
    "category": "footwear",
    "categoryLabel": "Footwear & Sneakers",
    "gender": "men",
    "collection": "Footwear & Sneakers",
    "tag": "Performance",
    "subCategory": "Men Performance Sneakers",
    "priceNote": "Vintage track & field inspired silhouette",
    "priceEstimate": "Footwear Tier",
    "description": "Track-ready performance lifestyle shoe with reinforced side stripes, speed eyelets, and lightweight shock-absorbing outsole.",
    "details": [
      "Ripstop textile with welded TPU reinforcements",
      "Bevelled running wedge with arch support",
      "Aggressive herringbone track rubber outsole",
      "Padded tongue with quick-pull loop"
    ],
    "fabric": "Ripstop Mesh, Synthetic Leather & Rubber",
    "fit": "Performance Athletic Fit",
    "sizes": [
      "UK 7",
      "UK 8",
      "UK 9",
      "UK 10",
      "UK 11"
    ],
    "colors": [
      {
        "name": "Slate Grey & Orange",
        "hex": "#708090"
      }
    ],
    "images": [
      "/sneakers/athletic-vintage-track-6.jpg"
    ],
    "featured": false,
    "newArrival": true,
    "season": "Track Series",
    "inStockNotice": "Full shoe size run available.",
    "brand": "mufti"
  },
  {
    "id": "prod-shoe-18",
    "name": "Retro Canvas Vulcanized Sneaker 7",
    "hindiName": "रेट्रो कैनवस वल्कनाइज्ड स्नीकर 7",
    "category": "footwear",
    "categoryLabel": "Footwear & Sneakers",
    "gender": "unisex",
    "collection": "Footwear & Sneakers",
    "tag": "Easy-wear",
    "subCategory": "Low Top Sneakers",
    "priceNote": "Classic skate low with gum sidewall",
    "priceEstimate": "Footwear Tier",
    "description": "Heavyweight canvas skate sneaker built with reinforced toe bumper, contrast white stitching, and grippy gum sole.",
    "details": [
      "14oz heavyweight natural cotton canvas",
      "Reinforced double-stitched ollie zone",
      "Vulcanized rubber sole with diamond traction",
      "Cushioned arch-support insole"
    ],
    "fabric": "14oz Cotton Canvas & Vulcanized Gum",
    "fit": "Relaxed Skate Fit",
    "sizes": [
      "UK 6",
      "UK 7",
      "UK 8",
      "UK 9",
      "UK 10",
      "UK 11"
    ],
    "colors": [
      {
        "name": "Vintage Black & White",
        "hex": "#111111"
      }
    ],
    "images": [
      "/sneakers/retro-canvas-skate-7.jpg"
    ],
    "featured": false,
    "newArrival": false,
    "season": "Street Core",
    "inStockNotice": "In-stock at Clubhouse.",
    "brand": "flying-machine"
  },
  {
    "id": "prod-shoe-19",
    "name": "Vintage Low-Profile Trainer 9",
    "hindiName": "विंटेज लो-प्रोफाइल ट्रेनर 9",
    "category": "footwear",
    "categoryLabel": "Footwear & Sneakers",
    "gender": "women",
    "collection": "Footwear & Sneakers",
    "tag": "Lifestyle",
    "subCategory": "Women Low Top Sneakers",
    "priceNote": "Soft low-profile vintage trainer",
    "priceEstimate": "Footwear Tier",
    "description": "Feminine low-profile trainer featuring soft pastel suede overlays, lightweight gum sole, and classic court proportions.",
    "details": [
      "Supple split suede in soft vintage pastel tone",
      "Low-profile flexible gum rubber driving sole",
      "Soft fabric inner lining for barefoot wear",
      "Tonal flat cotton laces"
    ],
    "fabric": "Split Suede Leather & Gum Sole",
    "fit": "Slim Low Profile",
    "sizes": [
      "UK 4",
      "UK 5",
      "UK 6",
      "UK 7",
      "UK 8"
    ],
    "colors": [
      {
        "name": "Soft Muted Sage & Cream",
        "hex": "#9CAF88"
      }
    ],
    "images": [
      "/sneakers/vintage-low-trainer-9.jpg"
    ],
    "featured": true,
    "newArrival": true,
    "season": "Pastel Archive",
    "inStockNotice": "In-stock now at our showroom.",
    "brand": "us-polo"
  },
  {
    "id": "prod-shoe-20",
    "name": "Golden Goose Superstar Distressed Suede",
    "hindiName": "गोल्डन गूज सुपरस्टार डिस्ट्रेस्ड स्वेड",
    "category": "footwear",
    "categoryLabel": "Footwear & Sneakers",
    "gender": "unisex",
    "collection": "Footwear & Sneakers",
    "tag": "Trending",
    "banner": "HANDCRAFTED VINTAGE DISTRESSED",
    "subCategory": "Low Top Sneakers",
    "priceNote": "Artisanal Italian distressed icon",
    "priceEstimate": "Luxury Tier",
    "description": "Iconic olive green distressed suede low-top with contrasting white leather signature star, handcrafted pre-scuffed vintage finish, and gold foil lettering.",
    "details": [
      "Handcrafted olive green brushed suede upper",
      "Smooth white leather signature star emblem and heel tab",
      "Artisanal lived-in distressed treatment on vintage foxing tape",
      "French terry cloth lining with 30mm internal wedge insole"
    ],
    "fabric": "100% Distressed Cow Suede, Calfskin Star & Rubber",
    "fit": "True to Size Italian Fit",
    "sizes": [
      "UK 6",
      "UK 7",
      "UK 8",
      "UK 9",
      "UK 10",
      "UK 11"
    ],
    "colors": [
      {
        "name": "Olive Green & White Star",
        "hex": "#556B2F"
      }
    ],
    "images": [
      "/sneakers/golden-goose-superstar.jpg"
    ],
    "featured": true,
    "newArrival": true,
    "season": "Luxury Archive 2026",
    "inStockNotice": "Exclusive release at our flagship store.",
    "brand": "flying-machine"
  },
  {
    "id": "prod-shoe-21",
    "name": "Wales Bonner x Adidas Samba Pony Hair",
    "hindiName": "वेल्स बॉनर एडीडास साम्बा पोनी हेयर",
    "category": "footwear",
    "categoryLabel": "Footwear & Sneakers",
    "gender": "unisex",
    "collection": "Footwear & Sneakers",
    "tag": "Official Collab",
    "banner": "OFFICIAL WALES BONNER COLLAB",
    "subCategory": "Official Collabs Sneakers",
    "priceNote": "Rare collector collaboration release",
    "priceEstimate": "Collab Tier",
    "description": "Coveted collaboration piece crafted with luxurious cream faux pony hair, deep burgundy leather 3-stripes, oversized fold-over tongue, and contrast topstitching.",
    "details": [
      "Rich cream faux pony hair upper with off-white leather overlays",
      "Burgundy leather 3-Stripes with artisanal contrast whipstitch detail",
      "Iconic oversized fold-over ribbed tongue with co-branded patch",
      "Translucent amber gum rubber outsole with collector serial"
    ],
    "fabric": "Faux Pony Hair, Leather Overlays & Amber Gum",
    "fit": "Collector Tailored Low Fit",
    "sizes": [
      "UK 6",
      "UK 7",
      "UK 8",
      "UK 9",
      "UK 10",
      "UK 11"
    ],
    "colors": [
      {
        "name": "Cream Pony Hair & Burgundy",
        "hex": "#800020"
      }
    ],
    "images": [
      "/sneakers/wales-bonner-adidas-samba.jpg"
    ],
    "featured": true,
    "newArrival": true,
    "season": "Collector Collab 2026",
    "inStockNotice": "Very limited collector drop. Maximum 1 pair per customer.",
    "brand": "flying-machine"
  },
  ...OUTERWEAR_PRODUCTS,
  ...LOOKBOOK_PRODUCTS,
];

export const PRODUCT_PRICING: Record<string, { price: number; originalPrice: number; discountPercent: number }> = {
  'prod-01': { price: 2499, originalPrice: 3199, discountPercent: 22 },
  'prod-02': { price: 1899, originalPrice: 2399, discountPercent: 20 },
  'prod-03': { price: 3499, originalPrice: 4499, discountPercent: 22 },
  'prod-04': { price: 2199, originalPrice: 2799, discountPercent: 21 },
  'prod-05': { price: 1499, originalPrice: 1999, discountPercent: 25 },
  'prod-06': { price: 1999, originalPrice: 2499, discountPercent: 20 },
  'prod-07': { price: 3899, originalPrice: 4999, discountPercent: 22 },
  'prod-08': { price: 1799, originalPrice: 2299, discountPercent: 21 },
  'prod-09': { price: 1299, originalPrice: 1699, discountPercent: 24 },
  'prod-10': { price: 2899, originalPrice: 3699, discountPercent: 21 },
  'prod-11': { price: 1599, originalPrice: 1999, discountPercent: 20 },
  'prod-12': { price: 1999, originalPrice: 2499, discountPercent: 20 },
  'prod-13': { price: 4999, originalPrice: 6499, discountPercent: 23 },
  'prod-14': { price: 3999, originalPrice: 5199, discountPercent: 23 },
  'prod-15': { price: 2299, originalPrice: 2999, discountPercent: 23 },
  'prod-16': { price: 3299, originalPrice: 4299, discountPercent: 23 },
  'prod-17': { price: 1899, originalPrice: 2399, discountPercent: 20 },
  'prod-18': { price: 1699, originalPrice: 2199, discountPercent: 22 },
  'prod-19': { price: 2099, originalPrice: 2599, discountPercent: 19 },
  'prod-20': { price: 1399, originalPrice: 1799, discountPercent: 22 },
  'prod-21': { price: 3599, originalPrice: 4699, discountPercent: 23 },
  'prod-22': { price: 2199, originalPrice: 2799, discountPercent: 21 },
  'prod-23': { price: 1799, originalPrice: 2299, discountPercent: 21 },
  'prod-24': { price: 2499, originalPrice: 3199, discountPercent: 22 },
  'prod-25': { price: 1499, originalPrice: 1899, discountPercent: 21 },
  'prod-26': { price: 2299, originalPrice: 2999, discountPercent: 23 },
  'prod-27': { price: 1999, originalPrice: 2499, discountPercent: 20 },
  'prod-28': { price: 1699, originalPrice: 2199, discountPercent: 22 },
  'prod-29': { price: 4499, originalPrice: 5999, discountPercent: 25 },
  'prod-30': { price: 2699, originalPrice: 3499, discountPercent: 23 },
  'prod-31': { price: 3199, originalPrice: 4199, discountPercent: 24 },
  'prod-32': { price: 1799, originalPrice: 2299, discountPercent: 21 },
  'prod-33': { price: 1599, originalPrice: 1999, discountPercent: 20 },
  'prod-34': { price: 2199, originalPrice: 2799, discountPercent: 21 },
  'prod-35': { price: 1899, originalPrice: 2399, discountPercent: 20 },
  'prod-36': { price: 1499, originalPrice: 1899, discountPercent: 21 },
  'prod-37': { price: 2799, originalPrice: 3599, discountPercent: 22 },
  'prod-38': { price: 2399, originalPrice: 2999, discountPercent: 20 },
  'prod-39': { price: 1699, originalPrice: 2199, discountPercent: 22 },
  'prod-40': { price: 3299, originalPrice: 4199, discountPercent: 21 },
  'prod-shoe-01': { price: 3499, originalPrice: 4499, discountPercent: 22 },
  'prod-shoe-02': { price: 3299, originalPrice: 4299, discountPercent: 23 },
  'prod-shoe-03': { price: 3799, originalPrice: 4999, discountPercent: 24 },
  'prod-shoe-04': { price: 2499, originalPrice: 3299, discountPercent: 24 },
  'prod-shoe-05': { price: 2999, originalPrice: 3899, discountPercent: 23 },
  'prod-shoe-06': { price: 4499, originalPrice: 5999, discountPercent: 25 },
  'prod-shoe-07': { price: 4999, originalPrice: 6499, discountPercent: 23 },
  'prod-shoe-08': { price: 4299, originalPrice: 5499, discountPercent: 22 },
  'prod-shoe-09': { price: 3899, originalPrice: 4999, discountPercent: 22 },
  'prod-shoe-10': { price: 3999, originalPrice: 5199, discountPercent: 23 },
  'prod-shoe-11': { price: 3499, originalPrice: 4499, discountPercent: 22 },
  'prod-shoe-12': { price: 2999, originalPrice: 3899, discountPercent: 23 },
  'prod-shoe-13': { price: 3199, originalPrice: 4199, discountPercent: 24 },
  'prod-shoe-14': { price: 2699, originalPrice: 3499, discountPercent: 23 },
  'prod-shoe-15': { price: 3299, originalPrice: 4299, discountPercent: 23 },
  'prod-shoe-16': { price: 2899, originalPrice: 3799, discountPercent: 24 },
  'prod-shoe-17': { price: 3199, originalPrice: 4099, discountPercent: 22 },
  'prod-shoe-18': { price: 2499, originalPrice: 3199, discountPercent: 22 },
  'prod-shoe-19': { price: 2799, originalPrice: 3699, discountPercent: 24 },
  'prod-shoe-20': { price: 5499, originalPrice: 6999, discountPercent: 21 },
  'prod-shoe-21': { price: 5999, originalPrice: 7999, discountPercent: 25 },
};

export function getProductPriceInfo(product: Product) {
  const info = PRODUCT_PRICING[product.id] || { price: 1999, originalPrice: 2499, discountPercent: 20 };
  const price = product.price ?? info.price;
  const originalPrice = product.originalPrice ?? info.originalPrice;
  const discountPercent = product.discountPercent ?? info.discountPercent;

  return {
    price,
    originalPrice,
    discountPercent,
    formattedPrice: `₹ ${price.toLocaleString('en-IN')}.00`,
    formattedOriginalPrice: `₹ ${originalPrice.toLocaleString('en-IN')}.00`,
    saveText: `SAVE ${discountPercent}%`,
  };
}
