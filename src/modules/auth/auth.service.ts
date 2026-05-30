// ===============================================
//? Importing 
// ===============================================

import { Injectable, UnauthorizedException } from '@nestjs/common';
// ----
import * as bcrypt from 'bcryptjs';
import * as jwt from 'jsonwebtoken';

import { ConfigService } from '@nestjs/config';

// dto
import { LoginCredDto } from './dto/login-cred.dto';

// service
import { UsersService } from '../users/users.service';


// db
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

// entity
import { User } from '../users/entities/user.entity';

//errors
import { InternalError, NotFoundError, UnauthorizedError } from '../../common/errors';

// ===============================================

@Injectable()
export class AuthService {
  constructor(
    @InjectRepository(User)
    private usersRepo: Repository<User>,

    private configService: ConfigService
  ) { }


  // =========================================================================
  // Register
  // =========================================================================

  async register(userData: User) {

    // check user already exist by email
    const findUser = await this.usersRepo.findOne({ where: { email: userData.email } });
    if (findUser) {
      throw new UnauthorizedException('Email already used')
    }


    // hash password -------------------------
    const hashedPassword = await bcrypt.hash(userData.password, 10);
    userData.password = hashedPassword;

    // create user
    const newUser = this.usersRepo.create(userData)
    return this.usersRepo.save(newUser);

  }

  // =========================================================================
  // Login 
  // =========================================================================
  async login(credentials: LoginCredDto): Promise<string> {
    // try{
    const { email, password } = credentials;
    // console.log(credentials);


    // check user exist by email -------------------------------
    const user = await this.usersRepo.findOne({ where: { email } });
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
    //-----
    const payload = {
      userId: user.id,
      email: user.email,
      role: user.role
    }
    const token = jwt.sign(payload, secret, { expiresIn: 360000 / 1000 });


    // stroe it in a cookie 


    // ---------------------------------------------------------------
    return token;

    //   } catch (error) {
    //     console.error("Error Found while Logging in.", error);

    //     if (
    //         error instanceof NotFoundError ||
    //         error instanceof InternalError ||
    //         error instanceof UnauthorizedError
    //     ) {
    //         throw error;
    //     }

    //     throw new InternalError("common.errors.internal");    
    // }
  }

  // =========================================================================
  // Logout
  // =========================================================================
  // async logout(){


  //   return 'a user logged out successfully';
  // }

  // findAll() {
  //   return `This action returns all auth`;
  // }

  // findOne(id: number) {
  //   return `This action returns a #${id} auth`;
  // }

  // update(id: number, updateAuthDto: UpdateAuthDto) {
  //   return `This action updates a #${id} auth`;
  // }

  // remove(id: number) {
  //   return `This action removes a #${id} auth`;
  // }
}
