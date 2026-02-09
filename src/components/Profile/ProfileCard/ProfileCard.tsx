import { View } from "react-native";
import { SummonerProfile } from "@core/types";
import { RankBadge } from "../RankBadge/RankBadge";
import { WinLossBar } from "../WinLossBar/WinLossBar";
import { StatCard } from "../StatCard/StatCard";
import { ProfileCardStyles } from "./ProfileCard.style";

type ProfileCardProps = {
  profile: SummonerProfile;
};

const ProfileCard = ({ profile }: ProfileCardProps) => {
  const winRate = (profile.winRate * 100).toFixed(1);

  return (
    <>
      <View style={ProfileCardStyles.rankCard}>
        <RankBadge tier={profile.tier} division={profile.division} lp={profile.lp} />
        <WinLossBar wins={profile.wins} losses={profile.losses} />
      </View>

      <View style={ProfileCardStyles.statsRow}>
        <StatCard value={String(profile.gamesPlayed)} label="Games Played" />
        <StatCard value={`${winRate}%`} label="Win Rate" />
        <StatCard
          value={`${profile.wins}W - ${profile.losses}L`}
          label="Record"
        />
      </View>
    </>
  );
};

ProfileCard.displayName = "ProfileCard";

export { ProfileCard };
