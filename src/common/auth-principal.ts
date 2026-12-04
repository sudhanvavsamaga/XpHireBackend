import type { UserRole } from '../users/user.entity.js';

export interface AuthPrincipal {
  sub: string;
  email: string;
  role: UserRole;
}