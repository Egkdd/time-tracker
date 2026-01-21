import { Controller, Get, Post, Body } from '@nestjs/common';
import { TimeEntriesService } from './time-entries.service';
import { CreateTimeEntryDto } from './dto/create-time-entry.dto';
import {
  TimeEntryResponseDto,
  TimeEntriesListResponseDto,
} from './dto/time-entry-response.dto';

@Controller('api/time-entries')
export class TimeEntriesController {
  constructor(private readonly timeEntriesService: TimeEntriesService) {}

  @Get()
  findAll(): Promise<TimeEntriesListResponseDto> {
    return this.timeEntriesService.findAll();
  }

  @Post()
  create(@Body() dto: CreateTimeEntryDto): Promise<TimeEntryResponseDto> {
    return this.timeEntriesService.create(dto);
  }
}
