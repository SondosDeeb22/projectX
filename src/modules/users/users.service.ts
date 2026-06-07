// ===============================================================
//? Importing 
// ===============================================================
import { Injectable } from '@nestjs/common';

import { InjectModel } from '@nestjs/sequelize';
import { User } from './user.model';

//  interface
import { ServiceResult } from '../../common/interfaces/service-result.interface';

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
    async findByEmail(email: string): Promise<ServiceResult<User | null>> {

        let customMessage: string;

        const user = await this.userModel.findOne({ where: { email } });

        if (!user) {
            customMessage = "User not found"
        }
        else {
            customMessage = "User found successfully"
        }

        // ------------------------------------------------------------
        return {
            message: customMessage,
            data: user,

        }
    }

    // ===========================================================
    // Create user
    // ===========================================================
    async create(userData: Partial<User>): Promise<ServiceResult<User>> {
        console.log(userData);
        const user = await this.userModel.create(userData as any);

        // ---------------------------------------------------------
        return {
            message: "User created successfully",
            data: user,

        }
    }
}

