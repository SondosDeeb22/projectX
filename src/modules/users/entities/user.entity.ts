// =============================================================
//? Importing
// =============================================================
import { Column, Entity, PrimaryGeneratedColumn } from "typeorm";
import { Exclude } from "class-transformer";
import { ApiProperty } from "@nestjs/swagger";


//enum 
import { Roles } from "../../auth/enums/roles";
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

    // Roles ==============================================
    @Column({
        type: 'enum',
        enum: Roles,
    })
    @ApiProperty({
        enum: Roles,
        enumName: 'Roles',
    })
    role: Roles;

    // age ==============================================
    @Column()
    @ApiProperty()
    age: number;

    // email ==============================================
    @Column({ unique: true })// ensure uniquencess on database level
    @ApiProperty()
    email: string;

    // password ==============================================
    @Column()
    @Exclude()
    @ApiProperty()
    password: string;


}
