// =====================================================================================
// ? import 
// =====================================================================================
import {
  ExceptionFilter,
  Catch,
  ArgumentsHost,
  HttpException,
  HttpStatus
} from '@nestjs/common';
import { Response } from 'express';
import { AppError } from '../errors/AppError';


// =====================================================================================
// 
// class to cacth all http exception and reponse with uniform format
@Catch()
export class HttpExceptionFilter implements ExceptionFilter {

  catch(exception: unknown, host: ArgumentsHost) {

    const ctx = host.switchToHttp();
    const response = ctx.getResponse<Response>();

    let status = HttpStatus.INTERNAL_SERVER_ERROR;
    let message: string | string[] = 'Internal server error';
    let code = 'INTERNAL_SERVER_ERROR';


    if (exception instanceof AppError) {
      status = exception.statusCode || HttpStatus.INTERNAL_SERVER_ERROR;
      message = exception.message || 'An unexpected error occurred';
      code = exception.code || 'APP_ERROR';


      // -------------------------------------------------------------
    } else if (exception instanceof HttpException) {
      status = exception.getStatus();
      const res = exception.getResponse();

      if (typeof res === 'string') {
        message = res;
      } else if (typeof res === 'object' && res !== null) {
        const resMessage = (res as any).message;
        message = resMessage || exception.message || 'HTTP Exception';

        if ((res as any).error) {
          code = String((res as any).error).toUpperCase().replace(/\s+/g, '_') + '_ERROR';
        }
      } else {
        message = exception.message || 'HTTP Exception';
      }

      if (!code || code === 'INTERNAL_SERVER_ERROR') {
        code = exception.constructor.name.replace('Exception', '').toUpperCase() + '_ERROR';
      }

      // -----------------------------------------------------------------------
      // catch normal js error
    } else if (exception instanceof Error) {
      message = exception.message || 'An unexpected error occurred';
      code = exception.name || 'ERROR';

      // -----------------------------------------------------------------------
      // catch any custom errors
    } else if (typeof exception === 'string') {
      message = exception;
      code = 'THROWABLE_ERROR';
    }

    // ----------------------------------------------------

    response.status(status).json({
      statusCode: status,
      code,
      message,
      timestamp: new Date().toISOString(),
    });
  }
}
