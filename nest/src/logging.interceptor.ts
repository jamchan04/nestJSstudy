import {
  CallHandler,
  ExecutionContext,
  Injectable,
  Logger,
  NestInterceptor,
} from '@nestjs/common';
import type { Request } from 'express';
import { Observable, tap } from 'rxjs';

@Injectable()
export class LoggingInterceptor implements NestInterceptor {
  private readonly logger = new Logger(LoggingInterceptor.name);

  intercept(
    context: ExecutionContext,
    next: CallHandler,
  ): Observable<any> | Promise<Observable<any>> {
    const http = context.switchToHttp();
    const request = http.getRequest<Request>();
    const { method, url, body } = request;
    const requestPayload = JSON.stringify(body ?? {});

    this.logger.log(`Request to ${method} ${url} - ${requestPayload}`);

    return next.handle().pipe(
      tap(response =>
        this.logger.log(
          `Response from ${method} ${url} response: ${JSON.stringify(
            response ?? {},
          )} - ${requestPayload}`,
        ),
      ),
    );
  }
}
