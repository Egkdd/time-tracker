export class TimeEntryResponseDto {
  id: number;
  date: string;
  project: string;
  hours: number;
  description: string;
  createdAt: string;
  updatedAt: string;
}

export class TimeEntriesListResponseDto {
  entries: TimeEntryResponseDto[];
  totals: {
    byDate: Record<string, number>;
    grandTotal: number;
  };
}
