// =============================================================================
//? Import 
// ============================================================================

import { IsNotEmpty, IsString, IsEmail, IsInt, IsEnum, Min, Max, MinLength } from "class-validator";

// swagger
import { ApiProperty } from "@nestjs/swagger";

//enum 
import { Roles } from "../enums/roles";
// ======================================================

export class RegisterDto {
    // name =========================================
    @ApiProperty()

    @IsString()
    @IsNotEmpty({ message: "Name is Required" })
    name: string;

    // role =====================================
    @ApiProperty({
        enum: Roles,
        enumName: 'Roles',
    })

    @IsNotEmpty({ message: "Role is Required" })
    @IsEnum(Roles, { message: "Role must be a valid role (admin or employee)" })
    role: Roles;

    // age =====================================
    @ApiProperty()

    @IsNotEmpty({ message: "Age is Required" })
    @IsInt({ message: "Age must be an integer" })
    @Min(1, { message: "Age must be greater than 0" })
    @Max(100, { message: "Age must be a realistic number" })
    age: number;

    // email =====================================
    @ApiProperty()

    @IsNotEmpty({ message: "Email is Required" })
    @IsEmail({}, { message: "Please provide a valid email address" })
    email: string;

    // password =====================================
    @ApiProperty()

    @IsNotEmpty({ message: "Password is Required" })
    @IsString()
    @MinLength(6, { message: "Password must be at least 6 characters long" })
    password: string;
}