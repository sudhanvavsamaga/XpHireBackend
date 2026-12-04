import { ApiPropertyOptional } from '@nestjs/swagger';
import { IsEmail, IsIn, IsNotEmpty, IsOptional, IsString, MaxLength, MinLength } from 'class-validator';
import type { UserRole } from '../user.entity.js';

export class UpdateUserDto {
  @ApiPropertyOptional({ maxLength: 255, example: 'person@example.com' })
  @IsOptional()
  @IsEmail()
  @MaxLength(255)
  email?: string;

  @ApiPropertyOptional({ maxLength: 100 })
  @IsOptional()
  @IsString()
  @IsNotEmpty()
  @MaxLength(100)
  firstName?: string;

  @ApiPropertyOptional({ maxLength: 100 })
  @IsOptional()
  @IsString()
  @IsNotEmpty()
  @MaxLength(100)
  lastName?: string;

  @ApiPropertyOptional({ minLength: 10, maxLength: 72, writeOnly: true })
  @IsOptional()
  @IsString()
  @MinLength(10)
  @MaxLength(72)
  password?: string;

  @ApiPropertyOptional({ enum: ['admin', 'member', 'recruiter'] })
  @IsOptional()
  @IsIn(['admin', 'member', 'recruiter'])
  role?: UserRole;
}