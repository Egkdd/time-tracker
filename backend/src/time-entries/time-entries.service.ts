import { Injectable, BadRequestException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateTimeEntryDto } from './dto/create-time-entry.dto';
import {
  TimeEntryResponseDto,
  TimeEntriesListResponseDto,
} from './dto/time-entry-response.dto';

@Injectable()
export class TimeEntriesService {
  constructor(private prisma: PrismaService) {}

  async findAll(): Promise<TimeEntriesListResponseDto> {
    const entries = await this.prisma.timeEntry.findMany({
      orderBy: [{ date: 'desc' }, { createdAt: 'desc' }],
    });

    const entriesDto: TimeEntryResponseDto[] = entries.map((entry) => ({
      id: entry.id,
      date: entry.date.toISOString(),
      project: entry.project,
      hours: entry.hours,
      description: entry.description,
      createdAt: entry.createdAt.toISOString(),
      updatedAt: entry.updatedAt.toISOString(),
    }));

    const byDate: Record<string, number> = {};
    let grandTotal = 0;

    for (const entry of entries) {
      const dateKey = entry.date.toISOString().split('T')[0];
      byDate[dateKey] = (byDate[dateKey] || 0) + entry.hours;
      grandTotal += entry.hours;
    }

    return {
      entries: entriesDto,
      totals: {
        byDate,
        grandTotal,
      },
    };
  }

  async create(dto: CreateTimeEntryDto): Promise<TimeEntryResponseDto> {
    const entryDate = new Date(dto.date);
    const startOfDay = new Date(entryDate);
    startOfDay.setUTCHours(0, 0, 0, 0);
    const endOfDay = new Date(entryDate);
    endOfDay.setUTCHours(23, 59, 59, 999);

    const existingEntries = await this.prisma.timeEntry.findMany({
      where: {
        date: {
          gte: startOfDay,
          lte: endOfDay,
        },
      },
    });

    const totalHoursForDay = existingEntries.reduce(
      (sum, entry) => sum + entry.hours,
      0,
    );

    if (totalHoursForDay + dto.hours > 24) {
      throw new BadRequestException(
        `Cannot add ${dto.hours} hours. Total hours for this day would exceed 24 hours. Current total: ${totalHoursForDay} hours.`,
      );
    }

    const entry = await this.prisma.timeEntry.create({
      data: {
        date: entryDate,
        project: dto.project,
        hours: dto.hours,
        description: dto.description,
      },
    });

    return {
      id: entry.id,
      date: entry.date.toISOString(),
      project: entry.project,
      hours: entry.hours,
      description: entry.description,
      createdAt: entry.createdAt.toISOString(),
      updatedAt: entry.updatedAt.toISOString(),
    };
  }
}
