import { Body, Controller, HttpCode, HttpStatus, Post } from '@nestjs/common';
import { ApiOperation, ApiResponse, ApiTags } from '@nestjs/swagger';
import { AuthService } from './auth.service.js';
import { LoginDto } from './dto/login.dto.js';
import { SignupDto } from './dto/signup.dto.js';

@Controller('auth')
@ApiTags('Authentication')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Post('signup')
  @ApiOperation({ summary: 'Create a member account' })
  @ApiResponse({ status: 201, description: 'Account created; returns a JWT and safe user profile.' })
  @ApiResponse({ status: 400, description: 'Invalid email, profile fields or password.' })
  @ApiResponse({ status: 409, description: 'An account with this email already exists.' })
  signup(@Body() dto: SignupDto) {
    return this.authService.signup(dto);
  }

  @Post('login')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Sign in using email and password' })
  @ApiResponse({ status: 200, description: 'Returns a JWT and safe user profile.' })
  @ApiResponse({ status: 400, description: 'Invalid request fields.' })
  @ApiResponse({ status: 401, description: 'Invalid email or password.' })
  login(@Body() dto: LoginDto) {
    return this.authService.login(dto);
  }
}