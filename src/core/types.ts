export enum Region {
  EUW1 = "EUW1",
  NA1 = "NA1",
  EUN1 = "EUN1",
  KR = "KR",
  JP1 = "JP1",
  BR1 = "BR1",
  OC1 = "OC1",
  TR1 = "TR1",
  RU = "RU",
}

export enum Tier {
  IRON = "IRON",
  BRONZE = "BRONZE",
  SILVER = "SILVER",
  GOLD = "GOLD",
  PLATINUM = "PLATINUM",
  DIAMOND = "DIAMOND",
  MASTER = "MASTER",
  GRANDMASTER = "GRANDMASTER",
  CHALLENGER = "CHALLENGER",
}

export enum Division {
  I = "I",
  II = "II",
  III = "III",
  IV = "IV",
}

export type SummonerProfile = {
  name: string;
  tag: string;
  region: Region;
  tier: Tier;
  division: Division;
  lp: number;
  wins: number;
  losses: number;
  gamesPlayed: number;
  winRate: number;
};
