import { StyleSheet } from "react-native";
import { THEME } from "@core/theme";

const StatCardStyles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: THEME.color.card,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: THEME.color.statCardBorder,
    paddingVertical: 14,
    alignItems: "center",
    justifyContent: "center",
  },
  value: {
    fontSize: 20,
    fontWeight: "bold",
    color: THEME.text.primary,
  },
  label: {
    fontSize: 11,
    color: THEME.text.secondary,
    marginTop: 4,
    textAlign: "center",
  },
});

export { StatCardStyles };
