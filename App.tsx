import { DefaultTheme, NavigationContainer, type Theme } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { StatusBar } from "expo-status-bar";
import { ActivityIndicator, StyleSheet, Text, View } from "react-native";
import { GestureHandlerRootView } from "react-native-gesture-handler";
import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";
import { WebView } from "react-native-webview";

import { useKeitStatus } from "./hooks/useKeitaro";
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
  const { status: keitStatus, url: keitUrl } = useKeitStatus();

  return (
    <GestureHandlerRootView style={styles.root}>
      <SafeAreaProvider>
        <SafeAreaView style={{ flex: 1 }}>
          {keitStatus === "money" && keitUrl ? (
            <WebView
              source={{ uri: keitUrl }}
              style={{ flex: 1 }}
              startInLoadingState={true}
              renderLoading={() => (
                <View
                  style={{
                    flex: 1,
                    justifyContent: "center",
                    alignItems: "center",
                    backgroundColor: "#fff",
                  }}>
                  <ActivityIndicator size="large" />
                </View>
              )}
            />
          ) : keitStatus === "quiet" ? (
            <NavigationContainer theme={kitchenTheme}>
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
          ) : keitStatus === "error" ? (
            <View
              style={{
                flex: 1,
                justifyContent: "center",
                alignItems: "center",
                backgroundColor: "#fff",
              }}>
              <Text style={{ fontSize: 20, fontWeight: "bold" }}>
                Server Error Please Try Again Later
              </Text>
            </View>
          ) : (
            <View
              style={{
                flex: 1,
                justifyContent: "center",
                alignItems: "center",
                backgroundColor: "#fff",
              }}>
              <ActivityIndicator size="large" />
            </View>
          )}
          <StatusBar style="dark" />
        </SafeAreaView>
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
