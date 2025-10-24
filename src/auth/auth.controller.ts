import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  UnauthorizedException,
  UseGuards,
  Req,
} from '@nestjs/common';
import { AuthService } from './auth.service';
import { LoginIn } from './dto/login.dto';
import { CreateUserInput } from 'src/user/dto/create-user-input.dto';
import { RegisterDto } from './dto/register.dto';
import { User } from 'src/user/database/user.entity';
import { AuthGuard } from '@nestjs/passport';

@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Post('register')
  async register(@Body() registerDto: RegisterDto) {
    const createUserInput: CreateUserInput = {
      email: registerDto.email,
      password: registerDto.password,
      name: 'User',
      addresses: [],
      subject_ids: [],
    };
    return this.authService.register(createUserInput);
  }

  @Post('login')
  async login(@Body() loginDto: LoginIn) {
    const user = await this.authService.validateUser(
      loginDto.email,
      loginDto.password,
    );
    if (!user) {
      throw new UnauthorizedException('Invalid Credentials');
    }
    return this.authService.getTokens(user as User);
  }
  @Post('refresh')
  async refreshToken(@Body('refresh_token') refresh_token:string){
   return this.authService.refreshToken(refresh_token)
  }
}
