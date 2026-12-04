import { BadRequestException, ConflictException, NotFoundException } from '@nestjs/common';

export function translateDatabaseError(error: unknown): never {
  const code = (error as { driverError?: { code?: string } })?.driverError?.code;
  if (code === '23505') throw new ConflictException('A record with the supplied unique value already exists.');
  if (code === '23514' || code === '22P02' || code === '22003') {
    throw new BadRequestException('The supplied values violate a database constraint.');
  }
  if (code === '23503') throw new BadRequestException('The record is referenced by another database record.');
  throw error;
}

export function ensureAffected(affected: number | null | undefined, entity: string): void {
  if (!affected) throw new NotFoundException(`${entity} not found.`);
}