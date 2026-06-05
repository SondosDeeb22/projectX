// ===============================================================
//? Importing 
// ===============================================================
import { Injectable } from '@nestjs/common';

import { InjectModel } from '@nestjs/sequelize';
import { User } from './user.model';


// ===============================================================
@Injectable()
export class UsersService {
    constructor(
        @InjectModel(User)
        private readonly userModel: typeof User,
    ) { }

    // ===========================================================
    // Find record by email 
    // ===========================================================
    async findByEmail(email: string): Promise<User | null> {
        return this.userModel.findOne({ where: { email } });
    }

    // ===========================================================
    // Create user
    // ===========================================================
    async create(userData: Partial<User>): Promise<User> {
        console.log(userData);
        return this.userModel.create(userData as any);
    }
}

