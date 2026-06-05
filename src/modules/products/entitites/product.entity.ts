import { Column, Entity, PrimaryColumn, OneToMany, In } from "typeorm";
import { ApiProperty } from "@nestjs/swagger";

import { Inventory } from "src/modules/inventory/entities/inventory.entity";


@Entity()
export class Product {

    // id =================================
    @PrimaryColumn()
    id: string;

    // name ==================================
    @Column()
    @ApiProperty()
    name: string;

    // release date =================================
    @Column()
    @ApiProperty()
    releaseDate: Date;

    // price =================================
    @Column()
    @ApiProperty()
    price: number;

    // quantity =================================
    @Column()
    @ApiProperty()
    quantity: number = 0;


    // relation with inventory tabel
    @OneToMany(() => Inventory, inventory => inventory.product)
    inventories: Inventory[]

}