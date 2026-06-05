import { Table, Column, Model, DataType, PrimaryKey, ForeignKey, BelongsTo } from "sequelize-typescript";
import { ApiProperty } from "@nestjs/swagger";

import { Product } from "src/modules/products/product.model";

@Table
export class Inventory extends Model<Inventory> {

    // id =================================
    @PrimaryKey
    @Column(DataType.INTEGER)
    declare id: number;

    // product id ==================================
    @ForeignKey(() => Product)
    @Column(DataType.STRING)
    @ApiProperty()
    declare productId: string;

    @BelongsTo(() => Product)
    declare product: Product;

}