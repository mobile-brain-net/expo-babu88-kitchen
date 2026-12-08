import type { KitchenDish } from "./dishes";
import { dishLabel, dishesOnPlate, placeLabel, plateCountLine } from "./dishes";
import { kitchen } from "./theme";

function escapeKitchenPage(value: string): string {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

export function renderKitchenPage(dishes: readonly KitchenDish[]): string {
  const onPlate = dishesOnPlate([...dishes]).length;
  const rows = dishes
    .map(
      (dish) =>
        `<li><span>${escapeKitchenPage(dishLabel(dish.name))}</span><em>${escapeKitchenPage(placeLabel(dish.place))}</em></li>`,
    )
    .join("");

  return `<!DOCTYPE html>
<html>
<head>
<meta charset="utf-8" />
<meta name="viewport" content="width=device-width, initial-scale=1" />
<style>
  body { margin: 0; padding: 24px 20px 48px; background: ${kitchen.yellow}; color: ${kitchen.ink}; font-family: sans-serif; }
  h1 { font-size: 28px; margin: 0 0 8px; }
  .lead { font-size: 16px; margin: 0; }
  ul { list-style: none; padding: 0; margin: 16px 0 0; }
  li { padding: 12px 0; border-top: 1px solid rgba(17,17,17,0.2); font-size: 18px; font-weight: 700; }
  em { font-style: normal; display: block; margin-top: 2px; font-size: 14px; font-weight: 500; }
</style>
</head>
<body>
  <h1>The card</h1>
  <p class="lead">${escapeKitchenPage(plateCountLine(onPlate))}</p>
  <ul>${rows}</ul>
</body>
</html>`;
}
