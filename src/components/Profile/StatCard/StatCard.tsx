import { Text, View } from "react-native";
import { StatCardStyles } from "./StatCard.style";

type StatCardProps = {
  value: string;
  label: string;
};

const StatCard = ({ value, label }: StatCardProps) => {
  return (
    <View style={StatCardStyles.container}>
      <Text style={StatCardStyles.value}>{value}</Text>
      <Text style={StatCardStyles.label}>{label}</Text>
    </View>
  );
};

StatCard.displayName = "StatCard";

export { StatCard };
