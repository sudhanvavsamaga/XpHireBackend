import { Injectable, Logger, OnModuleInit } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { InjectRepository } from '@nestjs/typeorm';
import { hash } from 'bcryptjs';
import { Repository } from 'typeorm';
import { User } from './user.entity.js';

@Injectable()
export class AdminSeeder implements OnModuleInit {
  private readonly logger = new Logger(AdminSeeder.name);

  constructor(
    @InjectRepository(User) private readonly users: Repository<User>,
    private readonly config: ConfigService,
  ) {}

  async onModuleInit(): Promise<void> {
    const email = 'sudhanvasamaga@gmail.com';
    const existing = await this.users
      .createQueryBuilder('user')
      .where('LOWER(user.email) = :email', { email })
      .getOne();
    if (existing) {
      if (existing.role !== 'admin') {
        this.logger.warn(`The configured admin email already belongs to a non-admin account; no role change was made.`);
      }
      return;
    }

    const password = this.config.get<string>('ADMIN_PASSWORD');
    if (!password) {
      this.logger.warn('ADMIN_PASSWORD is unset; the initial admin account was not created.');
      return;
    }
    if (Buffer.byteLength(password, 'utf8') < 10 || Buffer.byteLength(password, 'utf8') > 72) {
      throw new Error('ADMIN_PASSWORD must be between 10 and 72 UTF-8 bytes.');
    }

    await this.users.save(
      this.users.create({
        email,
        firstName: 'Sudhanva',
        lastName: 'Samaga',
        password: await hash(password, 12),
        role: 'admin',
      }),
    );
    this.logger.log(`Initial admin account created for ${email}.`);
  }
}