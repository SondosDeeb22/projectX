// =============================================================
//? Importing
// =============================================================
import { Table, Column, Model, DataType, PrimaryKey, AutoIncrement } from "sequelize-typescript";
import { Exclude } from "class-transformer";
import { ApiProperty } from "@nestjs/swagger";


//enum 
import { Roles } from "../auth/enums/roles";
// =============================================================
@Table
export class User extends Model<User> {

    // id =============================================
    @PrimaryKey
    @AutoIncrement
    @Column(DataType.INTEGER)
    @ApiProperty()
    declare id: number;

    // name ==============================================
    @Column(DataType.STRING)
    @ApiProperty()
    declare name: string;

    // Roles ==============================================
    @Column({
        type: DataType.ENUM(...Object.values(Roles)),
    })
    @ApiProperty({
        enum: Roles,
        enumName: 'Roles',
    })
    declare role: Roles;

    // age ==============================================
    @Column(DataType.INTEGER)
    @ApiProperty()
    declare age: number;

    // email ==============================================
    @Column({
        type: DataType.STRING,
        unique: true // ensure uniqueness on database level
    })
    @ApiProperty()
    declare email: string;

    // password ==============================================
    @Column(DataType.STRING)
    @Exclude()
    @ApiProperty()
    declare password: string;


}
