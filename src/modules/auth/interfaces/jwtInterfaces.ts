import { Roles } from "../enums/roles";

export interface LoginJwtInterface {
    userId: number;
    role: keyof typeof Roles;
    email: string;
}