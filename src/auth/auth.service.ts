import { Injectable, UnauthorizedException } from '@nestjs/common';
import { UserRole } from '../common/enums';

export interface RegisterUserDto {
  email: string;
  password: string;
  role?: UserRole;
}

export interface LoginUserDto {
  email: string;
  password: string;
}

@Injectable()
export class AuthService {
  private readonly users = new Map<string, { email: string; password: string; role: UserRole }>();

  register(dto: RegisterUserDto) {
    const existing = this.users.get(dto.email);
    if (existing) {
      throw new UnauthorizedException('User already exists');
    }

    const user = {
      email: dto.email,
      password: dto.password,
      role: dto.role ?? UserRole.Customer,
    };

    this.users.set(dto.email, user);
    return {
      message: 'User registered successfully',
      user: { email: user.email, role: user.role },
    };
  }

  login(dto: LoginUserDto) {
    const user = this.users.get(dto.email);
    if (!user || user.password !== dto.password) {
      throw new UnauthorizedException('Invalid credentials');
    }

    return {
      accessToken: `mock-token-for-${user.email}`,
      user: { email: user.email, role: user.role },
    };
  }
}
