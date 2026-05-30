// ============================================
//? Importing
// ============================================

import { Response } from "express";
import { createCookie } from './cookieHelper';

// ============================================


export class AuthHelper {

    createCookie(res: Response, token: string) {
        return createCookie(res, token)
    }

}