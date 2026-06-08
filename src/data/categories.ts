export type Category = {
  slug: string;
  storeSlug: string;
  name: string;
  description: string;
};

export const categories: Category[] = [
  {
    slug: "belts",
    storeSlug: "belt",
    name: "Belt",
    description: "Statement belts, leather-look styles, and simple daily outfit finishers.",
  },
  {
    slug: "bags",
    storeSlug: "handbag",
    name: "Handbag",
    description: "Crossbody bags, totes, shoulder bags, and compact everyday carry picks.",
  },
  {
    slug: "hats",
    storeSlug: "hat",
    name: "Hat",
    description: "Caps, beanies, and casual headwear for finishing streetwear outfits.",
  },
  {
    slug: "sneakers",
    storeSlug: "shoes",
    name: "Shoes",
    description: "Daily rotation shoes, retro runners, court silhouettes, and statement pairs.",
  },
  {
    slug: "hoodies",
    storeSlug: "hoodie",
    name: "Hoodies",
    description: "Heavyweight pullovers, zip hoodies, washed fleece, and layered essentials.",
  },
  {
    slug: "jackets",
    storeSlug: "jacket",
    name: "Jackets",
    description: "Bombers, puffers, shells, varsity jackets, and transitional outerwear.",
  },
  {
    slug: "pants",
    storeSlug: "pants",
    name: "Pants",
    description: "Cargo pants, relaxed denim, tech trousers, and wide-leg fits.",
  },
  {
    slug: "tees",
    storeSlug: "t-shirt",
    name: "T-shirt",
    description: "Graphic tees, oversized blanks, long sleeves, and base-layer staples.",
  },
  {
    slug: "watches",
    storeSlug: "watch",
    name: "Watch",
    description: "Clean watches and wrist accessories that work with casual outfits.",
  },
  {
    slug: "wallets",
    storeSlug: "wallet",
    name: "Wallet",
    description: "Slim wallets, card holders, and small leather goods for daily carry.",
  },
  {
    slug: "jerseys",
    storeSlug: "jersey",
    name: "Football Jersey",
    description: "Sport-inspired tops, football shirts, and relaxed fan-style layers.",
  },
  {
    slug: "shorts",
    storeSlug: "shorts",
    name: "Shorts",
    description: "Warm-weather shorts, mesh pairs, and relaxed everyday bottoms.",
  },
];

export function getCategoryBySlug(slug: string) {
  return categories.find((category) => category.slug === slug);
}
