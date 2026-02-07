import { THEME } from "@core/theme";
import { StyleSheet } from "react-native";

export const SpinnerStyles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    alignSelf: "stretch",
    backgroundColor: THEME.color.spinnerBackground,
  },
});
