import {
  Body,
  Controller,
  Get,
  Post,
  Req,
  UseGuards,
  UseInterceptors,
  ClassSerializerInterceptor,
} from '@nestjs/common';
import { AuthService } from './auth.service';
import { AuthDto } from './dtos/auth.dto';
import { CurrentUser } from './decorators/current-user.decorator';
import { AuthGuard } from '../guards/auth.guard';
import { User } from './user.entity';

@Controller('auth')
@UseInterceptors(ClassSerializerInterceptor)
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Post('/signup')
  async signup(@Body() body: AuthDto, @Req() request: any) {
    const user = await this.authService.signup(body);
    request.session.userId = user.id;
    return user;
  }

  @Post('/signin')
  async signin(@Body() body: AuthDto, @Req() request: any) {
    const user = await this.authService.signin(body);
    request.session.userId = user.id;
    return user;
  }

  @Post('/signout')
  signout(@Req() request: any) {
    request.session = null;
    return { message: 'Signed out successfully' };
  }

  @Get('/whoami')
  @UseGuards(AuthGuard)
  whoami(@CurrentUser() user: User) {
    return user;
  }
}
