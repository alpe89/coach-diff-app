import { API_BASE_URL } from "@core/constants";
import { SummonerProfile } from "@core/types";

const fetchProfile = async (): Promise<SummonerProfile> => {
  console.log(API_BASE_URL);
  const response = await fetch(`${API_BASE_URL}/profile`);

  if (!response.ok) {
    throw new Error("Failed to fetch profile data");
  }

  return await response.json();
};

export const profileService = {
  fetchProfile,
};
