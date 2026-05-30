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



// export const createJWTtoken = (
//     res: Response,
//     tokenName: string,
//     secretKey: string,
//     components: { [key: string]: number | string | boolean },
//     maximumAge: number,
//     storeCookie: boolean
// ): string => {
//     const token: string = jwt.sign(components, secretKey, { expiresIn: maximumAge / 1000 });

//     if (storeCookie) {
//         const cookieSetter = getCookieSetter(res);
//         const isProduction = process.env.NODE_ENV === 'production';
//         cookieSetter(tokenName, token, {
//             httpOnly: true,
//             secure: isProduction, // true in production (HTTPS), false in dev (HTTP)
//             sameSite: isProduction ? "none" : "lax", // "none" required for cross-origin in production
//             path: "/",
//         });
//     }

//     return token;
// };