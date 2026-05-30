// =========================================================================
//? Importing
// =========================================================================
import { Controller, Get, Post, Body, Patch, Param, Delete, Req, Res, UnauthorizedException } from '@nestjs/common';

import { Request, Response } from 'express';
import * as express from 'express';

import { ApiProperty, ApiTags, } from "@nestjs/swagger";

// dto
import { CreateAuthDto } from './dto/create-auth.dto';
import { UpdateAuthDto } from './dto/update-auth.dto';

import { LoginCredDto } from './dto/login-cred.dto';

// entity
import { User } from '../users/entities/user.entity';


//service
import { AuthService } from './auth.service';

//helper
import { AuthHelper } from './helpers/authHelper';


import { ApiNotFoundResponse, ApiUnauthorizedResponse } from '@nestjs/swagger';

// =========================================================================
@ApiTags('auth')
@Controller('auth')
export class AuthController {
  constructor(
    private readonly authService: AuthService,
    private readonly authHelper: AuthHelper
  ) { }


  // ==========================================================================
  // Login
  // ==========================================================================
  @Post('login')
  // error
  @ApiNotFoundResponse({ description: 'Email not Registered' })
  @ApiUnauthorizedResponse({ description: 'Invalid Credentials' })

  async login(
    @Body() loginCred: LoginCredDto,
    @Req() req: express.Request,
    @Res({ passthrough: true }) res: express.Response) {

    const loginToken = await this.authService.login(loginCred);

    return this.authHelper.createCookie(res, loginToken);
  }



  // ==========================================================================
  // Register
  // ==========================================================================
  @Post('register')
  register(@Body() userCred: User) {
    return this.authService.register(userCred);
  }

  // @Get()
  // findAll() {
  //   return this.authService.findAll();
  // }

  // @Get(':id')
  // findOne(@Param('id') id: string) {
  //   return this.authService.findOne(+id);
  // }

  // @Patch(':id')
  // update(@Param('id') id: string, @Body() updateAuthDto: UpdateAuthDto) {
  //   return this.authService.update(+id, updateAuthDto);
  // }

  // @Delete(':id')
  // remove(@Param('id') id: string) {
  //   return this.authService.remove(+id);
  // }
}
