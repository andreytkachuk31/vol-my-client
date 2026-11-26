import { Draw } from "./draw.model";

export interface Fundraising {
  id?: number;
  name: string;
  description?: string;
  image?: string;
  tag: string;
  status: string;
  progressPercent?: number;
  currentSum?: number;
  totalSum: number;
  startDate: Date;
  endDate: Date;
  draw?: Draw;
}
