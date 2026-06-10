// ===============================================================
//? importing
// ===============================================================
import { Module } from '@nestjs/common';
import { AuthService } from './auth.service';
import { AuthController } from './auth.controller';
import { UsersModule } from '../users/users.module';

// helper
import { AuthHelper } from './helpers/authHelper';
import { AuthGuard } from './guards/auth.guard';

// ===============================================================

@Module({
  imports: [
    UsersModule,
  ],
  controllers: [AuthController],
  providers: [AuthService, AuthHelper, AuthGuard],

  exports: [AuthHelper, AuthGuard]
})
export class AuthModule { }
