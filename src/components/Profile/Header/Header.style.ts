import { StyleSheet } from "react-native";
import { THEME } from "@core/theme";

const HeaderStyles = StyleSheet.create({
  container: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    paddingVertical: 16,
    paddingHorizontal: 20,
  },
  titleContainer: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  crown: {
    fontSize: 18,
    color: THEME.color.accent,
  },
  title: {
    fontSize: 18,
    fontWeight: "700",
    color: THEME.color.accent,
    letterSpacing: 3,
  },
  refreshButton: {
    position: "absolute",
    right: 20,
    padding: 8,
  },
  refreshText: {
    fontSize: 18,
    color: THEME.text.secondary,
  },
});

export { HeaderStyles };
