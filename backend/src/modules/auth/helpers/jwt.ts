// =======================================================
// importing
// =======================================================
import jwt from 'jsonwebtoken';

// =======================================================


// extract token's data
export const extractJwtData = <TokenInterface>(token: string): TokenInterface => {
    const secret = process.env.JWT_SECRET;
    if (!secret) {
        throw new Error('JWT_SECRET is not defined');
    }

    const decoded = jwt.verify(token, secret) as TokenInterface;
    return decoded;
}