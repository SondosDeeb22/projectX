// ===============================================================
//? Importing 
// ===============================================================
import { Module } from '@nestjs/common';
import { ProductsService } from './products.service';
import { ProductsController } from './products.controller';

import { SequelizeModule } from '@nestjs/sequelize';
import { Product } from './product.model';

import { AuthGuard } from '../auth/guards/auth.guard';
import { AuthModule } from '../auth/auth.module';
// ===============================================================

@Module({
  controllers: [ProductsController],
  providers: [ProductsService],

  imports: [SequelizeModule.forFeature([Product]), AuthModule]
})
export class ProductsModule { }
