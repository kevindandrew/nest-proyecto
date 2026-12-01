import { Injectable, UnauthorizedException } from '@nestjs/common';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { PrismaService } from '../prisma/prisma.service.js';
import { RegisterDto } from './dto/register.dto.js';
import { LoginDto } from './dto/login.dto.js';
import { UserService } from '../user/user.service.js';
import { Role } from '../generated/prisma/enums.js';
import { UpdatePostDto } from '../post/dto/update-post.dto.js';
import { UpdateUserDto } from '../user/dto/update-user.dto.js';
import { updateProfileDto } from './dto/updateProfile.dto.js';
@Injectable()
export class AuthService {
  constructor(private readonly userService: UserService) {}

  async register(data: RegisterDto) {
    return this.userService.create({
      email: data.email,
      name: data.name,
      password: data.password,
    });
  }

  async login(data: LoginDto) {
    const user = await this.userService.findByEmail(data.email);

    if (!user || !(await bcrypt.compare(data.password, user.password))) {
      throw new UnauthorizedException('Credenciales inválidas');
    }
    const token = jwt.sign(
      { id: user.id, email: user.email, role: user.role, name: user.name },
      process.env.JWT_SECRET as string,
      { expiresIn: '8h' },
    );
    return { token };
  }

  async profile(data: { id: string; name: string; role: Role; email: string }) {
    return {
      id: data.id,
      name: data.name,
      email: data.email,
      role: data.role,
    };
  }
  async update(updateProfileDto: updateProfileDto, id: number) {
    return this.userService.update(id, updateProfileDto);
  }
}
