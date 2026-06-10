// =========================================================================
// import
// =========================================================================

import { ApiProperty } from "@nestjs/swagger";
import { IsNotEmpty, IsString, IsDate, IsNumber } from "class-validator";
import { Type } from "class-transformer";

// =========================================================================

export class AddProductDto {

    // name =========================================
    @ApiProperty()
    @IsString()
    @IsNotEmpty()
    name: string;

    // releaseDate =====================================
    @ApiProperty()
    @Type(() => Date)
    @IsDate()
    @IsNotEmpty()

    releaseDate: Date;

    // price =====================================
    @ApiProperty()
    @IsNumber()
    @IsNotEmpty()
    price: number;

    // quantity =====================================
    @ApiProperty()
    @IsNumber()
    @IsNotEmpty()
    quantity: number;
}



