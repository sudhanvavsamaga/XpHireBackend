import { Column, Entity, PrimaryGeneratedColumn } from 'typeorm';

export type UserRole = 'admin' | 'member' | 'recruiter';

@Entity({ name: 'users' })
export class User {
  @PrimaryGeneratedColumn('identity', { type: 'bigint', name: 'user_id', generatedIdentity: 'ALWAYS' })
  userId!: string;

  @Column({ name: 'email', type: 'varchar', length: 255, unique: true })
  email!: string;

  @Column({ name: 'first_name', type: 'varchar', length: 100 })
  firstName!: string;

  @Column({ name: 'last_name', type: 'varchar', length: 100 })
  lastName!: string;

  @Column({ name: 'password', type: 'text', select: false })
  password!: string;

  @Column({ name: 'role', type: 'enum', enumName: 'user_role', enum: ['admin', 'member', 'recruiter'], default: 'member' })
  role!: UserRole;
}