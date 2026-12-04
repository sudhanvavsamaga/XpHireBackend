import {
  Column,
  CreateDateColumn,
  Entity,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from 'typeorm';

@Entity({ name: 'jobs' })
export class Job {
  @PrimaryGeneratedColumn('identity', { type: 'bigint', name: 'job_id', generatedIdentity: 'ALWAYS' })
  jobId!: string;

  @Column({ name: 'job_name', type: 'varchar', length: 255 })
  jobName!: string;

  @Column({ name: 'job_logo', type: 'text', nullable: true })
  jobLogo!: string | null;

  @Column({ name: 'job_role', type: 'varchar', length: 255 })
  jobRole!: string;

  @Column({ name: 'min_experience_years', type: 'integer', nullable: true })
  minExperienceYears!: number | null;

  @Column({ name: 'max_experience_years', type: 'integer', nullable: true })
  maxExperienceYears!: number | null;

  @Column({ name: 'job_description', type: 'text' })
  jobDescription!: string;

  @Column({ name: 'job_criteria', type: 'text' })
  jobCriteria!: string;

  @Column({ name: 'job_offerings', type: 'text', nullable: true })
  jobOfferings!: string | null;

  @Column({ name: 'company_job_id', type: 'varchar', length: 255, nullable: true })
  companyJobId!: string | null;

  @Column({ name: 'company_job_page', type: 'text', nullable: true })
  companyJobPage!: string | null;

  @Column({ name: 'about_company', type: 'text', nullable: true })
  aboutCompany!: string | null;

  @Column({ name: 'job_start_date', type: 'timestamptz', nullable: true })
  jobStartDate!: Date | null;

  @Column({ name: 'job_end_date', type: 'timestamptz', nullable: true })
  jobEndDate!: Date | null;

  @Column({ name: 'salary_min', type: 'numeric', precision: 14, scale: 2, nullable: true })
  salaryMin!: string | null;

  @Column({ name: 'salary_max', type: 'numeric', precision: 14, scale: 2, nullable: true })
  salaryMax!: string | null;

  @CreateDateColumn({ name: 'created_at', type: 'timestamptz' })
  createdAt!: Date;

  @UpdateDateColumn({ name: 'updated_at', type: 'timestamptz' })
  updatedAt!: Date;
}