import { Text, View } from "react-native";
import { Region } from "@core/types";
import { SummonerIdentityStyles } from "./SummonerIdentity.style";

type SummonerIdentityProps = {
  name: string;
  tag: string;
  region: Region;
};

const SummonerIdentity = ({ name, tag, region }: SummonerIdentityProps) => {
  const firstLetter = name.charAt(0).toUpperCase();

  return (
    <View style={SummonerIdentityStyles.container}>
      <View style={SummonerIdentityStyles.avatarContainer}>
        <Text style={SummonerIdentityStyles.avatarLetter}>{firstLetter}</Text>
      </View>
      <View style={SummonerIdentityStyles.infoContainer}>
        <View style={SummonerIdentityStyles.nameRow}>
          <Text style={SummonerIdentityStyles.name}>{name}</Text>
          <Text style={SummonerIdentityStyles.tag}>#{tag}</Text>
        </View>
        <View style={SummonerIdentityStyles.regionBadge}>
          <Text style={SummonerIdentityStyles.regionText}>{region}</Text>
        </View>
      </View>
    </View>
  );
};

SummonerIdentity.displayName = "SummonerIdentity";

export { SummonerIdentity };
