import type { Product, Review } from "./types"

export const products: Product[] = [
  {
    id: "1",
    slug: "pronto-oversized-tee-black",
    name: "Pronto Oversized Tee",
    price: 449,
    currency: "ZAR",
    category: "Tees",
    images: [
      "/products/oversized-tee.jpg",
      "/products/oversized-tee.jpg",
    ],
    sizes: ["S", "M", "L", "XL"],
    colors: ["Black", "White", "Charcoal"],
    stockByVariant: {
      "S-Black": 10, "M-Black": 15, "L-Black": 8, "XL-Black": 5,
      "S-White": 12, "M-White": 10, "L-White": 6, "XL-White": 3,
      "S-Charcoal": 7, "M-Charcoal": 9, "L-Charcoal": 4, "XL-Charcoal": 2,
    },
    description: "Premium heavyweight cotton oversized tee with embroidered Pronto logo. Dropped shoulders and a relaxed fit for that effortless street style.",
    material: "100% Premium Cotton, 280gsm",
    care: "Machine wash cold, hang dry",
    tags: ["new", "bestseller"],
  },
  {
    id: "2",
    slug: "heritage-hoodie-olive",
    name: "Heritage Hoodie",
    price: 899,
    compareAtPrice: 1099,
    currency: "ZAR",
    category: "Hoodies",
    images: [
      "/products/heritage-hoodie.jpg",
      "/products/heritage-hoodie.jpg",
    ],
    sizes: ["S", "M", "L", "XL"],
    colors: ["Olive", "Black", "Sand"],
    stockByVariant: {
      "S-Olive": 5, "M-Olive": 8, "L-Olive": 12, "XL-Olive": 6,
      "S-Black": 10, "M-Black": 14, "L-Black": 9, "XL-Black": 4,
      "S-Sand": 3, "M-Sand": 7, "L-Sand": 5, "XL-Sand": 2,
    },
    description: "Our signature Heritage Hoodie in brushed French terry. Features kangaroo pocket, ribbed cuffs, and a subtle tonal Pronto embroidery on the chest.",
    material: "80% Cotton, 20% Polyester, 350gsm French Terry",
    care: "Machine wash cold, tumble dry low",
    tags: ["sale", "bestseller"],
  },
  {
    id: "3",
    slug: "streets-cargo-pants",
    name: "Streets Cargo Pants",
    price: 749,
    currency: "ZAR",
    category: "Streetwear",
    images: [
      "/products/cargo-pants.jpg",
      "/products/cargo-pants.jpg",
    ],
    sizes: ["S", "M", "L", "XL"],
    colors: ["Black", "Khaki"],
    stockByVariant: {
      "S-Black": 6, "M-Black": 10, "L-Black": 8, "XL-Black": 4,
      "S-Khaki": 4, "M-Khaki": 7, "L-Khaki": 5, "XL-Khaki": 3,
    },
    description: "Utility-inspired cargo pants with multiple pockets and adjustable ankle drawstrings. Relaxed tapered fit for maximum comfort and style.",
    material: "100% Cotton Twill, 260gsm",
    care: "Machine wash cold",
    tags: ["new"],
  },
  {
    id: "4",
    slug: "pronto-snapback-cap",
    name: "Pronto Snapback Cap",
    price: 349,
    currency: "ZAR",
    category: "Caps",
    images: [
      "/products/snapback-cap.jpg",
      "/products/snapback-cap.jpg",
    ],
    sizes: ["One Size"],
    colors: ["Black", "White", "Navy"],
    stockByVariant: {
      "One Size-Black": 20, "One Size-White": 15, "One Size-Navy": 12,
    },
    description: "Classic snapback with raised Pronto embroidery. Structured six-panel design with adjustable snap closure.",
    material: "100% Cotton Twill",
    care: "Spot clean only",
    tags: ["bestseller"],
  },
  {
    id: "5",
    slug: "graphic-tee-jozi-nights",
    name: "Jozi Nights Graphic Tee",
    price: 399,
    currency: "ZAR",
    category: "Tees",
    images: [
      "/products/jozi-nights-tee.jpg",
      "/products/jozi-nights-tee.jpg",
    ],
    sizes: ["S", "M", "L", "XL"],
    colors: ["Black", "White"],
    stockByVariant: {
      "S-Black": 8, "M-Black": 12, "L-Black": 10, "XL-Black": 6,
      "S-White": 5, "M-White": 8, "L-White": 7, "XL-White": 3,
    },
    description: "Limited edition graphic tee featuring original Jozi skyline artwork. Screen printed on premium cotton for a soft hand feel.",
    material: "100% Combed Cotton, 200gsm",
    care: "Machine wash cold, inside out",
    tags: ["new", "limited"],
  },
  {
    id: "6",
    slug: "essential-crewneck-sweat",
    name: "Essential Crewneck Sweat",
    price: 699,
    currency: "ZAR",
    category: "Hoodies",
    images: [
      "/products/crewneck-sweat.jpg",
      "/products/crewneck-sweat.jpg",
    ],
    sizes: ["S", "M", "L", "XL"],
    colors: ["Grey Melange", "Black", "Cream"],
    stockByVariant: {
      "S-Grey Melange": 9, "M-Grey Melange": 11, "L-Grey Melange": 7, "XL-Grey Melange": 4,
      "S-Black": 8, "M-Black": 13, "L-Black": 10, "XL-Black": 5,
      "S-Cream": 6, "M-Cream": 8, "L-Cream": 5, "XL-Cream": 2,
    },
    description: "The everyday crewneck you need in every colour. Midweight brushed fleece with minimal branding for a clean, versatile look.",
    material: "80% Cotton, 20% Polyester, 320gsm",
    care: "Machine wash cold, tumble dry low",
    tags: [],
  },
  {
    id: "7",
    slug: "crossbody-sling-bag",
    name: "Crossbody Sling Bag",
    price: 499,
    currency: "ZAR",
    category: "Accessories",
    images: [
      "/products/sling-bag.jpg",
      "/products/sling-bag.jpg",
    ],
    sizes: ["One Size"],
    colors: ["Black", "Olive"],
    stockByVariant: {
      "One Size-Black": 15, "One Size-Olive": 10,
    },
    description: "Compact crossbody sling bag with multiple zip compartments. Water-resistant nylon with branded hardware.",
    material: "Nylon with YKK zippers",
    care: "Wipe clean",
    tags: ["new"],
  },
  {
    id: "8",
    slug: "pronto-bucket-hat",
    name: "Pronto Bucket Hat",
    price: 299,
    currency: "ZAR",
    category: "Caps",
    images: [
      "/products/bucket-hat.jpg",
      "/products/bucket-hat.jpg",
    ],
    sizes: ["S/M", "L/XL"],
    colors: ["Black", "Sand", "Navy"],
    stockByVariant: {
      "S/M-Black": 10, "L/XL-Black": 8,
      "S/M-Sand": 7, "L/XL-Sand": 5,
      "S/M-Navy": 6, "L/XL-Navy": 4,
    },
    description: "Reversible bucket hat with embroidered logo on one side and tonal pattern on the other. Sun protection meets street style.",
    material: "100% Cotton",
    care: "Hand wash cold",
    tags: [],
  },
  {
    id: "9",
    slug: "varsity-bomber-jacket",
    name: "Varsity Bomber Jacket",
    price: 1299,
    currency: "ZAR",
    category: "Streetwear",
    images: [
      "/products/varsity-bomber.jpg",
      "/products/varsity-bomber.jpg",
    ],
    sizes: ["S", "M", "L", "XL"],
    colors: ["Black", "Forest Green"],
    stockByVariant: {
      "S-Black": 3, "M-Black": 5, "L-Black": 4, "XL-Black": 2,
      "S-Forest Green": 2, "M-Forest Green": 4, "L-Forest Green": 3, "XL-Forest Green": 1,
    },
    description: "Premium varsity bomber with wool body and faux leather sleeves. Chenille Pronto patches and satin lining. A statement piece for the culture.",
    material: "Wool blend body, PU leather sleeves, Satin lining",
    care: "Dry clean only",
    tags: ["new", "limited"],
  },
  {
    id: "10",
    slug: "essential-shorts",
    name: "Essential Mesh Shorts",
    price: 399,
    currency: "ZAR",
    category: "Streetwear",
    images: [
      "/products/mesh-shorts.jpg",
      "/products/mesh-shorts.jpg",
    ],
    sizes: ["S", "M", "L", "XL"],
    colors: ["Black", "Grey", "White"],
    stockByVariant: {
      "S-Black": 12, "M-Black": 15, "L-Black": 10, "XL-Black": 7,
      "S-Grey": 8, "M-Grey": 11, "L-Grey": 6, "XL-Grey": 4,
      "S-White": 6, "M-White": 9, "L-White": 5, "XL-White": 3,
    },
    description: "Lightweight mesh shorts with elastic waistband and drawstring. Double-layer construction with side pockets and embroidered branding.",
    material: "100% Polyester Mesh",
    care: "Machine wash cold",
    tags: ["bestseller"],
  },
  {
    id: "11",
    slug: "leather-strap-watch",
    name: "Pronto Timepiece",
    price: 1899,
    currency: "ZAR",
    category: "Accessories",
    images: [
      "/products/timepiece.jpg",
      "/products/timepiece.jpg",
    ],
    sizes: ["One Size"],
    colors: ["Black", "Brown"],
    stockByVariant: {
      "One Size-Black": 5, "One Size-Brown": 4,
    },
    description: "Minimalist analog watch with genuine leather strap and stainless steel case. Japanese quartz movement. Water resistant to 30m.",
    material: "Stainless Steel, Genuine Leather",
    care: "Avoid water exposure",
    tags: ["new", "limited"],
  },
  {
    id: "12",
    slug: "pronto-socks-3-pack",
    name: "Pronto Socks 3-Pack",
    price: 199,
    currency: "ZAR",
    category: "Accessories",
    images: [
      "/products/socks-pack.jpg",
      "/products/socks-pack.jpg",
    ],
    sizes: ["S/M", "L/XL"],
    colors: ["Mixed Pack"],
    stockByVariant: {
      "S/M-Mixed Pack": 25, "L/XL-Mixed Pack": 20,
    },
    description: "Three-pack crew socks with jacquard Pronto branding. Cushioned sole and reinforced heel and toe for all-day comfort.",
    material: "80% Cotton, 18% Polyester, 2% Elastane",
    care: "Machine wash warm",
    tags: ["bestseller"],
  },
]

export const reviews: Review[] = [
  { id: "1", author: "Thabo M.", rating: 5, date: "2025-12-15", comment: "Quality is insane for the price. The oversized fit is perfect." },
  { id: "2", author: "Naledi K.", rating: 4, date: "2025-11-28", comment: "Love the hoodie! Runs slightly big but that's the style." },
  { id: "3", author: "Sipho N.", rating: 5, date: "2025-12-01", comment: "Fast delivery to Durban. Will definitely order again." },
  { id: "4", author: "Lerato P.", rating: 5, date: "2026-01-05", comment: "The varsity bomber is a masterpiece. Gets compliments every time." },
  { id: "5", author: "Andile D.", rating: 4, date: "2026-01-12", comment: "Great quality caps. The embroidery is clean." },
]

export const categories = ["Streetwear", "Hoodies", "Tees", "Caps", "Accessories"]

export function getProductBySlug(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug)
}

export function getProductsByCategory(category: string): Product[] {
  return products.filter((p) => p.category === category)
}

export function getFeaturedProducts(): Product[] {
  return products.filter((p) => p.tags.includes("new") || p.tags.includes("bestseller")).slice(0, 8)
}

export function formatPrice(price: number): string {
  return `R ${price.toLocaleString("en-ZA")}`
}
