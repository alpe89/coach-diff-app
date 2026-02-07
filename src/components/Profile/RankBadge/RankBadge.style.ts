import { THEME } from "@core/theme";
import { StyleSheet } from "react-native";

const RankBadgeStyles = StyleSheet.create({
  container: {
    alignItems: "center",
    paddingVertical: 16,
  },
  rank: {
    fontSize: 28,
    fontWeight: "bold",
    color: THEME.color.accent,
    letterSpacing: 2,
  },
  division: {
    fontSize: 28,
    fontWeight: "600",
    color: THEME.text.primary,
  },
  lp: {
    fontSize: 14,
    color: THEME.text.secondary,
    marginTop: 4,
  },
});

export { RankBadgeStyles };
