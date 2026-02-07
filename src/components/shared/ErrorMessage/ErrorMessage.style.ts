import { THEME } from "@core/theme";
import { StyleSheet } from "react-native";

export const ErrorMessageStyles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    alignSelf: "stretch",
    backgroundColor: THEME.color.background,
  },
  errorText: {
    color: THEME.text.error,
    fontSize: 36,
    fontWeight: "bold",
  },
  retryButton: {
    borderRadius: 6,
    backgroundColor: THEME.color.accent,
    padding: 12,
    width: "25%",
    marginTop: 24,
    justifyContent: "center",
    alignItems: "center",
  },
  retryText: {
    color: THEME.text.primary,
    fontSize: 24,
    fontWeight: "bold",
  },
});
