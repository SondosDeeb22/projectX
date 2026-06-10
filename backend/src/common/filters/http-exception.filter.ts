// =====================================================================================
// ? Import
// =====================================================================================
import { ExceptionFilter, Catch, ArgumentsHost, HttpException } from '@nestjs/common';
import { Response } from 'express';


// =====================================================================================
//  catch all http exception


interface ExceptionResponse {
    message?: string | string[];
    code?: string;
    error?: string;
}
// ----------------------------------------------------------------

@Catch(HttpException)
export class HttpExceptionFilter implements ExceptionFilter {
    catch(exception: HttpException, host: ArgumentsHost) {
        const ctx = host.switchToHttp();
        const response = ctx.getResponse<Response>();
        const status = exception.getStatus();
        const res = exception.getResponse();

        let message: string | string[] = 'HTTP Exception';
        let code = 'HTTP_ERROR';

        if (typeof res === 'string') {
            message = res;


        } else if (res && typeof res === 'object') {
            const exceptionRes = res as ExceptionResponse;
            message = exceptionRes.message || exception.message;

            if (exceptionRes.code) {
                code = exceptionRes.code;
            } else if (exceptionRes.error) {
                code = exceptionRes.error.toUpperCase().replace(/\s+/g, '_') + '_ERROR';
            }
        }
        // -----------------------------------------------

        response.status(status).json({
            statusCode: status,
            code,
            message,
            timestamp: new Date().toISOString(),
        });
    }
}
