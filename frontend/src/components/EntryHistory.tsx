"use client";

import { useEffect, useState, useCallback } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { DayGroup } from "./DayGroup";
import { getTimeEntries } from "@/lib/api";
import { TimeEntry, TimeEntriesResponse } from "@/types";

interface EntryHistoryProps {
  refreshTrigger: number;
}

export function EntryHistory({ refreshTrigger }: EntryHistoryProps) {
  const [data, setData] = useState<TimeEntriesResponse | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchEntries = useCallback(async () => {
    try {
      setLoading(true);
      const response = await getTimeEntries();
      setData(response);
      setError(null);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to fetch entries");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchEntries();
  }, [fetchEntries, refreshTrigger]);

  if (loading) {
    return (
      <Card>
        <CardContent className="p-6">
          <p className="text-muted-foreground text-center">Loading entries...</p>
        </CardContent>
      </Card>
    );
  }

  if (error) {
    return (
      <Card>
        <CardContent className="p-6">
          <p className="text-red-500 text-center">{error}</p>
        </CardContent>
      </Card>
    );
  }

  if (!data || data.entries.length === 0) {
    return (
      <Card>
        <CardContent className="p-6">
          <p className="text-muted-foreground text-center">
            No time entries yet. Start logging your time!
          </p>
        </CardContent>
      </Card>
    );
  }

  const entriesByDate = data.entries.reduce<Record<string, TimeEntry[]>>(
    (acc, entry) => {
      const dateKey = entry.date.split("T")[0];
      if (!acc[dateKey]) {
        acc[dateKey] = [];
      }
      acc[dateKey].push(entry);
      return acc;
    },
    {}
  );

  const sortedDates = Object.keys(entriesByDate).sort(
    (a, b) => new Date(b).getTime() - new Date(a).getTime()
  );

  return (
    <div className="space-y-4">
      <Card>
        <CardHeader>
          <div className="flex justify-between items-center">
            <CardTitle>Time History</CardTitle>
            <span className="text-sm font-medium">
              Grand Total: {data.totals.grandTotal.toFixed(2)} hours
            </span>
          </div>
        </CardHeader>
      </Card>

      {sortedDates.map((date) => (
        <DayGroup
          key={date}
          date={date}
          entries={entriesByDate[date]}
          totalHours={data.totals.byDate[date] || 0}
        />
      ))}
    </div>
  );
}
