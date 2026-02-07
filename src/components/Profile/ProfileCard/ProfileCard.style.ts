import { Platform, StyleSheet } from "react-native";
import { THEME } from "@core/theme";

const ProfileCardStyles = StyleSheet.create({
  container: {
    backgroundColor: THEME.color.card,
    borderRadius: 12,
    padding: 24,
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
  header: {
    alignItems: "center",
    borderBottomWidth: 1,
    borderBottomColor: "rgba(240, 230, 210, 0.1)",
    paddingBottom: 12,
    marginBottom: 8,
  },
  summonerName: {
    fontSize: 28,
    fontWeight: "bold",
    color: THEME.text.primary,
  },
  summonerTag: {
    fontSize: 18,
    fontWeight: "normal",
    color: THEME.text.secondary,
  },
  statsSection: {
    marginTop: 8,
  },
});

export { ProfileCardStyles };
