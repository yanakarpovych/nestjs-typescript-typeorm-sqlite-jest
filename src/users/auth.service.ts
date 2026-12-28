import {
  BadRequestException,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import { randomBytes, scrypt as _scrypt, timingSafeEqual } from 'crypto';
import { promisify } from 'util';
import { UsersService } from './users.service';
import { CreateUserDto } from './dtos/create-user.dto';
import { AuthDto } from './dtos/auth.dto';

const scrypt = promisify(_scrypt);

@Injectable()
export class AuthService {
  constructor(private readonly usersService: UsersService) {}

  async signup({ email, password }: CreateUserDto) {
    const existingUser = await this.usersService.find(email);

    if (existingUser) {
      throw new BadRequestException('Email already in use');
    }

    const salt = randomBytes(8).toString('hex');
    const hash = (await scrypt(password, salt, 32)) as Buffer;

    return this.usersService.create({
      email,
      password: `${salt}.${hash.toString('hex')}`,
    });
  }

  async signin({ email, password }: AuthDto) {
    const user = await this.usersService.find(email);

    if (!user) {
      throw new UnauthorizedException('Invalid credentials');
    }

    const [salt, storedHash] = user.password.split('.');
    const hash = (await scrypt(password, salt, 32)) as Buffer;

    const storedHashBuffer = Buffer.from(storedHash, 'hex');

    if (
      storedHashBuffer.length !== hash.length ||
      !timingSafeEqual(storedHashBuffer, hash)
    ) {
      throw new UnauthorizedException('Invalid credentials');
    }

    return user;
  }
}
