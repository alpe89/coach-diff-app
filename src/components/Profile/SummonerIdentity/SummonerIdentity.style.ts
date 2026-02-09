import { StyleSheet } from "react-native";
import { THEME } from "@core/theme";

const SummonerIdentityStyles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 24,
    paddingVertical: 20,
    gap: 16,
  },
  avatarContainer: {
    width: 72,
    height: 72,
    borderRadius: 36,
    borderWidth: 3,
    borderColor: THEME.color.avatarRing,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: THEME.color.card,
  },
  avatarLetter: {
    fontSize: 28,
    fontWeight: "bold",
    color: THEME.text.primary,
  },
  infoContainer: {
    flex: 1,
  },
  nameRow: {
    flexDirection: "row",
    alignItems: "baseline",
  },
  name: {
    fontSize: 28,
    fontWeight: "bold",
    color: THEME.text.primary,
  },
  tag: {
    fontSize: 16,
    color: THEME.text.secondary,
  },
  regionBadge: {
    marginTop: 6,
    alignSelf: "flex-start",
    backgroundColor: THEME.color.regionBadge,
    paddingHorizontal: 10,
    paddingVertical: 3,
    borderRadius: 10,
  },
  regionText: {
    fontSize: 11,
    fontWeight: "700",
    color: THEME.color.accent,
    letterSpacing: 1,
  },
});

export { SummonerIdentityStyles };
