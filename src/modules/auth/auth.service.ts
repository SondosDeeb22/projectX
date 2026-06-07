// ===============================================
//? Importing 
// ===============================================

import { BadRequestException, ConflictException, Injectable, UnauthorizedException } from '@nestjs/common';
import * as bcrypt from 'bcryptjs';
import * as jwt from 'jsonwebtoken';
import { ConfigService } from '@nestjs/config';

// dto
import { LoginCredDto } from './dto/login-cred.dto';
import { RegisterDto } from './dto/register.dto';



//errors
import { NotFoundError } from '../../common/errors';
import { InternalServerError } from '../../common/errors/InternalServerError';

//service
import { UsersService } from '../users/users.service';

//model
import { User } from '../users/user.model';


// interface
import { LoginJwtInterface, LoginResultInterface } from './interfaces/jwtInterfaces';
import { ServiceResult } from '../../common/interfaces/service-result.interface';

// ===============================================

@Injectable()
export class AuthService {
  constructor(
    private readonly usersService: UsersService,

    private configService: ConfigService
  ) { }


  getHello(): string {
    return 'Hello World!';
  }
  // =========================================================================
  // ?Register
  // =========================================================================

  async register(userData: RegisterDto): Promise<ServiceResult<User>> {
    // check user already exist by email
    const findUser = await this.usersService.findByEmail(userData.email);
    console.log(findUser.data)
    if (findUser.data) {
      throw new ConflictException('Email already used');
    }

    // hash password -------------------------
    const hashedPassword = await bcrypt.hash(userData.password, 10);
    if (!hashedPassword) {
      throw new InternalServerError('Error occured while hashing password');
    }
    userData.password = hashedPassword;

    // create user
    const newUser = await this.usersService.create(userData);
    console.log(newUser);
    console.log(newUser.data);
    console.log(newUser.message)
    // -------------------------------------------------------------------------

    return {
      message: "User created successfully",
      data: newUser.data,

    }

  }

  // =========================================================================
  // ?Login 
  // =========================================================================
  async login(credentials: LoginCredDto): Promise<ServiceResult<LoginResultInterface>> {

    const { email, password } = credentials;
    // console.log(credentials);


    // check user exist by email -------------------------------
    const user: ServiceResult<User | null> = await this.usersService.findByEmail(email);
    // console.log(user);
    if (!user.data) {
      throw new NotFoundError('this email is not registered');
    }



    // verifiy password -----------------------------------
    const matchFound = await bcrypt.compare(password, user.data.password);
    if (!matchFound) {
      throw new UnauthorizedException('Invalid credentials');
    }

    // create jwt token --------------------------------

    const secret = this.configService.get<string>('JWT_SECRET');

    if (!secret) {
      throw new Error('JWT_SECRET is not defined');
    }

    const payload: LoginJwtInterface = {
      userId: user.data.id,
      email: user.data.email,
      role: user.data.role
    }
    const token = jwt.sign(payload, secret, { expiresIn: '36000s' });

    return {
      message: "Login successful",
      data: {
        token: token,
        user: user.data
      },
    };

  }

}
