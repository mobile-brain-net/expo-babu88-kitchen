import { ScrollView, StyleSheet, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { dishLabel, dishesOnPlate, placeLabel, plateCountLine } from "./dishes";
import { kitchen } from "./theme";
import { useKitchenDish } from "./useKitchenDish";

export function DishListScreen() {
  const insets = useSafeAreaInsets();
  const { dishes } = useKitchenDish();
  const onPlate = dishesOnPlate(dishes).length;

  return (
    <ScrollView
      style={styles.screen}
      contentContainerStyle={[styles.content, { paddingBottom: insets.bottom + 24 }]}
    >
      <Text style={styles.count}>{plateCountLine(onPlate)}</Text>
      {dishes.map((dish) => {
        const crossed = dish.place === "crossed";
        return (
          <View key={dish.name} style={styles.row}>
            <Text style={[styles.name, crossed && styles.struck]}>{dishLabel(dish.name)}</Text>
            <Text style={styles.place}>{placeLabel(dish.place)}</Text>
          </View>
        );
      })}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: kitchen.yellow,
  },
  content: {
    paddingHorizontal: 16,
    paddingTop: 16,
  },
  count: {
    color: kitchen.ink,
    fontSize: 22,
    fontWeight: "700",
    marginBottom: 16,
  },
  row: {
    backgroundColor: kitchen.cream,
    borderRadius: 18,
    borderWidth: 3,
    borderColor: kitchen.ink,
    paddingHorizontal: 16,
    paddingVertical: 14,
    marginBottom: 12,
  },
  name: {
    color: kitchen.ink,
    fontSize: 22,
    fontWeight: "700",
  },
  struck: {
    textDecorationLine: "line-through",
  },
  place: {
    color: kitchen.ink,
    fontSize: 16,
    marginTop: 4,
  },
});
