"use client";

import { useState } from "react";
import { TimeEntryForm } from "@/components/TimeEntryForm";
import { EntryHistory } from "@/components/EntryHistory";

export default function Home() {
  const [refreshTrigger, setRefreshTrigger] = useState(0);

  const handleEntryCreated = () => {
    setRefreshTrigger((prev) => prev + 1);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto py-8 px-4">
        <h1 className="text-3xl font-bold text-center mb-8">
          Mini Time Tracker
        </h1>

        <div className="grid gap-8 md:grid-cols-[350px_1fr]">
          <div>
            <TimeEntryForm onEntryCreated={handleEntryCreated} />
          </div>

          <div>
            <EntryHistory refreshTrigger={refreshTrigger} />
          </div>
        </div>
      </div>
    </div>
  );
}
