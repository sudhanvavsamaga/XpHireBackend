import { Body, Controller, Delete, Get, HttpCode, HttpStatus, Param, Patch, Post, UseGuards } from '@nestjs/common';
import { ApiBearerAuth, ApiOperation, ApiParam, ApiResponse, ApiTags } from '@nestjs/swagger';
import { JwtAuthGuard } from '../common/jwt-auth.guard.js';
import { ParseBigintIdPipe } from '../common/parse-bigint-id.pipe.js';
import { Roles } from '../common/roles.decorator.js';
import { RolesGuard } from '../common/roles.guard.js';
import { CreateJobDto } from './dto/create-job.dto.js';
import { UpdateJobDto } from './dto/update-job.dto.js';
import { JobsService } from './jobs.service.js';

@Controller('jobs')
@ApiTags('Jobs')
export class JobsController {
  constructor(private readonly jobsService: JobsService) {}

  @Get()
  @ApiOperation({ summary: 'List job card fields' })
  @ApiResponse({
    status: 200,
    description: 'Job ID, logo, name and nullable minimum/maximum experience years.',
    schema: {
      type: 'array',
      items: {
        type: 'object',
        properties: {
          jobId: { type: 'string', example: '42' },
          jobLogo: { type: 'string', nullable: true },
          jobName: { type: 'string', example: 'Backend Engineer' },
          minExperienceYears: { type: 'integer', nullable: true, example: 2 },
          maxExperienceYears: { type: 'integer', nullable: true, example: 5 },
        },
      },
    },
  })
  list() {
    return this.jobsService.list();
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get all fields for one job' })
  @ApiParam({ name: 'id', description: 'PostgreSQL BIGINT job ID', example: '42' })
  @ApiResponse({ status: 200, description: 'Complete job record, including dates, salary and timestamps.' })
  @ApiResponse({ status: 400, description: 'Invalid job ID.' })
  @ApiResponse({ status: 404, description: 'Job not found.' })
  findOne(@Param('id', ParseBigintIdPipe) id: string) {
    return this.jobsService.findOne(id);
  }

  @Post()
  @ApiBearerAuth('access-token')
  @ApiOperation({ summary: 'Create a job (admin or recruiter)' })
  @ApiResponse({ status: 201, description: 'Job created.' })
  @ApiResponse({ status: 400, description: 'Invalid fields or database constraint violation.' })
  @ApiResponse({ status: 401, description: 'Missing or invalid bearer token.' })
  @ApiResponse({ status: 403, description: 'Only admins and recruiters can create jobs.' })
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('admin', 'recruiter')
  create(@Body() dto: CreateJobDto) {
    return this.jobsService.create(dto);
  }

  @Patch(':id')
  @ApiBearerAuth('access-token')
  @ApiOperation({ summary: 'Update a job (admin or recruiter)' })
  @ApiParam({ name: 'id', description: 'PostgreSQL BIGINT job ID', example: '42' })
  @ApiResponse({ status: 200, description: 'Updated job record.' })
  @ApiResponse({ status: 400, description: 'Invalid fields or database constraint violation.' })
  @ApiResponse({ status: 401, description: 'Missing or invalid bearer token.' })
  @ApiResponse({ status: 403, description: 'Only admins and recruiters can update jobs.' })
  @ApiResponse({ status: 404, description: 'Job not found.' })
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('admin', 'recruiter')
  update(@Param('id', ParseBigintIdPipe) id: string, @Body() dto: UpdateJobDto) {
    return this.jobsService.update(id, dto);
  }

  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  @ApiBearerAuth('access-token')
  @ApiOperation({ summary: 'Delete a job (admin or recruiter)' })
  @ApiParam({ name: 'id', description: 'PostgreSQL BIGINT job ID', example: '42' })
  @ApiResponse({ status: 204, description: 'Job deleted.' })
  @ApiResponse({ status: 401, description: 'Missing or invalid bearer token.' })
  @ApiResponse({ status: 403, description: 'Only admins and recruiters can delete jobs.' })
  @ApiResponse({ status: 404, description: 'Job not found.' })
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('admin', 'recruiter')
  delete(@Param('id', ParseBigintIdPipe) id: string) {
    return this.jobsService.delete(id);
  }
}