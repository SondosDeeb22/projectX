// =========================================================================
//? Importing
// =========================================================================
import { Controller, Post, Body, Get, UseGuards, Req, Res, HttpCode } from '@nestjs/common';
import * as express from 'express';

import {
  ApiCreatedResponse,
  ApiOkResponse,
  ApiBadRequestResponse,
  ApiTags,
  ApiConflictResponse,
  ApiNotFoundResponse,
  ApiUnauthorizedResponse,
  ApiOperation
} from "@nestjs/swagger";

// dto
import { LoginCredDto } from './dto/login-cred.dto';
import { RegisterDto } from './dto/register.dto';

//service
import { AuthService } from './auth.service';

//helper
import { AuthHelper } from './helpers/authHelper';

//interceptor
import { UseInterceptors } from '@nestjs/common';
import { UsersInterceptor } from './interceptors/auth.interceptor';

// guard ----
import { AuthGuard } from './guards/auth.guard';
import { SetMetadata } from '@nestjs/common'
import { Roles } from './enums/roles';
// =========================================================================
@ApiTags('auth')
@Controller('auth')
export class AuthController {
  constructor(
    private readonly authService: AuthService,
    private readonly authHelper: AuthHelper
  ) { }


  @UseGuards(AuthGuard)
  @Get()
  @SetMetadata('roles', [Roles.admin,])

  getHello(): string {
    return this.authService.getHello();
  }

  // ==========================================================================
  //? Login
  // ==========================================================================
  @Post('login')
  @ApiOperation({
    summary: 'User login',
    description: 'Login with email and password'
  })

  @UseInterceptors(UsersInterceptor)

  @HttpCode(200)
  @ApiOkResponse({
    description: 'Login successful',
  })
  // error
  @ApiNotFoundResponse({ description: 'Email not Registered' })
  @ApiUnauthorizedResponse({ description: 'Invalid Credentials' })

  async login(
    @Body() loginCred: LoginCredDto,
    @Req() req: express.Request,
    @Res({ passthrough: true }) res: express.Response) {

    const { token, user } = await this.authService.login(loginCred);

    this.authHelper.createCookie(res, token);
    console.log("this is user", user);
    return {
      message: 'Login success',
      user

    }
  }



  // ==========================================================================
  //? Logout
  // ==========================================================================
  @Post('logout')

  @ApiCreatedResponse({
    description: 'Logout successful',
  })

  async logout(
    @Res({ passthrough: true }) res: express.Response) {

    return this.authHelper.removeCookie(res);
  }


  // ==========================================================================
  //? Register
  // ==========================================================================
  @Post('register')

  @UseInterceptors(UsersInterceptor)

  @ApiCreatedResponse({
    description: 'Register successful',
  })
  // error
  @ApiBadRequestResponse({
    description: 'Validation failed',
  })

  @ApiConflictResponse({
    description: 'Email already exists',
  })
  register(@Body() userData: RegisterDto) {
    return this.authService.register(userData);
  }

}
