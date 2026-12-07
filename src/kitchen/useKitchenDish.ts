import { useCallback, useEffect, useState } from "react";

import { type KitchenDish, seedKitchenDishes } from "./dishes";
import {
  addKitchenDish,
  crossKitchenDish,
  loadKitchenDishes,
  subscribeKitchenDishes,
} from "./store";

export { addKitchenDish, crossKitchenDish };

export function useKitchenDish() {
  const [dishes, setDishes] = useState<KitchenDish[]>(seedKitchenDishes);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    let live = true;
    const unsubscribe = subscribeKitchenDishes((rows) => {
      if (live) setDishes(rows);
    });
    loadKitchenDishes().then((rows) => {
      if (!live) return;
      setDishes(rows);
      setReady(true);
    });
    return () => {
      live = false;
      unsubscribe();
    };
  }, []);

  const addDish = useCallback(() => {
    setDishes(addKitchenDish());
  }, []);

  const crossLast = useCallback(() => {
    setDishes(crossKitchenDish());
  }, []);

  return { dishes, ready, addDish, crossLast };
}
