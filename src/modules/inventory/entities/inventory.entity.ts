import { Column, Entity, PrimaryColumn } from "typeorm";
import { ApiProperty } from "@nestjs/swagger";

import { ManyToOne } from "typeorm";

import { Product } from "src/modules/products/entitites/product.entity";
import { IsNotEmpty } from "class-validator";

@Entity()
export class Inventory {

    // id =================================

    @PrimaryColumn()
    id: number;

    // product id ==================================
    @ApiProperty()

    @ManyToOne(() => Product, product => product.id, { nullable: false, cascade: true })
    product: Product;


}