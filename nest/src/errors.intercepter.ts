import {
  BadGatewayException,
  ExecutionContext,
  Injectable,
  NestInterceptor,
} from '@nestjs/common';
import { catchError, Observable, throwError } from 'rxjs';

@Injectable()
export class ErrorsInterceptor implements NestInterceptor {
  intercept(context: ExecutionContext, next: any): Observable<any> {
    return next
      .handle()
      .pipe(catchError(err => throwError(() => new BadGatewayException())));
  }
}