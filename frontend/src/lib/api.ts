import {
  TimeEntriesResponse,
  TimeEntry,
  CreateTimeEntryInput,
} from "@/types";

const API_BASE_URL = "http://localhost:3001/api";

export async function getTimeEntries(): Promise<TimeEntriesResponse> {
  const response = await fetch(`${API_BASE_URL}/time-entries`);

  if (!response.ok) {
    throw new Error("Failed to fetch time entries");
  }

  return response.json();
}

export async function createTimeEntry(
  input: CreateTimeEntryInput
): Promise<TimeEntry> {
  const response = await fetch(`${API_BASE_URL}/time-entries`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(input),
  });

  if (!response.ok) {
    const errorData = await response.json();
    throw new Error(errorData.message || "Failed to create time entry");
  }

  return response.json();
}
