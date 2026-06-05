// ===============================================================
//? Importing 
// ===============================================================
import { Module } from '@nestjs/common';
import { ProductsService } from './products.service';
import { ProductsController } from './products.controller';

import { TypeOrmModule } from '@nestjs/typeorm';
import { Product } from './entitites/product.entity';

import { AuthGuard } from '../auth/guards/auth.guard';
import { AuthModule } from '../auth/auth.module';
// ===============================================================

@Module({
  controllers: [ProductsController],
  providers: [ProductsService],

  imports: [TypeOrmModule.forFeature([Product]), AuthModule]
})
export class ProductsModule { }
