export interface TopDonor {
  id: number;
  name: string;
  sum: number;
}

export interface Statistics {
  totalFundraisings: number;
  totalDonors: number;
  totalRaised: number | null;
  topDonors: TopDonor[];
}
