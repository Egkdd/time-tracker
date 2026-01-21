export interface TimeEntry {
  id: number;
  date: string;
  project: string;
  hours: number;
  description: string;
  createdAt: string;
  updatedAt: string;
}

export interface TimeEntriesResponse {
  entries: TimeEntry[];
  totals: {
    byDate: Record<string, number>;
    grandTotal: number;
  };
}

export interface CreateTimeEntryInput {
  date: string;
  project: string;
  hours: number;
  description: string;
}

export const PROJECTS = [
  "Viso Internal",
  "Client A",
  "Client B",
  "Personal Development",
] as const;

export type Project = (typeof PROJECTS)[number];
