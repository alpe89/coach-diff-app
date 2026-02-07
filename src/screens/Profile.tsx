import { ErrorMessage, Spinner } from "@components/shared";
import { useProfile } from "@hooks/Profile/useProfile";
import { ProfileCard } from "@components/Profile/ProfileCard/ProfileCard";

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

  return <ProfileCard profile={profile} />;
};

Profile.displayName = "Profile";

export { Profile };
