import { Body, Controller, Post, Request, UseGuards } from '@nestjs/common';
import { AuthService } from './auth.service';
import { RegisterDto } from './dto/register.dto';
import { LoginDto } from './dto/login.dto';
import { LocalAuthGuard } from './guards/local-auth.guard';

@Controller('auth')
export class AuthController {
  constructor(private authService: AuthService) {}

  @Post('register')
  register(@Body() dto: RegisterDto) {
    console.log(dto,"---dto---");
    return this.authService.register(dto);
  }
  @UseGuards(LocalAuthGuard)
  @Post ('login')
 async login(@Request() req) {

    return this.authService.login(req.user);
  }
}
