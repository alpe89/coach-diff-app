import { ActivityIndicator, View } from "react-native";
import { THEME } from "@core/theme";

import { SpinnerStyles } from "./Spinner.style";

const Spinner = () => {
  return (
    <View style={SpinnerStyles.container}>
      <ActivityIndicator size="large" color={THEME.color.accent} />
    </View>
  );
};

Spinner.displayName = "Spinner";

export { Spinner };
