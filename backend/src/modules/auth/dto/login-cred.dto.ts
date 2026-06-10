// =============================================================================
//? Import 
// ============================================================================

import { IsNotEmpty, IsString } from "class-validator";

// swagger
import { ApiProperty } from "@nestjs/swagger";

// ======================================================

export class LoginCredDto {
    // email =========================================
    @IsString()
    @IsNotEmpty()

    @ApiProperty()
    email: string;

    // password =====================================
    @IsNotEmpty()
    @IsString()

    @ApiProperty()
    password: string;
}