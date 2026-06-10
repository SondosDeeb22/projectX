// =========================================================================
// import
// =========================================================================

import { ApiProperty } from "@nestjs/swagger";
import { IsNotEmpty, IsString, IsDate, IsNumber, IsOptional } from "class-validator";
import { Type } from "class-transformer";


// =========================================================================


// =========================================================================
// =========================================================================

export class UpdateProductDto {

    // id ============================================
    @ApiProperty()
    @IsNumber()
    @IsNotEmpty()
    id: number;

    // name =========================================
    @IsOptional()

    @ApiProperty()
    @IsString()
    @IsNotEmpty()
    name?: string;

    // releaseDate =====================================
    @IsOptional()

    @ApiProperty()
    @IsDate()
    @Type(() => Date)
    @IsNotEmpty()
    releaseDate?: Date;

    // price =====================================
    @IsOptional()

    @ApiProperty()
    @IsNumber()
    @IsNotEmpty()
    price?: number;

    // quantity =====================================
    @IsOptional()

    @ApiProperty()
    @IsNumber()
    @IsNotEmpty()
    quantity?: number;
}
