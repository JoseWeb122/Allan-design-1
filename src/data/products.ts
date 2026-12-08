export type ProductColor = {
  name: string;
  hex: string;
};

export type Product = {
  id: string;
  slug: string;
  name: string;
  price: number;
  category: 'men' | 'women' | 'accessories';
  colors: ProductColor[];
  sizes: string[];
  description: string;
  details: string[];
  images: string[];
  badge?: 'NEW' | 'BEST SELLER';
  isNewArrival?: boolean;
  isBestSeller?: boolean;
};

const pexels = (id: string) =>
  `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1200&w=800`;

export const products: Product[] = [
  // MEN
  {
    id: '1',
    slug: 'sr-signature-oversized-hoodie',
    name: 'SR Signature Oversized Hoodie',
    price: 68,
    category: 'men',
    colors: [
      { name: 'Black', hex: '#080808' },
      { name: 'Stone', hex: '#8B8173' },
      { name: 'Charcoal', hex: '#36454F' },
    ],
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    description:
      'Designed for everyday expression, the SR Signature Oversized Hoodie brings together a relaxed silhouette, contemporary styling, and effortless streetwear appeal. Crafted from heavyweight 400gsm fleece with a brushed interior for premium comfort.',
    details: [
      'Heavyweight 400gsm fleece construction',
      'Relaxed oversized fit',
      'Embroidered SR logo at chest',
      'Kangaroo pocket',
      'Ribbed cuffs and hem',
      'Brushed interior for softness',
    ],
    images: [
      pexels('28701960'),
      pexels('19461553'),
      pexels('28701950'),
    ],
    badge: 'BEST SELLER',
    isBestSeller: true,
    isNewArrival: true,
  },
  {
    id: '2',
    slug: 'urban-heavyweight-tee',
    name: 'Urban Heavyweight Tee',
    price: 38,
    category: 'men',
    colors: [
      { name: 'Black', hex: '#080808' },
      { name: 'White', hex: '#F6F5F2' },
      { name: 'Washed Gray', hex: '#808080' },
    ],
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    description:
      'A true everyday essential. The Urban Heavyweight Tee is constructed from premium 240gsm cotton with a relaxed boxy fit and reinforced stitching for lasting durability.',
    details: [
      '240gsm heavyweight cotton',
      'Boxy relaxed fit',
      'Crew neck collar',
      'Subtle SR logo print at hem',
      'Pre-shrunk fabric',
      'Double-stitched hems',
    ],
    images: [
      pexels('18393526'),
      pexels('10346849'),
      pexels('19402530'),
    ],
    isBestSeller: true,
  },
  {
    id: '3',
    slug: 'street-culture-cargo-pants',
    name: 'Street Culture Cargo Pants',
    price: 75,
    category: 'men',
    colors: [
      { name: 'Black', hex: '#080808' },
      { name: 'Olive', hex: '#556B2F' },
      { name: 'Sand', hex: '#C4A77D' },
    ],
    sizes: ['S', 'M', 'L', 'XL'],
    description:
      'Relaxed-fit cargo pants built for movement. Features multiple utility pockets, adjustable waist tabs, and a premium cotton-twill blend that breaks in beautifully with wear.',
    details: [
      'Premium cotton-twill blend',
      'Relaxed straight leg',
      'Six utility pockets',
      'Adjustable waist tabs',
      'Drawstring ankle cuffs',
      'Woven SR label at back pocket',
    ],
    images: [
      pexels('19461567'),
      pexels('16455696'),
      pexels('19402530'),
    ],
    badge: 'NEW',
    isNewArrival: true,
  },
  {
    id: '4',
    slug: 'everyday-essential-sweatshirt',
    name: 'Everyday Essential Sweatshirt',
    price: 58,
    category: 'men',
    colors: [
      { name: 'Black', hex: '#080808' },
      { name: 'Cream', hex: '#F5F0E1' },
      { name: 'Gray', hex: '#6E6E6E' },
    ],
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    description:
      'Your new favorite everyday layer. The Essential Sweatshirt features a relaxed crewneck fit, heavyweight fleece, and minimal SR branding for an understated look.',
    details: [
      '380gsm heavyweight fleece',
      'Crewneck silhouette',
      'Ribbed side panels',
      'Tonal SR embroidery',
      'Relaxed true-to-size fit',
    ],
    images: [
      pexels('19461566'),
      pexels('28701960'),
      pexels('28701950'),
    ],
    isBestSeller: true,
  },
  {
    id: '5',
    slug: 'urban-utility-jacket',
    name: 'Urban Utility Jacket',
    price: 95,
    category: 'men',
    colors: [
      { name: 'Black', hex: '#080808' },
      { name: 'Charcoal', hex: '#36454F' },
    ],
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    description:
      'Built for the city. The Urban Utility Jacket combines durable cotton canvas with functional pocketing, a full-zip front, and adjustable cuffs for versatile styling.',
    details: [
      'Heavyweight cotton canvas',
      'Full-zip front with snap closure',
      'Multiple utility pockets',
      'Adjustable cuffs and hem',
      'SR metal logo plaque',
      'Relaxed fit for layering',
    ],
    images: [
      pexels('33638340'),
      pexels('19461553'),
      pexels('16455696'),
    ],
    badge: 'NEW',
    isNewArrival: true,
  },
  // WOMEN
  {
    id: '6',
    slug: 'sr-signature-cropped-hoodie',
    name: 'SR Signature Cropped Hoodie',
    price: 62,
    category: 'women',
    colors: [
      { name: 'Black', hex: '#080808' },
      { name: 'Cream', hex: '#F5F0E1' },
      { name: 'Gray', hex: '#6E6E6E' },
    ],
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    description:
      'A tailored take on our signature hoodie. Cut for a slightly cropped silhouette with the same heavyweight fleece and embroidered SR detailing.',
    details: [
      '380gsm heavyweight fleece',
      'Cropped length',
      'Slightly fitted sleeves',
      'Embroidered SR logo',
      'Ribbed cuffs and hem',
      'Drawstring hood with gold aglets',
    ],
    images: [
      pexels('18956666'),
      pexels('3894527'),
      pexels('6311644'),
    ],
    badge: 'BEST SELLER',
    isBestSeller: true,
    isNewArrival: true,
  },
  {
    id: '7',
    slug: 'relaxed-fit-street-sweatpants',
    name: 'Relaxed Fit Street Sweatpants',
    price: 55,
    category: 'women',
    colors: [
      { name: 'Black', hex: '#080808' },
      { name: 'Stone', hex: '#8B8173' },
      { name: 'Charcoal', hex: '#36454F' },
    ],
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    description:
      'Premium fleece sweatpants with a relaxed straight leg, elastic waistband, and side pockets. Finished with subtle SR embroidery.',
    details: [
      '350gsm fleece construction',
      'Relaxed straight leg',
      'Elastic waistband with drawstring',
      'Side seam pockets',
      'Tonal SR embroidery at thigh',
      'Elastic cuffs',
    ],
    images: [
      pexels('18393526'),
      pexels('19101421'),
      pexels('10493966'),
    ],
  },
  {
    id: '8',
    slug: 'womens-oversized-essential-tee',
    name: `Women's Oversized Essential Tee`,
    price: 35,
    category: 'women',
    colors: [
      { name: 'White', hex: '#F6F5F2' },
      { name: 'Black', hex: '#080808' },
      { name: 'Taupe', hex: '#8B7D6B' },
    ],
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    description:
      `An oversized women's essential cut from premium mid-weight cotton. Features dropped shoulders, a relaxed longline fit, and a small embroidered SR logo.`,
    details: [
      '220gsm premium cotton',
      'Oversized boyfriend fit',
      'Dropped shoulders',
      'Embroidered SR logo at chest',
      'Side slit hem',
    ],
    images: [
      pexels('19738807'),
      pexels('28484979'),
      pexels('14464962'),
    ],
    isBestSeller: true,
  },
  {
    id: '9',
    slug: 'urban-zip-up-jacket',
    name: 'Urban Zip-Up Jacket',
    price: 85,
    category: 'women',
    colors: [
      { name: 'Black', hex: '#080808' },
      { name: 'Gray', hex: '#6E6E6E' },
    ],
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    description:
      'A sleek zip-up jacket crafted from heavyweight fleece with a minimal, streamlined design. Perfect for layering through every season.',
    details: [
      '400gsm heavyweight fleece',
      'Full-zip front',
      'Two front pockets',
      'Gold-tone zipper pull',
      'Tonal SR logo on chest',
      'Relaxed fit',
    ],
    images: [
      pexels('14464962'),
      pexels('28484983'),
      pexels('28484979'),
    ],
    badge: 'NEW',
    isNewArrival: true,
  },
  {
    id: '10',
    slug: 'streetwear-everyday-set',
    name: 'Streetwear Everyday Set',
    price: 89,
    category: 'women',
    colors: [
      { name: 'Black', hex: '#080808' },
      { name: 'Stone', hex: '#8B8173' },
    ],
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    description:
      'A coordinated two-piece set featuring a cropped hoodie and matching sweatpants. Made from the same premium heavyweight fleece for a cohesive, effortless look.',
    details: [
      'Two-piece matching set',
      'Heavyweight fleece construction',
      'Cropped hoodie with zip neck',
      'High-waisted sweatpants',
      'Coordinating SR embroidery',
      'Relaxed comfortable fit',
    ],
    images: [
      pexels('6311644'),
      pexels('3894527'),
      pexels('18956666'),
    ],
    badge: 'BEST SELLER',
    isBestSeller: true,
  },
  // ACCESSORIES
  {
    id: '11',
    slug: 'sr-classic-structured-cap',
    name: 'SR Classic Structured Cap',
    price: 28,
    category: 'accessories',
    colors: [
      { name: 'Black', hex: '#080808' },
      { name: 'White', hex: '#F6F5F2' },
    ],
    sizes: ['One Size'],
    description:
      'A classic six-panel structured cap with embroidered SR logo at the front. Features an adjustable back strap and curved brim.',
    details: [
      'Premium cotton twill',
      'Six-panel structured crown',
      '3D embroidered SR logo',
      'Adjustable snapback closure',
      'Curved brim',
      'One size fits most',
    ],
    images: [
      pexels('26447865'),
      pexels('8804449'),
      pexels('19101421'),
    ],
    isBestSeller: true,
  },
  {
    id: '12',
    slug: 'urban-crossbody-bag',
    name: 'Urban Crossbody Bag',
    price: 42,
    category: 'accessories',
    colors: [
      { name: 'Black', hex: '#080808' },
      { name: 'Olive', hex: '#556B2F' },
    ],
    sizes: ['One Size'],
    description:
      'A compact crossbody bag built for the city. Water-resistant nylon construction with multiple compartments and an adjustable strap.',
    details: [
      'Water-resistant nylon',
      'Adjustable webbing strap',
      'Main zip compartment',
      'Front slip pocket',
      'SR metal logo plate',
      'Interior mesh pocket',
    ],
    images: [
      pexels('35033746'),
      pexels('35033747'),
      pexels('8804449'),
    ],
    badge: 'NEW',
    isNewArrival: true,
  },
  {
    id: '13',
    slug: 'signature-ribbed-beanie',
    name: 'Signature Ribbed Beanie',
    price: 24,
    category: 'accessories',
    colors: [
      { name: 'Black', hex: '#080808' },
      { name: 'Gray', hex: '#6E6E6E' },
      { name: 'Cream', hex: '#F5F0E1' },
    ],
    sizes: ['One Size'],
    description:
      'A classic ribbed-knit beanie with a folded cuff and woven SR label. Soft acrylic blend for warmth and comfort.',
    details: [
      'Soft rib-knit acrylic blend',
      'Folded cuff design',
      'Woven SR label',
      'Unisex fit',
      'One size fits most',
    ],
    images: [
      pexels('35033747'),
      pexels('35033746'),
      pexels('8804449'),
    ],
  },
  {
    id: '14',
    slug: 'sr-street-utility-bag',
    name: 'SR Street Utility Bag',
    price: 48,
    category: 'accessories',
    colors: [
      { name: 'Black', hex: '#080808' },
      { name: 'Charcoal', hex: '#36454F' },
    ],
    sizes: ['One Size'],
    description:
      'A versatile utility sling bag with multiple compartments, adjustable strap, and durable canvas construction. Features gold-tone hardware.',
    details: [
      'Heavy-duty canvas construction',
      'Multiple zip compartments',
      'Adjustable crossbody strap',
      'Gold-tone metal hardware',
      'Interior laptop sleeve (fits 13")',
      'SR debossed logo patch',
    ],
    images: [
      pexels('35033746'),
      pexels('35033747'),
      pexels('26447865'),
    ],
    isBestSeller: true,
  },
  {
    id: '15',
    slug: 'minimal-street-socks',
    name: 'Minimal Street Socks',
    price: 16,
    category: 'accessories',
    colors: [
      { name: 'White', hex: '#F6F5F2' },
      { name: 'Black', hex: '#080808' },
    ],
    sizes: ['One Size'],
    description:
      'Premium crew socks with cushioned sole and ribbed cuff. Sold as a single pair with subtle SR logo embroidery.',
    details: [
      'Premium combed cotton',
      'Cushioned footbed',
      'Ribbed cuff',
      'Embroidered SR logo',
      'One size (US 7-12)',
      'Reinforced toe and heel',
    ],
    images: [
      pexels('26447865'),
      pexels('19101421'),
      pexels('8804449'),
    ],
  },
  {
    id: '16',
    slug: 'sr-signature-tote',
    name: 'SR Signature Tote',
    price: 32,
    category: 'accessories',
    colors: [
      { name: 'Black', hex: '#080808' },
      { name: 'Natural', hex: '#D4C5A9' },
    ],
    sizes: ['One Size'],
    description:
      'A heavyweight canvas tote with large capacity, shoulder straps, and printed SR logo. Perfect for everyday use.',
    details: [
      'Heavyweight 16oz canvas',
      'Large main compartment',
      'Interior pocket',
      'Reinforced shoulder straps',
      'Screen-printed SR logo',
      'Dimensions: 16" x 14" x 5"',
    ],
    images: [
      pexels('35033747'),
      pexels('35033746'),
      pexels('19101421'),
    ],
    badge: 'NEW',
    isNewArrival: true,
  },
];

export const getProductById = (id: string) => products.find((p) => p.id === id);
export const getProductBySlug = (slug: string) =>
  products.find((p) => p.slug === slug);
export const getProductsByCategory = (category: 'men' | 'women' | 'accessories') =>
  products.filter((p) => p.category === category);
export const getNewArrivals = () => products.filter((p) => p.isNewArrival);
export const getBestSellers = () => products.filter((p) => p.isBestSeller);
