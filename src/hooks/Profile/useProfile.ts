import { useEffect, useState } from "react";
import { SummonerProfile } from "@core/types";
import { profileService } from "@core/services/Profile/profileService";

const useProfile = () => {
  const [profile, setProfile] = useState<SummonerProfile | null>(null);
  const [isFetching, setIsFetching] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  const refetch = async () => {
    try {
      setError(null);
      setIsFetching(true);
      setProfile(await profileService.fetchProfile());
    } catch (err) {
      setError(err as Error);
    } finally {
      setIsFetching(false);
    }
  };

  useEffect(() => {
    const fetchProfile = async () => {
      await refetch();
    };

    fetchProfile();
  }, []);

  return { profile, isFetching, error, refetch };
};

export { useProfile };
