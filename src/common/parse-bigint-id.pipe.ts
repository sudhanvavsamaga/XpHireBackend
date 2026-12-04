import { BadRequestException, Injectable, PipeTransform } from '@nestjs/common';

@Injectable()
export class ParseBigintIdPipe implements PipeTransform<string, string> {
  transform(value: string): string {
    if (!/^\d{1,19}$/.test(value) || (value.length === 19 && value > '9223372036854775807')) {
      throw new BadRequestException('ID must be a positive PostgreSQL BIGINT.');
    }
    return value;
  }
}