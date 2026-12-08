import { DefaultTheme, NavigationContainer, type Theme } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { StatusBar } from "expo-status-bar";
import { StyleSheet } from "react-native";
import { GestureHandlerRootView } from "react-native-gesture-handler";
import { SafeAreaProvider } from "react-native-safe-area-context";

import { DishListScreen } from "./src/kitchen/DishListScreen";
import { KitchenPageScreen } from "./src/kitchen/KitchenPageScreen";
import { PlateScreen } from "./src/kitchen/PlateScreen";
import type { KitchenRoutes } from "./src/kitchen/routes";
import { kitchen } from "./src/kitchen/theme";

const Stack = createNativeStackNavigator<KitchenRoutes>();

const kitchenTheme: Theme = {
  ...DefaultTheme,
  colors: {
    ...DefaultTheme.colors,
    background: kitchen.yellow,
    card: kitchen.yellow,
    primary: kitchen.ink,
    text: kitchen.ink,
    border: kitchen.yellow,
    notification: kitchen.ink,
  },
};

export default function App() {
  return (
    <GestureHandlerRootView style={styles.root}>
      <SafeAreaProvider>
        <NavigationContainer theme={kitchenTheme}>
          <StatusBar style="dark" />
          <Stack.Navigator
            screenOptions={{
              headerStyle: { backgroundColor: kitchen.yellow },
              headerShadowVisible: false,
              headerTintColor: kitchen.ink,
              headerTitleStyle: { fontWeight: "700" },
              contentStyle: { backgroundColor: kitchen.yellow },
            }}
          >
            <Stack.Screen name="Plate" component={PlateScreen} options={{ headerShown: false }} />
            <Stack.Screen name="Dishes" component={DishListScreen} options={{ title: "Dishes" }} />
            <Stack.Screen name="KitchenPage" component={KitchenPageScreen} options={{ title: "The card" }} />
          </Stack.Navigator>
        </NavigationContainer>
      </SafeAreaProvider>
    </GestureHandlerRootView>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: kitchen.yellow,
  },
});
