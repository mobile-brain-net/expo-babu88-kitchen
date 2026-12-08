import { StyleSheet } from "react-native";
import { WebView } from "react-native-webview";

import { renderKitchenPage } from "./renderKitchenPage";
import { kitchen } from "./theme";
import { useKitchenDish } from "./useKitchenDish";

export function KitchenPageScreen() {
  const { dishes } = useKitchenDish();
  const html = renderKitchenPage(dishes);

  return (
    <WebView
      source={{ html }}
      originWhitelist={["about:blank"]}
      javaScriptEnabled={false}
      domStorageEnabled={false}
      setSupportMultipleWindows={false}
      allowFileAccess={false}
      onShouldStartLoadWithRequest={(request) => request.url === "about:blank"}
      style={styles.page}
    />
  );
}

const styles = StyleSheet.create({
  page: {
    flex: 1,
    backgroundColor: kitchen.yellow,
  },
});
