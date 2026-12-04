import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { ensureAffected, translateDatabaseError } from '../common/database-errors.js';
import { CreateJobDto } from './dto/create-job.dto.js';
import { UpdateJobDto } from './dto/update-job.dto.js';
import { Job } from './job.entity.js';

@Injectable()
export class JobsService {
  constructor(@InjectRepository(Job) private readonly jobs: Repository<Job>) {}

  list() {
    return this.jobs.find({
      select: {
        jobId: true,
        jobLogo: true,
        jobName: true,
        minExperienceYears: true,
        maxExperienceYears: true,
      },
      order: { createdAt: 'DESC' },
    });
  }

  async findOne(id: string): Promise<Job> {
    const job = await this.jobs.findOneBy({ jobId: id });
    if (!job) throw new NotFoundException('Job not found.');
    return job;
  }

  async create(dto: CreateJobDto): Promise<Job> {
    const { salaryMin, salaryMax, ...fields } = dto;
    try {
      return await this.jobs.save(
        this.jobs.create({
          ...fields,
          salaryMin: salaryMin == null ? salaryMin : String(salaryMin),
          salaryMax: salaryMax == null ? salaryMax : String(salaryMax),
        }),
      );
    } catch (error) {
      return translateDatabaseError(error);
    }
  }

  async update(id: string, dto: UpdateJobDto): Promise<Job> {
    if (Object.keys(dto).length === 0) throw new BadRequestException('At least one field is required.');
    const job = await this.findOne(id);
    const { salaryMin, salaryMax, ...fields } = dto;
    try {
      Object.assign(job, fields);
      if (salaryMin !== undefined) job.salaryMin = salaryMin === null ? null : String(salaryMin);
      if (salaryMax !== undefined) job.salaryMax = salaryMax === null ? null : String(salaryMax);
      return await this.jobs.save(job);
    } catch (error) {
      return translateDatabaseError(error);
    }
  }

  async delete(id: string): Promise<void> {
    try {
      const result = await this.jobs.delete({ jobId: id });
      ensureAffected(result.affected, 'Job');
    } catch (error) {
      return translateDatabaseError(error);
    }
  }
}