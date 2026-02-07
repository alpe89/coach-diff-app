import { Text, View } from "react-native";
import { Tier, Division } from "@core/types";
import { RankBadgeStyles } from "./RankBadge.style";

type RankBadgeProps = {
  tier: Tier;
  division: Division;
  lp: number;
};

const RankBadge = ({ tier, division, lp }: RankBadgeProps) => {
  return (
    <View style={RankBadgeStyles.container}>
      <Text style={RankBadgeStyles.rank}>
        {tier} <Text style={RankBadgeStyles.division}>{division}</Text>
      </Text>
      <Text style={RankBadgeStyles.lp}>{lp} LP</Text>
    </View>
  );
};

RankBadge.displayName = "RankBadge";

export { RankBadge };
