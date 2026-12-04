import { BadRequestException, ConflictException, Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { hash } from 'bcryptjs';
import { Repository } from 'typeorm';
import { ensureAffected, translateDatabaseError } from '../common/database-errors.js';
import { UpdateUserDto } from './dto/update-user.dto.js';
import { User } from './user.entity.js';

@Injectable()
export class UsersService {
  constructor(@InjectRepository(User) private readonly users: Repository<User>) {}

  async update(id: string, dto: UpdateUserDto) {
    if (Object.keys(dto).length === 0) throw new BadRequestException('At least one field is required.');
    const user = await this.users.findOneBy({ userId: id });
    if (!user) throw new NotFoundException('User not found.');
    if (dto.password && Buffer.byteLength(dto.password, 'utf8') > 72) {
      throw new BadRequestException('Password must be no more than 72 UTF-8 bytes.');
    }
    if (dto.email) {
      const email = dto.email.trim().toLowerCase();
      const duplicate = await this.users
        .createQueryBuilder('user')
        .where('LOWER(user.email) = :email', { email })
        .andWhere('user.userId <> :id', { id })
        .getOne();
      if (duplicate) throw new ConflictException('An account with this email already exists.');
    }
    const { password, ...fields } = dto;
    Object.assign(user, fields);
    if (dto.email) user.email = dto.email.trim().toLowerCase();
    if (dto.firstName) user.firstName = dto.firstName.trim();
    if (dto.lastName) user.lastName = dto.lastName.trim();
    if (password) user.password = await hash(password, 12);
    try {
      return this.safeUser(await this.users.save(user));
    } catch (error) {
      return translateDatabaseError(error);
    }
  }

  async delete(id: string): Promise<void> {
    try {
      const result = await this.users.delete({ userId: id });
      ensureAffected(result.affected, 'User');
    } catch (error) {
      return translateDatabaseError(error);
    }
  }

  private safeUser(user: User) {
    return {
      userId: user.userId,
      email: user.email,
      firstName: user.firstName,
      lastName: user.lastName,
      role: user.role,
    };
  }
}