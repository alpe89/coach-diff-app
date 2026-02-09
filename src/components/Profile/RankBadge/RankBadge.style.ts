import { StyleSheet } from "react-native";
import { THEME } from "@core/theme";

const RankBadgeStyles = StyleSheet.create({
  container: {
    alignItems: "center",
    paddingVertical: 8,
  },
  rank: {
    fontSize: 26,
    fontWeight: "bold",
    color: THEME.text.primary,
    letterSpacing: 2,
  },
  division: {
    fontSize: 26,
    fontWeight: "bold",
    color: THEME.text.primary,
  },
  lp: {
    fontSize: 16,
    fontWeight: "600",
    color: THEME.color.accent,
    marginTop: 2,
  },
});

export { RankBadgeStyles };
