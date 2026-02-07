import { StatusBar } from "expo-status-bar";
import { StyleSheet } from "react-native";
import { THEME } from "@core/theme";
import { Profile } from "@screens/Profile";
import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";

export default function App() {
  return (
    <SafeAreaProvider>
      <SafeAreaView style={styles.container}>
        <Profile />
        <StatusBar style="light" />
      </SafeAreaView>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: THEME.color.background,
    justifyContent: "center",
  },
});
