import { ScrollView, StyleSheet, View } from "react-native";
import { ErrorMessage, Spinner } from "@components/shared";
import { HexBackground } from "@components/shared/HexBackground/HexBackground";
import { useProfile } from "@hooks/Profile/useProfile";
import { Header } from "@components/Profile/Header/Header";
import { SummonerIdentity } from "@components/Profile/SummonerIdentity/SummonerIdentity";
import { ProfileCard } from "@components/Profile/ProfileCard/ProfileCard";
import { THEME } from "@core/theme";

const Profile = () => {
  const { profile, isFetching, error, refetch } = useProfile();

  if (isFetching) {
    return <Spinner />;
  }

  if (error !== null) {
    return <ErrorMessage onRetry={refetch}>{error.message}</ErrorMessage>;
  }

  if (profile === null) {
    return <ErrorMessage onRetry={refetch}>No profile data available</ErrorMessage>;
  }

  return (
    <View style={styles.wrapper}>
      <HexBackground />
      <ScrollView
        style={styles.container}
        contentContainerStyle={styles.content}
      >
        <Header onRefresh={refetch} />
        <SummonerIdentity
          name={profile.name}
          tag={profile.tag}
          region={profile.region}
        />
        <ProfileCard profile={profile} />
      </ScrollView>
    </View>
  );
};

Profile.displayName = "Profile";

export { Profile };

const styles = StyleSheet.create({
  wrapper: {
    flex: 1,
    backgroundColor: THEME.color.background,
  },
  container: {
    flex: 1,
  },
  content: {
    paddingBottom: 32,
  },
});
