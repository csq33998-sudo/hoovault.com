export type Product = {
  id: string;
  title: string;
  category: string;
  price: number;
  image: string;
  tags: string[];
  rating: number;
  updated: string;
  note: string;
  shopPath: string;
};

const store = "https://streetstyle.maisonlooks.com";

export const products: Product[] = [
  {
    id: "washed-boxy-hoodie",
    title: "Washed Boxy Street Hoodie",
    category: "hoodies",
    price: 68,
    image: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&w=900&q=80",
    tags: ["washed", "heavyweight", "boxy fit"],
    rating: 4.8,
    updated: "2026-06-06",
    note: "A dense fleece layer with a cropped streetwear proportion and clean rib finish.",
    shopPath: `${store}/?utm_source=hoovault&utm_medium=finds&utm_campaign=washed-boxy-hoodie`,
  },
  {
    id: "retro-runner-sneaker",
    title: "Retro Runner Sneaker",
    category: "sneakers",
    price: 92,
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=900&q=80",
    tags: ["runner", "suede", "daily wear"],
    rating: 4.7,
    updated: "2026-06-05",
    note: "A versatile low-profile sneaker for loose denim, cargos, and summer shorts.",
    shopPath: `${store}/?utm_source=hoovault&utm_medium=finds&utm_campaign=retro-runner-sneaker`,
  },
  {
    id: "cropped-bomber-jacket",
    title: "Cropped Utility Bomber",
    category: "jackets",
    price: 118,
    image: "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?auto=format&fit=crop&w=900&q=80",
    tags: ["utility", "layering", "cropped"],
    rating: 4.9,
    updated: "2026-06-04",
    note: "Structured enough for a sharp profile, relaxed enough for everyday styling.",
    shopPath: `${store}/?utm_source=hoovault&utm_medium=finds&utm_campaign=cropped-bomber-jacket`,
  },
  {
    id: "wide-cargo-pants",
    title: "Wide Cargo Pants",
    category: "pants",
    price: 76,
    image: "https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?auto=format&fit=crop&w=900&q=80",
    tags: ["cargo", "wide leg", "utility"],
    rating: 4.6,
    updated: "2026-06-03",
    note: "A strong base piece for street outfits, with room through the thigh and hem.",
    shopPath: `${store}/?utm_source=hoovault&utm_medium=finds&utm_campaign=wide-cargo-pants`,
  },
  {
    id: "oversized-graphic-tee",
    title: "Oversized Graphic Tee",
    category: "tees",
    price: 39,
    image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=900&q=80",
    tags: ["oversized", "graphic", "cotton"],
    rating: 4.5,
    updated: "2026-06-02",
    note: "An easy top layer for summer fits, under jackets, or stacked with chains.",
    shopPath: `${store}/?utm_source=hoovault&utm_medium=finds&utm_campaign=oversized-graphic-tee`,
  },
  {
    id: "crossbody-utility-bag",
    title: "Crossbody Utility Bag",
    category: "bags",
    price: 45,
    image: "https://images.unsplash.com/photo-1590874103328-eac38a683ce7?auto=format&fit=crop&w=900&q=80",
    tags: ["bag", "crossbody", "travel"],
    rating: 4.7,
    updated: "2026-06-01",
    note: "Compact storage for phone, wallet, earbuds, and small daily carry items.",
    shopPath: `${store}/?utm_source=hoovault&utm_medium=finds&utm_campaign=crossbody-utility-bag`,
  },
  {
    id: "minimal-logo-cap",
    title: "Minimal Logo Washed Cap",
    category: "hats",
    price: 24,
    image: "https://images.unsplash.com/photo-1588850561407-ed78c282e89b?auto=format&fit=crop&w=900&q=80",
    tags: ["cap", "washed", "daily"],
    rating: 4.5,
    updated: "2026-06-01",
    note: "A low-profile cap for daily fits, gym days, and travel looks.",
    shopPath: `${store}/?utm_source=hoovault&utm_medium=finds&utm_campaign=minimal-logo-cap`,
  },
  {
    id: "clean-leather-belt",
    title: "Clean Leather Style Belt",
    category: "belts",
    price: 31,
    image: "https://images.unsplash.com/photo-1624222247344-550fb60583dc?auto=format&fit=crop&w=900&q=80",
    tags: ["belt", "minimal", "daily"],
    rating: 4.4,
    updated: "2026-05-31",
    note: "A simple belt that works with denim, cargos, and wide trousers.",
    shopPath: `${store}/?utm_source=hoovault&utm_medium=finds&utm_campaign=clean-leather-belt`,
  },
  {
    id: "sport-style-jersey",
    title: "Sport Style Street Jersey",
    category: "jerseys",
    price: 42,
    image: "https://images.unsplash.com/photo-1577212017184-80cc0da11082?auto=format&fit=crop&w=900&q=80",
    tags: ["jersey", "summer", "relaxed"],
    rating: 4.6,
    updated: "2026-05-30",
    note: "A relaxed jersey-style top for shorts, baggy denim, or track pants.",
    shopPath: `${store}/?utm_source=hoovault&utm_medium=finds&utm_campaign=sport-style-jersey`,
  },
  {
    id: "mesh-summer-shorts",
    title: "Mesh Summer Shorts",
    category: "shorts",
    price: 36,
    image: "https://images.unsplash.com/photo-1591195853828-11db59a44f6b?auto=format&fit=crop&w=900&q=80",
    tags: ["shorts", "mesh", "summer"],
    rating: 4.5,
    updated: "2026-05-29",
    note: "Breathable shorts for hot weather outfits and easy weekend styling.",
    shopPath: `${store}/?utm_source=hoovault&utm_medium=finds&utm_campaign=mesh-summer-shorts`,
  },
  {
    id: "slim-card-wallet",
    title: "Slim Card Wallet",
    category: "wallets",
    price: 28,
    image: "https://images.unsplash.com/photo-1678449544865-c03dc897112d?auto=format&fit=crop&w=900&q=80",
    tags: ["wallet", "card holder", "compact"],
    rating: 4.3,
    updated: "2026-05-28",
    note: "A compact wallet pick for light carry and travel days.",
    shopPath: `${store}/?utm_source=hoovault&utm_medium=finds&utm_campaign=slim-card-wallet`,
  },
  {
    id: "minimal-daily-watch",
    title: "Minimal Daily Watch",
    category: "watches",
    price: 59,
    image: "https://images.unsplash.com/photo-1524592094714-0f0654e20314?auto=format&fit=crop&w=900&q=80",
    tags: ["watch", "minimal", "accessory"],
    rating: 4.4,
    updated: "2026-05-27",
    note: "A quiet wrist accessory that fits clean and casual wardrobes.",
    shopPath: `${store}/?utm_source=hoovault&utm_medium=finds&utm_campaign=minimal-daily-watch`,
  },
];

export const featuredProducts = products.slice(0, 10);

export function getProductById(id: string) {
  return products.find((product) => product.id === id);
}

export function getProductsByCategory(category: string) {
  return products.filter((product) => product.category === category);
}
