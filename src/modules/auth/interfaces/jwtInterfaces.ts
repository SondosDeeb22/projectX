// ===========================================================================
// importing interfaces
// ===========================================================================
import { Roles } from "../enums/roles";
import { User } from "src/modules/users/user.model";

// =======================================================

// interface for jwt token
export interface LoginJwtInterface {
    userId: number;
    role: keyof typeof Roles;
    email: string;
}


// =======================================================
// interface for login result
export interface LoginResultInterface {
    token: string;
    user: User;
}