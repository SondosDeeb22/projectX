// =========================================================================
// import
// =========================================================================

import { ApiProperty } from "@nestjs/swagger";
import { IsNotEmpty, IsString, IsDate, IsNumber, IsOptional } from "class-validator";
import { Type } from "class-transformer";


// =========================================================================


// used for deleting and fetching
export class ProductId {
    // id ============================================
    @ApiProperty()
    @IsString()
    @IsNotEmpty()
    id: string;
}

// =========================================================================
// =========================================================================

export class UpdateProductDto {

    // id ============================================
    @ApiProperty()
    @IsString()
    @IsNotEmpty()
    id: string;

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
