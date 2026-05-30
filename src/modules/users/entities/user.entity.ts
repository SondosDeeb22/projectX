// =============================================================
//? Importing
// =============================================================
import { Column, Entity, PrimaryGeneratedColumn } from "typeorm";

import { ApiProperty } from "@nestjs/swagger";

// =============================================================
@Entity()
export class User {

    // id =============================================
    @PrimaryGeneratedColumn()
    @ApiProperty()
    id: number;

    // name ==============================================
    @Column()
    @ApiProperty()
    name: string;

    // role ==============================================
    @Column()
    @ApiProperty()
    role: string;

    // age ==============================================
    @Column()
    @ApiProperty()
    age: number;

    // email ==============================================
    @Column()
    @ApiProperty()
    email: string;

    // password ==============================================
    @Column()
    @ApiProperty()
    password: string;


}
