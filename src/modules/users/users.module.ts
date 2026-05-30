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
import { typeOrmConfig } from '../../orm/tyeorm.config';

// ===============================================================
@Module({
  controllers: [UsersController],
  providers: [UsersService],

  imports: [
    TypeOrmModule.forRoot(typeOrmConfig), // Initializes database connection globally
    TypeOrmModule.forFeature([User]), // Registers entity inside this module ],
  ],
  exports: [UsersService],
})
export class UsersModule { }
