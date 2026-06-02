// ============================================
//? Importing
// ============================================

import { Response } from "express";
import { createCookie, removeCookie } from './cookieHelper';

// ============================================


export class AuthHelper {

    // ===================================================
    // Create cookie to store jwt in it
    // ==============================================
    createCookie(res: Response, token: string) {
        return createCookie(res, token)
    }


    // ===================================================
    // Function to remove Cookie
    // ==============================================   
    removeCookie(res: Response): null {
        return removeCookie(res)
    }

}