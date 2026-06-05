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

//service
import { UsersService } from '../users/users.service';

// entity
import { User } from '../users/entities/user.entity';


// interface
import { LoginJwtInterface } from './interfaces/jwtInterfaces';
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

  async register(userData: RegisterDto) {
    // check user already exist by email
    const findUser = await this.usersService.findByEmail(userData.email);
    if (findUser) {
      throw new ConflictException('Email already used');
    }

    // hash password -------------------------
    const hashedPassword = await bcrypt.hash(userData.password, 10);
    userData.password = hashedPassword;

    // create user
    return this.usersService.create(userData);

  }

  // =========================================================================
  // ?Login 
  // =========================================================================
  async login(credentials: LoginCredDto): Promise<{ token: string; user: Omit<User, 'password'> }> {

    const { email, password } = credentials;
    // console.log(credentials);


    // check user exist by email -------------------------------
    const user = await this.usersService.findByEmail(email);
    // console.log(user);
    if (!user) {
      throw new NotFoundError('this email is not registered');
    }

    // verifiy password -----------------------------------
    const matchFound = await bcrypt.compare(password, user.password);
    if (!matchFound) {
      throw new UnauthorizedException('Invalid credentials');
    }

    // create jwt token --------------------------------

    const secret = this.configService.get<string>('JWT_SECRET');

    if (!secret) {
      throw new Error('JWT_SECRET is not defined');
    }

    const payload: LoginJwtInterface = {
      userId: user.id,
      email: user.email,
      role: user.role
    }
    const token = jwt.sign(payload, secret, { expiresIn: '36000s' });

    // // Exclude password from the returned user details
    // const { password: _, ...userWithoutPassword } = user;

    return {
      token,
      user: user,
    };

  }

}
