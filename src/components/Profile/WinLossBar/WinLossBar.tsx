import { Text, View } from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { WinLossBarStyles } from "./WinLossBar.style";

type WinLossBarProps = {
  wins: number;
  losses: number;
};

const WinLossBar = ({ wins, losses }: WinLossBarProps) => {
  const total = wins + losses;
  const winPercent = total > 0 ? (wins / total) * 100 : 50;
  const lossPercent = 100 - winPercent;

  return (
    <View style={WinLossBarStyles.container}>
      <Text style={WinLossBarStyles.label}>{wins}W / {losses}L</Text>
      <View style={WinLossBarStyles.barContainer}>
        <LinearGradient
          colors={["#3DA863", "#2D8B4E", "#1F6B3A"]}
          start={{ x: 0, y: 0 }}
          end={{ x: 0, y: 1 }}
          style={[WinLossBarStyles.segment, { width: `${winPercent}%` }]}
        />
        <LinearGradient
          colors={["#B83A3A", "#8B2D2D", "#6B1F1F"]}
          start={{ x: 0, y: 0 }}
          end={{ x: 0, y: 1 }}
          style={[WinLossBarStyles.segment, { width: `${lossPercent}%` }]}
        />
        <View style={WinLossBarStyles.glassOverlay} />
      </View>
    </View>
  );
};

WinLossBar.displayName = "WinLossBar";

export { WinLossBar };
