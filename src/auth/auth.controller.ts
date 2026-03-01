import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { AuthService } from './auth.service';
import { CreateAuthDto } from './dto/create-auth.dto';
import { UpdateAuthDto } from './dto/update-auth.dto';
import { UserService } from 'src/user/user.service';
import bcrypt from 'bcrypt';

@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService, private readonly UserService : UserService) {}

  @Post('/register')
  async create(@Body() createAuthDto: CreateAuthDto) {

    const saltRounds = 10;
    const hash = await bcrypt.hash(createAuthDto.password, saltRounds);

    return this.UserService.registerUser({...createAuthDto, password : hash});
  }
}
