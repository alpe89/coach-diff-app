import { StyleSheet, View } from "react-native";
import Svg, { Polygon } from "react-native-svg";
import { THEME } from "@core/theme";

type HexagonProps = {
  cx: number;
  cy: number;
  size: number;
  opacity: number;
};

const getHexPoints = (cx: number, cy: number, size: number): string => {
  const points: string[] = [];
  for (let i = 0; i < 6; i++) {
    const angle = (Math.PI / 3) * i - Math.PI / 6;
    const x = cx + size * Math.cos(angle);
    const y = cy + size * Math.sin(angle);
    points.push(`${x},${y}`);
  }
  return points.join(" ");
};

const hexagons: HexagonProps[] = [
  { cx: 340, cy: 80, size: 45, opacity: 0.1 },
  { cx: 360, cy: 160, size: 30, opacity: 0.06 },
  { cx: 20, cy: 400, size: 35, opacity: 0.07 },
  { cx: 380, cy: 450, size: 50, opacity: 0.09 },
  { cx: 50, cy: 650, size: 40, opacity: 0.06 },
  { cx: 350, cy: 700, size: 25, opacity: 0.1 },
  { cx: -10, cy: 200, size: 55, opacity: 0.05 },
  { cx: 300, cy: 300, size: 20, opacity: 0.08 },
];

const HexBackground = () => {
  return (
    <View style={styles.container} pointerEvents="none">
      <Svg width="100%" height="100%" style={StyleSheet.absoluteFill}>
        {hexagons.map((hex, index) => (
          <Polygon
            key={index}
            points={getHexPoints(hex.cx, hex.cy, hex.size)}
            fill="none"
            stroke={THEME.color.accent}
            strokeWidth={1}
            opacity={hex.opacity}
          />
        ))}
      </Svg>
    </View>
  );
};

HexBackground.displayName = "HexBackground";

export { HexBackground };

const styles = StyleSheet.create({
  container: {
    ...StyleSheet.absoluteFillObject,
  },
});
