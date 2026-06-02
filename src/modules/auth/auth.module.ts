// ===============================================================
//? importing
// ===============================================================
import { Module } from '@nestjs/common';
import { AuthService } from './auth.service';
import { AuthController } from './auth.controller';
import { UsersModule } from '../users/users.module';

// helper
import { AuthHelper } from './helpers/authHelper';

// ===============================================================

@Module({
  imports: [
    UsersModule,
  ],
  controllers: [AuthController],
  providers: [AuthService, AuthHelper],
})
export class AuthModule { }
