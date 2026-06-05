import { Table, Column, Model, DataType, PrimaryKey, HasMany } from "sequelize-typescript";
import { ApiProperty } from "@nestjs/swagger";

import { Inventory } from "src/modules/inventory/inventory.model";

import { Type } from "class-transformer";
@Table
export class Product extends Model<Product> {

    // id =================================
    @PrimaryKey
    @Column(DataType.STRING)
    declare id: string;

    // name ==================================
    @Column(DataType.STRING)
    @ApiProperty()
    declare name: string;

    // release date =================================
    @Column(DataType.DATE)
    @ApiProperty()
    @Type(() => Date)
    declare releaseDate: Date;

    // price =================================
    @Column(DataType.FLOAT)
    @ApiProperty()
    declare price: number;

    // quantity =================================
    @Column({
        type: DataType.INTEGER,
        defaultValue: 0
    })
    @ApiProperty()
    declare quantity: number;


    // relation with inventory tabel
    @HasMany(() => Inventory)
    declare inventories: Inventory[]

}