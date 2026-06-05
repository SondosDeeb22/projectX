// ===============================================================
//? Importing 
// ===============================================================
import { Injectable } from '@nestjs/common';

import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { User } from './entities/user.entity';


// error
import { BadRequestException } from '@nestjs/common';
// ===============================================================
@Injectable()
export class UsersService {
    constructor(
        @InjectRepository(User)
        private readonly userRepository: Repository<User>,
    ) { }

    // ===========================================================
    // Find record by email 
    // ===========================================================
    async findByEmail(email: string): Promise<User | null> {
        return this.userRepository.findOne({ where: { email } });
    }

    // ===========================================================
    // Create user
    // ===========================================================
    async create(userData: Partial<User>): Promise<User> {
        console.log(userData);
        const newUser = this.userRepository.create(userData);
        return this.userRepository.save(newUser);
    }
}

