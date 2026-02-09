import { Platform, StyleSheet } from "react-native";
import { THEME } from "@core/theme";

const ProfileCardStyles = StyleSheet.create({
  rankCard: {
    backgroundColor: THEME.color.card,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: THEME.color.cardBorder,
    padding: 20,
    marginHorizontal: 20,
    alignSelf: "stretch",
    ...Platform.select({
      ios: {
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 8,
      },
      android: {
        elevation: 6,
      },
    }),
  },
  statsRow: {
    flexDirection: "row",
    marginHorizontal: 20,
    marginTop: 16,
    gap: 10,
    alignSelf: "stretch",
  },
});

export { ProfileCardStyles };
