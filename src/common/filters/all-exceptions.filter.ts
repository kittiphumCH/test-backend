import {
    ExceptionFilter,
    Catch,
    ArgumentsHost,
    HttpException,
    Logger,
  } from '@nestjs/common';
  import { Request, Response } from 'express';
  
  @Catch()
  export class AllExceptionsFilter implements ExceptionFilter {
    private readonly logger = new Logger(AllExceptionsFilter.name);
  
    catch(exception: unknown, host: ArgumentsHost) {
      const ctx = host.switchToHttp();
      const req = ctx.getRequest<Request>();
      const res = ctx.getResponse<Response>();
  
      const status =
        exception instanceof HttpException ? exception.getStatus() : 500;
  
      let errorMessage: string;
  
      if (exception instanceof HttpException) {
        const response = exception.getResponse();
  
        if (typeof response === 'string') {
          errorMessage = response;
        } else if (
          typeof response === 'object' &&
          (response as any).message
        ) {
          const msg = (response as any).message;
          errorMessage = Array.isArray(msg) ? msg.join(', ') : msg;
        } else {
          errorMessage = JSON.stringify(response);
        }
      } else {
        errorMessage =
          (exception as any)?.message || 'Internal server error';
      }
  
      this.logger.error(
        `[${req.method}] ${status} ${req.originalUrl} ${errorMessage}`,
        // (exception as any).stack,
      );
  
      res.status(status).json({
        statusCode: status,
        // path: req.originalUrl,
        message: errorMessage,
      });
    }
  }
  