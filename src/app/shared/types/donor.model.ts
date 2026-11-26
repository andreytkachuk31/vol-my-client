export interface Donor {
  id?: number;
  name: string;
  sum: number;
  fundraisingId?: number;
  uiMetadata?: DonorUIMetadata; // metadata only for UI
}

export interface DonorUIMetadata {
  isNew?: boolean,
  editing?: boolean
}
