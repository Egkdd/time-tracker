"use client";

import { useState } from "react";
import { format } from "date-fns";
import { CalendarIcon } from "lucide-react";
import { z } from "zod";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Calendar } from "@/components/ui/calendar";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

import { createTimeEntry } from "@/lib/api";
import { PROJECTS } from "@/types";
import { cn } from "@/lib/utils";

const formSchema = z.object({
  date: z.date({ error: "Date is required" }),
  project: z.string().min(1, "Project is required"),
  hours: z
    .number({ error: "Hours is required" })
    .min(0.01, "Hours must be at least 0.01")
    .max(24, "Hours cannot exceed 24"),
  description: z.string().min(1, "Description is required"),
});

interface TimeEntryFormProps {
  onEntryCreated: () => void;
}

export function TimeEntryForm({ onEntryCreated }: TimeEntryFormProps) {
  const [date, setDate] = useState<Date>();
  const [project, setProject] = useState<string>("");
  const [hours, setHours] = useState<string>("");
  const [description, setDescription] = useState<string>("");
  const [error, setError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    const hoursNum = parseFloat(hours);

    const validation = formSchema.safeParse({
      date,
      project,
      hours: isNaN(hoursNum) ? undefined : hoursNum,
      description,
    });

    if (!validation.success) {
      const issues = validation.error.issues;
      setError(issues[0]?.message || "Validation failed");
      return;
    }

    setIsSubmitting(true);

    try {
      await createTimeEntry({
        date: format(date!, "yyyy-MM-dd"),
        project,
        hours: hoursNum,
        description,
      });

      setDate(undefined);
      setProject("");
      setHours("");
      setDescription("");
      onEntryCreated();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to create entry");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Log Time</CardTitle>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <label className="text-sm font-medium">Date</label>
            <Popover>
              <PopoverTrigger asChild>
                <Button
                  variant="outline"
                  className={cn(
                    "w-full justify-start text-left font-normal",
                    !date && "text-muted-foreground"
                  )}
                >
                  <CalendarIcon className="mr-2 h-4 w-4" />
                  {date ? format(date, "PPP") : "Select date"}
                </Button>
              </PopoverTrigger>
              <PopoverContent className="w-auto p-0" align="start">
                <Calendar
                  mode="single"
                  selected={date}
                  onSelect={setDate}
                  initialFocus
                />
              </PopoverContent>
            </Popover>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium">Project</label>
            <Select value={project} onValueChange={setProject}>
              <SelectTrigger>
                <SelectValue placeholder="Select project" />
              </SelectTrigger>
              <SelectContent>
                {PROJECTS.map((p) => (
                  <SelectItem key={p} value={p}>
                    {p}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium">Hours</label>
            <Input
              type="number"
              step="any"
              min="0.01"
              max="24"
              placeholder="Enter hours"
              value={hours}
              onChange={(e) => setHours(e.target.value)}
            />
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium">Description</label>
            <Textarea
              placeholder="What did you work on?"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
            />
          </div>

          {error && (
            <div className="text-sm text-red-500 bg-red-50 p-3 rounded-md">
              {error}
            </div>
          )}

          <Button type="submit" className="w-full" disabled={isSubmitting}>
            {isSubmitting ? "Saving..." : "Log Time"}
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}
