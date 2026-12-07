import AsyncStorage from "@react-native-async-storage/async-storage";

import {
  type KitchenDish,
  parseKitchenDishes,
  seedKitchenDishes,
} from "./dishes";

const STORAGE_KEY = "kitchen.plate.dishes";

type Listener = (dishes: KitchenDish[]) => void;

let current: KitchenDish[] = seedKitchenDishes();
let hydrated = false;
let loading: Promise<KitchenDish[]> | null = null;
let writing: Promise<void> = Promise.resolve();
const listeners = new Set<Listener>();

function snapshot(): KitchenDish[] {
  return current.map((dish) => ({ ...dish }));
}

function publish(rows: KitchenDish[]): KitchenDish[] {
  current = rows;
  const next = snapshot();
  const payload = JSON.stringify(next);
  writing = writing
    .then(() => AsyncStorage.setItem(STORAGE_KEY, payload))
    .then(() => undefined)
    .catch(() => undefined);
  listeners.forEach((listener) => listener(next));
  return next;
}

export function subscribeKitchenDishes(listener: Listener): () => void {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

export function loadKitchenDishes(): Promise<KitchenDish[]> {
  if (hydrated) return Promise.resolve(snapshot());
  if (loading) return loading;
  loading = AsyncStorage.getItem(STORAGE_KEY)
    .then((raw) => {
      const parsed = parseKitchenDishes(raw);
      current = parsed ?? seedKitchenDishes();
      hydrated = true;
      const next = snapshot();
      if (!parsed) {
        writing = writing
          .then(() => AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(next)))
          .then(() => undefined)
          .catch(() => undefined);
      }
      listeners.forEach((listener) => listener(next));
      return next;
    })
    .catch(() => {
      hydrated = true;
      return snapshot();
    });
  return loading;
}

export function addKitchenDish(): KitchenDish[] {
  if (!hydrated) return snapshot();
  const index = current.findIndex((dish) => dish.place === "aside");
  if (index < 0) return snapshot();
  const next = current.map((dish, i) =>
    i === index ? { ...dish, place: "on" as const } : dish,
  );
  return publish(next);
}

export function crossKitchenDish(): KitchenDish[] {
  if (!hydrated) return snapshot();
  let last = -1;
  current.forEach((dish, i) => {
    if (dish.place === "on") last = i;
  });
  if (last < 0) return snapshot();
  const next = current.map((dish, i) =>
    i === last ? { ...dish, place: "crossed" as const } : dish,
  );
  return publish(next);
}
