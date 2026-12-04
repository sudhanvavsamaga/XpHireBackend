import { BadRequestException } from '@nestjs/common';
import type { Repository } from 'typeorm';
import { Job } from './job.entity.js';
import { JobsService } from './jobs.service.js';

describe('JobsService', () => {
  const repository = {
    find: vi.fn(),
    create: vi.fn(),
    save: vi.fn(),
  };
  const service = new JobsService(repository as unknown as Repository<Job>);

  beforeEach(() => vi.clearAllMocks());

  it('returns only the job card fields for the list endpoint', async () => {
    repository.find.mockResolvedValue([]);

    await service.list();

    expect(repository.find).toHaveBeenCalledWith({
      select: {
        jobId: true,
        jobLogo: true,
        jobName: true,
        minExperienceYears: true,
        maxExperienceYears: true,
      },
      order: { createdAt: 'DESC' },
    });
  });

  it('converts database check-constraint violations to HTTP 400', async () => {
    repository.create.mockReturnValue({});
    repository.save.mockRejectedValue({ driverError: { code: '23514' } });

    await expect(
      service.create({
        jobName: 'Engineer',
        jobRole: 'Developer',
        jobDescription: 'Build software',
        jobCriteria: 'Experience required',
      }),
    ).rejects.toBeInstanceOf(BadRequestException);
  });
});