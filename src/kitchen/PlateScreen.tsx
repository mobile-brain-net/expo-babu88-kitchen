import type { NativeStackScreenProps } from "@react-navigation/native-stack";
import { Image, Pressable, StyleSheet, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { dishesOnPlate, plateCountLine } from "./dishes";
import { PlateArt } from "./PlateArt";
import type { KitchenRoutes } from "./routes";
import { kitchen } from "./theme";
import { useKitchenDish } from "./useKitchenDish";

const mark = require("../../assets/icon.png");

type Props = NativeStackScreenProps<KitchenRoutes, "Plate">;

export function PlateScreen({ navigation }: Props) {
  const insets = useSafeAreaInsets();
  const { dishes, ready, addDish, crossLast } = useKitchenDish();
  const onPlate = dishesOnPlate(dishes).length;
  const canAdd = ready && dishes.some((dish) => dish.place === "aside");
  const canCross = ready && onPlate > 0;

  return (
    <View style={styles.screen}>
      <View style={[styles.header, { paddingTop: insets.top + 10 }]}>
        <Image source={mark} style={styles.mark} accessibilityLabel="Kitchen card" />
        <Text style={styles.title}>Kitchen card</Text>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Dishes"
          onPress={() => navigation.navigate("Dishes")}
          style={({ pressed }) => [styles.dishes, pressed && styles.pressed]}
        >
          <Text style={styles.dishesText}>Dishes</Text>
        </Pressable>
      </View>
      <View style={styles.card}>
        <PlateArt dishes={dishes} />
      </View>
      <Text style={styles.count}>{plateCountLine(onPlate)}</Text>
      <View style={[styles.actions, { paddingBottom: insets.bottom + 18 }]}>
        <Pressable
          accessibilityRole="button"
          accessibilityState={{ disabled: !canAdd }}
          disabled={!canAdd}
          onPress={addDish}
          style={({ pressed }) => [styles.button, !canAdd && styles.buttonOff, pressed && canAdd && styles.pressed]}
        >
          <Text style={styles.buttonText}>Add a dish</Text>
        </Pressable>
        <Pressable
          accessibilityRole="button"
          accessibilityState={{ disabled: !canCross }}
          disabled={!canCross}
          onPress={crossLast}
          style={({ pressed }) => [styles.button, !canCross && styles.buttonOff, pressed && canCross && styles.pressed]}
        >
          <Text style={styles.buttonText}>Cross off the last</Text>
        </Pressable>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Open the card"
          onPress={() => navigation.navigate("KitchenPage")}
          style={({ pressed }) => [styles.pageButton, pressed && styles.pressed]}
        >
          <Text style={styles.pageText}>Open the card</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: kitchen.yellow,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 16,
    paddingBottom: 10,
    gap: 10,
  },
  mark: {
    width: 40,
    height: 40,
    borderRadius: 10,
  },
  title: {
    flex: 1,
    color: kitchen.ink,
    fontSize: 22,
    fontWeight: "700",
  },
  dishes: {
    backgroundColor: kitchen.ink,
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: 10,
  },
  dishesText: {
    color: kitchen.yellow,
    fontSize: 16,
    fontWeight: "700",
  },
  card: {
    flex: 1,
    marginHorizontal: 16,
    backgroundColor: kitchen.cream,
    borderRadius: 28,
    borderWidth: 4,
    borderColor: kitchen.ink,
    overflow: "hidden",
  },
  count: {
    color: kitchen.ink,
    fontSize: 22,
    fontWeight: "700",
    textAlign: "center",
    marginTop: 14,
    marginBottom: 12,
    paddingHorizontal: 16,
  },
  actions: {
    paddingHorizontal: 16,
    gap: 10,
  },
  button: {
    backgroundColor: kitchen.ink,
    borderRadius: 16,
    minHeight: 56,
    alignItems: "center",
    justifyContent: "center",
  },
  buttonOff: {
    opacity: 0.38,
  },
  pressed: {
    opacity: 0.82,
  },
  buttonText: {
    color: kitchen.yellow,
    fontSize: 18,
    fontWeight: "700",
  },
  pageButton: {
    backgroundColor: kitchen.cream,
    borderRadius: 16,
    minHeight: 56,
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 2,
    borderColor: kitchen.ink,
  },
  pageText: {
    color: kitchen.ink,
    fontSize: 18,
    fontWeight: "700",
  },
});
