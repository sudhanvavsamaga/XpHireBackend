import { CanActivate, ExecutionContext, Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { InjectRepository } from '@nestjs/typeorm';
import type { Request } from 'express';
import { Repository } from 'typeorm';
import type { AuthPrincipal } from './auth-principal.js';
import { User } from '../users/user.entity.js';

type AuthenticatedRequest = Request & { user: AuthPrincipal };

@Injectable()
export class JwtAuthGuard implements CanActivate {
  constructor(
    private readonly jwtService: JwtService,
    @InjectRepository(User) private readonly users: Repository<User>,
  ) {}

  async canActivate(context: ExecutionContext): Promise<boolean> {
    const request = context.switchToHttp().getRequest<AuthenticatedRequest>();
    const [scheme, token] = request.headers.authorization?.split(' ') ?? [];
    if (scheme !== 'Bearer' || !token) throw new UnauthorizedException();
    try {
      request.user = await this.jwtService.verifyAsync<AuthPrincipal>(token);
    } catch {
      throw new UnauthorizedException('Invalid or expired access token.');
    }
    const user = await this.users.findOne({
      select: { userId: true, email: true, role: true },
      where: { userId: request.user.sub },
    });
    if (!user) throw new UnauthorizedException('Account no longer exists.');
    request.user.email = user.email;
    request.user.role = user.role;
    return true;
  }
}