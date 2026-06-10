// ===============================================================
//? Importing 
// ===============================================================
import { Module } from '@nestjs/common';
import { InventoryService } from './inventory.service';
import { InventoryController } from './inventory.controller';

import { SequelizeModule } from '@nestjs/sequelize';
import { Inventory } from './inventory.model';

// ===============================================================

@Module({
  controllers: [InventoryController],
  providers: [InventoryService],

  imports: [SequelizeModule.forFeature([Inventory])]
})
export class InventoryModule { }
