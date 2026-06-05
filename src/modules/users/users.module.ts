// ===============================================================
//? Importing 
// ===============================================================
import { Module } from '@nestjs/common';
import { UsersService } from './users.service';
import { UsersController } from './users.controller';

// mdoel
import { User } from './user.model';

//db
import { SequelizeModule } from '@nestjs/sequelize';

// ===============================================================
@Module({
  controllers: [UsersController],
  providers: [UsersService],

  imports: [
    SequelizeModule.forFeature([User]), // Registers model inside this module
  ],
  exports: [UsersService, SequelizeModule],
})
export class UsersModule { }
