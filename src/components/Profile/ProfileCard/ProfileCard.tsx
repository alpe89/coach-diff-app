import { Text, View } from "react-native";
import { SummonerProfile } from "@core/types";
import { RankBadge } from "../RankBadge/RankBadge";
import { StatRow } from "../StatRow/StatRow";
import { ProfileCardStyles } from "./ProfileCard.style";

type ProfileCardProps = {
  profile: SummonerProfile;
};

const ProfileCard = ({ profile }: ProfileCardProps) => {
  const winRate = (profile.winRate * 100).toFixed(1);

  return (
    <View style={ProfileCardStyles.container}>
      <View style={ProfileCardStyles.header}>
        <Text style={ProfileCardStyles.summonerName}>
          {profile.name}
          <Text style={ProfileCardStyles.summonerTag}>#{profile.tag}</Text>
        </Text>
      </View>

      <RankBadge tier={profile.tier} division={profile.division} lp={profile.lp} />

      <View style={ProfileCardStyles.statsSection}>
        <StatRow label="Wins" value={String(profile.wins)} />
        <StatRow label="Losses" value={String(profile.losses)} />
        <StatRow label="Total Games" value={String(profile.gamesPlayed)} />
        <StatRow label="Win Rate" value={`${winRate}%`} />
      </View>
    </View>
  );
};

ProfileCard.displayName = "ProfileCard";

export { ProfileCard };
