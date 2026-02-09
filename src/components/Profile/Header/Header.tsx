import { Pressable, Text, View } from "react-native";
import { HeaderStyles } from "./Header.style";

type HeaderProps = {
  onRefresh: () => void;
};

const Header = ({ onRefresh }: HeaderProps) => {
  return (
    <View style={HeaderStyles.container}>
      <View style={HeaderStyles.titleContainer}>
        <Text style={HeaderStyles.crown}>👑</Text>
        <Text style={HeaderStyles.title}>COACH DIFF</Text>
      </View>
      <Pressable onPress={onRefresh} style={HeaderStyles.refreshButton}>
        <Text style={HeaderStyles.refreshText}>↻</Text>
      </Pressable>
    </View>
  );
};

Header.displayName = "Header";

export { Header };
