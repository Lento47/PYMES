import { IsOptional, IsDateString, IsNumberString } from 'class-validator';

export class FilterSummariesDto {
  @IsOptional()
  @IsDateString()
  from?: string;

  @IsOptional()
  @IsDateString()
  to?: string;

  @IsOptional()
  @IsNumberString()
  page?: number = 1;

  @IsOptional()
  @IsNumberString()
  limit?: number = 10;
}
