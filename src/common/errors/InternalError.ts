// ============================================
// import
// ============================================
import { AppError } from './AppError';

// ============================================

export class InternalError extends AppError {
    statusCode = 500;
    code = 'INTERNAL_ERROR';

    constructor(message: string) {
        super('Internal Server Error\nSomething went wrong. Please try again later.');
        this.code = 'INTERNAL_ERROR';
        this.statusCode = 500;
    }
}