// ===============================================================
//? Importing 
// ===============================================================
import { Module } from '@nestjs/common';
import { UsersService } from './users.service';
import { UsersController } from './users.controller';

// entity
import { User } from './entities/user.entity';

//db
import { TypeOrmModule } from '@nestjs/typeorm';

// ===============================================================
@Module({
  controllers: [UsersController],
  providers: [UsersService],

  imports: [
    TypeOrmModule.forFeature([User]), // Registers entity inside this module (feature entites only)
  ],
  exports: [UsersService, TypeOrmModule],
})
export class UsersModule { }
