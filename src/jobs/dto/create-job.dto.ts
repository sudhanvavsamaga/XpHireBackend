import { Type } from 'class-transformer';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsDate, IsInt, IsNotEmpty, IsNumber, IsOptional, IsString, MaxLength, Min } from 'class-validator';

export class CreateJobDto {
  @ApiProperty({ maxLength: 255, example: 'Backend Engineer' })
  @IsString()
  @IsNotEmpty()
  @MaxLength(255)
  jobName!: string;

  @ApiPropertyOptional({ nullable: true, example: 'https://example.com/logo.png' })
  @IsOptional()
  @ApiProperty({ maxLength: 255, example: 'Software Engineer' })
  @IsString()
  jobLogo?: string | null;

  @IsString()
  @IsNotEmpty()
  @MaxLength(255)
  jobRole!: string;

  @ApiPropertyOptional({ nullable: true, minimum: 0, example: 2 })
  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @Min(0)
  minExperienceYears?: number | null;

  @ApiPropertyOptional({ nullable: true, minimum: 0, example: 5 })
  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @Min(0)
  maxExperienceYears?: number | null;

  @ApiProperty({ example: 'Build and maintain backend services.' })
  @IsString()
  @IsNotEmpty()
  jobDescription!: string;

  @ApiProperty({ example: 'Strong TypeScript and PostgreSQL experience.' })
  @IsString()
  @IsNotEmpty()
  jobCriteria!: string;

  @ApiPropertyOptional({ nullable: true, example: 'Health insurance, paid leave' })
  @IsOptional()
  @IsString()
  jobOfferings?: string | null;

  @ApiPropertyOptional({ nullable: true, maxLength: 255 })
  @IsOptional()
  @IsString()
  @MaxLength(255)
  companyJobId?: string | null;

  @ApiPropertyOptional({ nullable: true, example: 'https://company.example/jobs/123' })
  @IsOptional()
  @IsString()
  companyJobPage?: string | null;

  @ApiPropertyOptional({ nullable: true })
  @IsOptional()
  @IsString()
  aboutCompany?: string | null;

  @ApiPropertyOptional({ nullable: true, type: String, format: 'date-time' })
  @IsOptional()
  @Type(() => Date)
  @IsDate()
  jobStartDate?: Date | null;

  @ApiPropertyOptional({ nullable: true, type: String, format: 'date-time' })
  @IsOptional()
  @Type(() => Date)
  @IsDate()
  jobEndDate?: Date | null;

  @ApiPropertyOptional({ nullable: true, minimum: 0, example: 1200000 })
  @IsOptional()
  @Type(() => Number)
  @IsNumber({ maxDecimalPlaces: 2 })
  @Min(0)
  salaryMin?: number | null;

  @ApiPropertyOptional({ nullable: true, minimum: 0, example: 1800000 })
  @IsOptional()
  @Type(() => Number)
  @IsNumber({ maxDecimalPlaces: 2 })
  @Min(0)
  salaryMax?: number | null;
}