import {
  IsDateString,
  IsString,
  IsNotEmpty,
  IsNumber,
  Min,
  Max,
} from 'class-validator';

export class CreateTimeEntryDto {
  @IsDateString()
  date: string;

  @IsString()
  @IsNotEmpty()
  project: string;

  @IsNumber()
  @Min(0.01)
  @Max(24)
  hours: number;

  @IsString()
  @IsNotEmpty()
  description: string;
}
