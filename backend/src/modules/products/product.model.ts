// ===============================================================
// ? importing
// ===============================================================
import { Table, Column, Model, DataType, PrimaryKey, HasMany, AutoIncrement } from "sequelize-typescript";
import { ApiProperty } from "@nestjs/swagger";

import type { InferAttributes, InferCreationAttributes, CreationOptional } from "sequelize";

import { Inventory } from "src/modules/inventory/inventory.model";

import { Type } from "class-transformer";

// ===========================================================================

@Table
export class Product extends Model<
    InferAttributes<Product>,
    InferCreationAttributes<Product>> {

    // id =================================
    @PrimaryKey
    @AutoIncrement
    @Column(DataType.INTEGER)
    declare id: CreationOptional<number>; // this attribute not required on create() method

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
    declare quantity: CreationOptional<number>;


    // relation with inventory tabel
    @HasMany(() => Inventory)
    declare inventories: CreationOptional<Inventory[]>;

}