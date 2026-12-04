import { Body, Controller, Delete, ForbiddenException, Param, Patch, Req, UseGuards } from '@nestjs/common';
import { ApiBearerAuth, ApiOperation, ApiParam, ApiResponse, ApiTags } from '@nestjs/swagger';
import type { Request } from 'express';
import type { AuthPrincipal } from '../common/auth-principal.js';
import { JwtAuthGuard } from '../common/jwt-auth.guard.js';
import { ParseBigintIdPipe } from '../common/parse-bigint-id.pipe.js';
import { UpdateUserDto } from './dto/update-user.dto.js';
import { UsersService } from './users.service.js';

type AuthenticatedRequest = Request & { user: AuthPrincipal };

@Controller('users')
@UseGuards(JwtAuthGuard)
@ApiTags('Users')
@ApiBearerAuth('access-token')
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  @Patch(':id')
  @ApiOperation({ summary: 'Update a user (self or admin)' })
  @ApiParam({ name: 'id', description: 'PostgreSQL BIGINT user ID', example: '42' })
  @ApiResponse({ status: 200, description: 'Updated safe user profile; password is never returned.' })
  @ApiResponse({ status: 400, description: 'Invalid fields.' })
  @ApiResponse({ status: 401, description: 'Missing or invalid bearer token.' })
  @ApiResponse({ status: 403, description: 'Members may update only their own profile; only admins can change roles.' })
  @ApiResponse({ status: 404, description: 'User not found.' })
  @ApiResponse({ status: 409, description: 'Email is already registered.' })
  update(
    @Param('id', ParseBigintIdPipe) id: string,
    @Body() dto: UpdateUserDto,
    @Req() request: AuthenticatedRequest,
  ) {
    this.assertOwnerOrAdmin(id, request.user);
    if (dto.role && request.user.role !== 'admin') {
      throw new ForbiddenException('Only admins may change user roles.');
    }
    return this.usersService.update(id, dto);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Delete a user (self or admin)' })
  @ApiParam({ name: 'id', description: 'PostgreSQL BIGINT user ID', example: '42' })
  @ApiResponse({ status: 200, description: 'User deleted.' })
  @ApiResponse({ status: 401, description: 'Missing or invalid bearer token.' })
  @ApiResponse({ status: 403, description: 'Members may delete only their own account.' })
  @ApiResponse({ status: 404, description: 'User not found.' })
  delete(@Param('id', ParseBigintIdPipe) id: string, @Req() request: AuthenticatedRequest) {
    this.assertOwnerOrAdmin(id, request.user);
    return this.usersService.delete(id);
  }

  private assertOwnerOrAdmin(id: string, user: AuthPrincipal): void {
    if (id !== user.sub && user.role !== 'admin') throw new ForbiddenException();
  }
}