//==========================================================================================================
//? Import
//======================================================================================================
import jwt from 'jsonwebtoken';
import { Response } from 'express';
import strict from 'assert/strict';
//==========================================================================================================



/// ======================================================================================
// function to create a cookie
// ======================================================================================

export const createCookie = (res: Response, token: string) => {
    res.cookie('access-token', token, {
        httpOnly: true,
        secure: process.env.NODE_ENV === 'production',
        sameSite: 'strict'
    })
}

/// ======================================================================================
// function to delete the jwt in a cookie
// ======================================================================================

export const removeCookie = (res: Response): null => {

    const isProduction = process.env.NODE_ENV === 'production';
    const baseOptions = {
        httpOnly: true,
        secure: isProduction,
        sameSite: isProduction ? "none" as const : "lax" as const,
        path: "/",
    }

    // Clear with the same options used to set the cookie
    res.clearCookie('access-token', baseOptions);

    // Also try clearing with /api path for backwards compatibility
    res.clearCookie('access-token', { ...baseOptions, path: "/api" });
    return null;

}
