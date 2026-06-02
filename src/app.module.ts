// ===============================================================
//? Importing modules 
// ===============================================================
import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { ConfigModule } from '@nestjs/config';

// modules
import { UsersModule } from './modules/users/users.module';
import { AuthModule } from './modules/auth/auth.module';
import { ProductsModule } from './modules/products/products.module';
import { InventoryModule } from './modules/inventory/inventory.module';

// db
import { TypeOrmModule } from '@nestjs/typeorm';
import { getTypeOrmConfig } from './orm/typeorm.config';
import { ConfigService } from '@nestjs/config';

// ===============================================================
@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    TypeOrmModule.forRootAsync({
      inject: [ConfigService],
      useFactory: (configService: ConfigService) => getTypeOrmConfig(configService),
    }), // centralized db config
    UsersModule,
    AuthModule,
    ProductsModule,
    InventoryModule
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule { }
