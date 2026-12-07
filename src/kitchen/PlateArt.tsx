import { Canvas, Path, Skia, type SkPath } from "@shopify/react-native-skia";
import { useState } from "react";
import { StyleSheet, View } from "react-native";

import { DISH_ORDER, type DishName, type KitchenDish } from "./dishes";
import { kitchen } from "./theme";

type Mark = {
  path: SkPath;
  color: string;
  stroke?: number;
};

type Spot = { x: number; y: number };

function oval(cx: number, cy: number, rx: number, ry: number): SkPath {
  return Skia.PathBuilder.Make()
    .addOval(Skia.XYWHRect(cx - rx, cy - ry, rx * 2, ry * 2))
    .build();
}

function circle(cx: number, cy: number, r: number): SkPath {
  return Skia.PathBuilder.Make().addCircle(cx, cy, r).build();
}

function stroke(fromX: number, fromY: number, toX: number, toY: number): SkPath {
  return Skia.PathBuilder.Make().moveTo(fromX, fromY).lineTo(toX, toY).build();
}

function leaf(stemX: number, stemY: number, tipX: number, tipY: number, bend: number): SkPath {
  const midX = (stemX + tipX) / 2 + bend;
  const midY = (stemY + tipY) / 2;
  return Skia.PathBuilder.Make()
    .moveTo(stemX, stemY)
    .cubicTo(stemX + bend, stemY, midX, midY, tipX, tipY)
    .cubicTo(midX - bend * 0.55, midY + bend * 0.2, stemX + bend * 0.15, stemY, stemX, stemY)
    .close()
    .build();
}

function spots(count: number, reach: number): Spot[] {
  if (count <= 1) return [{ x: 0, y: reach * 0.04 }];
  if (count === 2) {
    return [
      { x: -reach * 0.34, y: 0 },
      { x: reach * 0.34, y: 0 },
    ];
  }
  if (count === 3) {
    return [
      { x: 0, y: -reach * 0.28 },
      { x: -reach * 0.32, y: reach * 0.26 },
      { x: reach * 0.32, y: reach * 0.26 },
    ];
  }
  return [
    { x: -reach * 0.3, y: -reach * 0.24 },
    { x: reach * 0.3, y: -reach * 0.24 },
    { x: -reach * 0.3, y: reach * 0.28 },
    { x: reach * 0.3, y: reach * 0.28 },
  ];
}

function soupMarks(x: number, y: number, size: number): Mark[] {
  const spoon = Skia.PathBuilder.Make()
    .moveTo(x + size * 0.55, y - size * 0.05)
    .cubicTo(
      x + size * 0.9,
      y - size * 0.2,
      x + size * 1.15,
      y - size * 0.7,
      x + size * 1.25,
      y - size * 1.05,
    )
    .build();
  return [
    { path: oval(x, y + size * 0.08, size, size * 0.62), color: kitchen.bowl },
    { path: oval(x, y + size * 0.08, size, size * 0.62), color: kitchen.ink, stroke: Math.max(2, size * 0.06) },
    { path: oval(x, y - size * 0.02, size * 0.72, size * 0.4), color: kitchen.broth },
    { path: oval(x - size * 0.16, y - size * 0.1, size * 0.22, size * 0.12), color: kitchen.brothLight },
    { path: spoon, color: kitchen.ink, stroke: Math.max(3, size * 0.08) },
    { path: oval(x + size * 1.22, y - size * 1.12, size * 0.16, size * 0.22), color: kitchen.bowl },
    { path: oval(x + size * 1.22, y - size * 1.12, size * 0.16, size * 0.22), color: kitchen.ink, stroke: 2 },
  ];
}

function riceMarks(x: number, y: number, size: number): Mark[] {
  const grains: Mark[] = [];
  const grainSpots = [
    [-0.35, -0.15],
    [0.05, -0.32],
    [0.38, -0.08],
    [-0.12, 0.08],
    [0.22, 0.12],
  ];
  grainSpots.forEach(([gx, gy]) => {
    grains.push({
      path: oval(x + gx * size, y + gy * size, size * 0.16, size * 0.1),
      color: kitchen.grain,
    });
  });
  return [
    { path: oval(x, y + size * 0.12, size * 1.05, size * 0.62), color: kitchen.rice },
    { path: oval(x, y + size * 0.12, size * 1.05, size * 0.62), color: kitchen.ink, stroke: Math.max(2, size * 0.05) },
    { path: oval(x, y - size * 0.08, size * 0.85, size * 0.48), color: kitchen.rice },
    ...grains,
  ];
}

function greenMarks(x: number, y: number, size: number): Mark[] {
  const stemX = x;
  const stemY = y + size * 0.35;
  return [
    { path: leaf(stemX, stemY, x - size * 0.15, y - size * 0.95, -size * 0.45), color: kitchen.leafDeep },
    { path: leaf(stemX, stemY, x + size * 0.55, y - size * 0.7, size * 0.35), color: kitchen.leaf },
    { path: leaf(stemX, stemY, x - size * 0.7, y - size * 0.25, -size * 0.2), color: kitchen.leaf },
    { path: leaf(stemX, stemY, x + size * 0.15, y - size * 0.55, size * 0.08), color: kitchen.leafDeep },
    { path: circle(stemX, stemY, size * 0.08), color: kitchen.leafDeep },
  ];
}

function breadMarks(x: number, y: number, size: number): Mark[] {
  return [
    { path: oval(x, y + size * 0.08, size * 1.15, size * 0.62), color: kitchen.crust },
    { path: oval(x, y + size * 0.02, size * 0.95, size * 0.42), color: kitchen.crumb },
    { path: oval(x, y + size * 0.08, size * 1.15, size * 0.62), color: kitchen.ink, stroke: Math.max(2, size * 0.05) },
    {
      path: stroke(x - size * 0.35, y - size * 0.18, x + size * 0.4, y + size * 0.22),
      color: kitchen.crust,
      stroke: Math.max(3, size * 0.07),
    },
  ];
}

function dishMarks(name: DishName, x: number, y: number, size: number): Mark[] {
  switch (name) {
    case "soup":
      return soupMarks(x, y, size);
    case "rice":
      return riceMarks(x, y, size);
    case "greens":
      return greenMarks(x, y, size);
    case "bread":
      return breadMarks(x, y, size);
  }
}

function plateMarks(width: number, height: number, dishes: KitchenDish[]): Mark[] {
  const cx = width / 2;
  const cy = height / 2;
  const rx = width * 0.46;
  const ry = height * 0.44;
  const reach = Math.min(rx, ry);
  const onPlate = DISH_ORDER.filter((name) =>
    dishes.some((dish) => dish.name === name && dish.place === "on"),
  );
  const layout = spots(onPlate.length, reach);
  const size =
    reach *
    (onPlate.length <= 1 ? 0.34 : onPlate.length === 2 ? 0.26 : onPlate.length === 3 ? 0.22 : 0.18);
  const ring = Math.max(4, reach * 0.035);
  const marks: Mark[] = [
    { path: oval(cx, cy, rx, ry), color: kitchen.plate },
    { path: oval(cx, cy, rx * 0.78, ry * 0.78), color: kitchen.well },
    { path: oval(cx, cy, rx, ry), color: kitchen.ink, stroke: ring },
    { path: oval(cx, cy, rx * 0.72, ry * 0.72), color: kitchen.ink, stroke: Math.max(2, ring * 0.55) },
    { path: circle(cx, cy, reach * 0.045), color: kitchen.ink },
  ];
  onPlate.forEach((name, index) => {
    const spot = layout[index];
    if (!spot) return;
    marks.push(...dishMarks(name, cx + spot.x, cy + spot.y, size));
  });
  return marks;
}

export function PlateArt({ dishes }: { dishes: KitchenDish[] }) {
  const [box, setBox] = useState({ width: 0, height: 0 });
  const marks = box.width > 0 && box.height > 0 ? plateMarks(box.width, box.height, dishes) : [];

  return (
    <View
      style={styles.fill}
      onLayout={(event) => {
        const { width, height } = event.nativeEvent.layout;
        setBox((prev) => (prev.width === width && prev.height === height ? prev : { width, height }));
      }}
    >
      {box.width > 0 && box.height > 0 ? (
        <Canvas style={{ width: box.width, height: box.height }}>
          {marks.map((mark, index) => (
            <Path
              key={`${dishes.map((dish) => dish.place).join("")}-${index}`}
              path={mark.path}
              color={mark.color}
              style={mark.stroke ? "stroke" : "fill"}
              strokeWidth={mark.stroke ?? 0}
            />
          ))}
        </Canvas>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  fill: {
    flex: 1,
  },
});
