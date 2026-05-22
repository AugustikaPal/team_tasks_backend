import { ConflictException, Injectable } from '@nestjs/common';
import * as bcrypt from 'bcrypt';
import { PrismaService } from '../prisma/prisma.service';
import { RegisterDto } from './dto/register.dto';
import { LoginDto } from './dto/login.dto';
import { JwtService } from '@nestjs/jwt';

@Injectable()
export class AuthService {
  constructor(private readonly prisma: PrismaService,  private readonly jwtService: JwtService) {}

  async register(dto: RegisterDto) {
    console.log(dto,"---dto---");
    const existingUser = await this.prisma.user.findUnique({
      where: { email: dto.email },
    });

    if (existingUser) {
      throw new ConflictException('Email already exists');
    }

    const hashedPassword = await bcrypt.hash(dto.password, 10);

    const user = await this.prisma.user.create({
      data: {
        name: dto.name,
        email: dto.email,
        password: hashedPassword,
      },
    });
    console.log('Created user:', user);

    const { password, ...safeUser } = user;

    return safeUser;
  }

async validateUser(email: string, password: string) {
  const normalizedEmail = email.trim().toLowerCase();

  const user = await this.prisma.user.findUnique({
    where: { email: normalizedEmail },
  });

  if (!user) return null;

  const isMatch = await bcrypt.compare(password, user.password);
  if (!isMatch) return null;

  const { password: _password, ...safeUser } = user;
  return safeUser;
}

async login(user: { id: string; email: string; role: string }) {
  const payload = {
    sub: user.id,
    email: user.email,
    role: user.role,
  };

  return {
    access_token: await this.jwtService.signAsync(payload),
    user,
  };
}
}
