import { images } from "@/lib/images";

export type DietaryFilter = "all" | "vegan" | "dairyFree" | "glutenFree";

export type DietaryTag = "vegan" | "dairyFree" | "glutenFree";

export type EspressoItem = {
  id: string;
  name: string;
  description: string;
  price: string;
  image: string;
  badge?: string;
  tags: DietaryTag[];
};

export type PourOverItem = {
  id: string;
  origin: string;
  name: string;
  notes: string;
  price: string;
  image: string;
  tags: DietaryTag[];
};

export type SeasonalItem = {
  id: string;
  name: string;
  description: string;
  price: string;
  image: string;
  badge?: string;
  sublabel?: string;
  featured?: boolean;
  tags: DietaryTag[];
};

export const dietaryFilters: { id: DietaryFilter; label: string }[] = [
  { id: "all", label: "All" },
  { id: "vegan", label: "Vegan" },
  { id: "dairyFree", label: "Dairy Free" },
  { id: "glutenFree", label: "Gluten Free" },
];

export const espressoClassics: EspressoItem[] = [
  {
    id: "velvet-cappuccino",
    name: "Velvet Cappuccino",
    description:
      "Double ristretto with microfoam steamed to a satin finish.",
    price: "$5.50",
    image: images.menuCappuccino,
    badge: "Customer Favorite",
    tags: [],
  },
  {
    id: "artisan-espresso",
    name: "Artisan Espresso",
    description:
      "Single-origin shot pulled fresh from our rotating seasonal roast.",
    price: "$4.50",
    image: images.menuEspresso,
    tags: [],
  },
  {
    id: "oat-milk-cortado",
    name: "Oat Milk Cortado",
    description:
      "Equal parts espresso and oat milk, lightly textured and naturally sweet.",
    price: "$5.75",
    image: images.menuCortado,
    badge: "Vegan Available",
    tags: ["vegan", "dairyFree"],
  },
];

export const pourOverSelection: PourOverItem[] = [
  {
    id: "floral-bloom-v60",
    origin: "Ethiopia Yirgacheffe",
    name: "Floral Bloom V60",
    notes: "Jasmine, bergamot, and bright citrus with a tea-like finish.",
    price: "$6.50",
    image: images.menuPourOverEthiopia,
    tags: ["vegan", "dairyFree", "glutenFree"],
  },
  {
    id: "stone-fruit-chemex",
    origin: "Colombia Huila",
    name: "Stone Fruit Chemex",
    notes: "Peach, brown sugar, and a clean, rounded body.",
    price: "$6.00",
    image: images.menuPourOverColombia,
    tags: ["vegan", "dairyFree", "glutenFree"],
  },
];

export const seasonalSpecialties: SeasonalItem[] = [
  {
    id: "ceremonial-matcha-latte",
    name: "Ceremonial Matcha Latte",
    description:
      "Whisked Uji matcha with steamed oat milk and a touch of vanilla.",
    price: "$7.00",
    image: images.menuMatcha,
    badge: "Seasonal",
    featured: true,
    tags: ["vegan", "dairyFree"],
  },
  {
    id: "spiced-hearth",
    name: "Spiced Hearth",
    description: "Cardamom, cinnamon, and molasses folded into a warm latte.",
    price: "$6.50",
    image: images.menuSpicedHearth,
    sublabel: "Limited Edition",
    tags: ["glutenFree"],
  },
  {
    id: "hibiscus-bloom",
    name: "Hibiscus Bloom",
    description:
      "Cold-steeped hibiscus with orange peel and a honeyed finish.",
    price: "$5.75",
    image: images.menuHibiscus,
    sublabel: "Dairy Free",
    tags: ["vegan", "dairyFree", "glutenFree"],
  },
];

export function matchesDietaryFilter(
  tags: DietaryTag[],
  filter: DietaryFilter,
): boolean {
  if (filter === "all") return true;
  return tags.includes(filter);
}

export function matchesSearch(query: string, ...fields: string[]): boolean {
  if (!query.trim()) return true;
  const q = query.toLowerCase();
  return fields.some((field) => field.toLowerCase().includes(q));
}
