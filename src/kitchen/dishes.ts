export const DISH_ORDER = ["soup", "rice", "greens", "bread"] as const;

export type DishName = (typeof DISH_ORDER)[number];

export type DishPlace = "aside" | "on" | "crossed";

export type KitchenDish = {
  name: DishName;
  place: DishPlace;
};

const PLACES = new Set<DishPlace>(["aside", "on", "crossed"]);

const COUNT_WORDS = ["No", "One", "Two", "Three", "Four"] as const;

export function seedKitchenDishes(): KitchenDish[] {
  return DISH_ORDER.map((name) => ({
    name,
    place: name === "soup" ? "on" : "aside",
  }));
}

export function parseKitchenDishes(raw: string | null): KitchenDish[] | null {
  if (!raw) return null;
  let data: unknown;
  try {
    data = JSON.parse(raw) as unknown;
  } catch {
    return null;
  }
  if (!Array.isArray(data)) return null;
  const rows: KitchenDish[] = [];
  for (const name of DISH_ORDER) {
    const found = data.find((item) => {
      if (!item || typeof item !== "object") return false;
      return (item as { name?: unknown }).name === name;
    }) as { place?: unknown } | undefined;
    if (!found || typeof found.place !== "string" || !PLACES.has(found.place as DishPlace)) {
      return null;
    }
    rows.push({ name, place: found.place as DishPlace });
  }
  return rows;
}

export function dishLabel(name: DishName): string {
  switch (name) {
    case "soup":
      return "Soup";
    case "rice":
      return "Rice";
    case "greens":
      return "Greens";
    case "bread":
      return "Bread";
  }
}

export function placeLabel(place: DishPlace): string {
  switch (place) {
    case "on":
      return "On the plate";
    case "crossed":
      return "Crossed off";
    case "aside":
      return "Not on the plate";
  }
}

export function plateCountLine(onPlate: number): string {
  const word = COUNT_WORDS[onPlate] ?? String(onPlate);
  if (onPlate === 1) return "One dish on the plate";
  return `${word} dishes on the plate`;
}

export function dishesOnPlate(dishes: KitchenDish[]): KitchenDish[] {
  return dishes.filter((dish) => dish.place === "on");
}
