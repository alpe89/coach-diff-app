import { THEME } from "@core/theme";
import { StyleSheet } from "react-native";

const StatRowStyles = StyleSheet.create({
  container: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderBottomColor: "rgba(240, 230, 210, 0.08)",
  },
  label: {
    fontSize: 14,
    color: THEME.text.secondary,
    textTransform: "uppercase",
    letterSpacing: 1,
  },
  value: {
    fontSize: 16,
    color: THEME.text.primary,
    fontWeight: "600",
  },
});

export { StatRowStyles };
