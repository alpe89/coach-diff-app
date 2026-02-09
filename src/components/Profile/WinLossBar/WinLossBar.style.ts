import { StyleSheet } from "react-native";
import { THEME } from "@core/theme";

const WinLossBarStyles = StyleSheet.create({
  container: {
    marginTop: 12,
  },
  label: {
    fontSize: 13,
    fontWeight: "600",
    color: THEME.text.primary,
    textAlign: "center",
    marginBottom: 6,
  },
  barContainer: {
    flexDirection: "row",
    height: 30,
    borderRadius: 15,
    overflow: "hidden",
  },
  segment: {
    height: "100%",
  },
  glassOverlay: {
    ...StyleSheet.absoluteFillObject,
    borderRadius: 15,
    borderWidth: 1,
    borderColor: "rgba(255, 255, 255, 0.1)",
    backgroundColor: "transparent",
    borderTopColor: "rgba(255, 255, 255, 0.2)",
    borderBottomColor: "rgba(0, 0, 0, 0.15)",
  },
});

export { WinLossBarStyles };
