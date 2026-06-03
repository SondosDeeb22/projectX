// ============================================
//? Importing
// ============================================

import { Response } from "express";
import { createCookie, removeCookie } from './cookieHelper';
import { extractJwtData } from "./jwt";

import { Injectable } from "@nestjs/common";
// ============================================

@Injectable()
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

    // Funtion to extract data from jwt
    extractJwtData<TokenInterface>(token: string): TokenInterface {
        return extractJwtData(token)
    }

}