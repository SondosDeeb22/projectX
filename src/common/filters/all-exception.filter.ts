// ===================================================================
// import 
// ===================================================================
import { ExceptionFilter, Catch, ArgumentsHost, HttpStatus } from '@nestjs/common';
import { Response } from 'express';

import { BaseError as SequelizeError } from 'sequelize';

// ===================================================================

@Catch()
export class AllExceptionsFilter implements ExceptionFilter {
  catch(exception: unknown, host: ArgumentsHost) {
    const ctx = host.switchToHttp();
    const response = ctx.getResponse<Response>();

    // Log the raw error stack privately for debugging
    console.error('Unhandled System Exception:', exception);


    let message = 'An unexpected system error occurred';
    let code = 'INTERNAL_SERVER_ERROR';

    // Check if the error originates from the database
    if (exception instanceof SequelizeError) {
      code = 'DATABASE_ERROR';
      message = 'A database error occurred while processing the request.';
      if (exception.name === 'SequelizeConnectionError') {
        code = 'DATABASE_CONNECTION_ERROR';
        message = 'Could not connect to the database server.';
      }
    }

    // --------------------------------------------------
    response.status(HttpStatus.INTERNAL_SERVER_ERROR).json({
      statusCode: HttpStatus.INTERNAL_SERVER_ERROR,
      code,
      message,
      timestamp: new Date().toISOString(),
    });
  }
}
