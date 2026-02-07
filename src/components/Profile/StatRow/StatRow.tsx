import { Text, View } from "react-native";
import { StatRowStyles } from "./StatRow.style";

type StatRowProps = {
  label: string;
  value: string;
};

const StatRow = ({ label, value }: StatRowProps) => {
  return (
    <View style={StatRowStyles.container}>
      <Text style={StatRowStyles.label}>{label}</Text>
      <Text style={StatRowStyles.value}>{value}</Text>
    </View>
  );
};

StatRow.displayName = "StatRow";

export { StatRow };
