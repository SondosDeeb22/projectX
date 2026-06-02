// ====================================================================================
//? Impritng
// ====================================================================================
import {
    CallHandler,
    ExecutionContext,
    Injectable,
    NestInterceptor,
} from '@nestjs/common';
import { Observable, map } from 'rxjs';

import { plainToInstance } from 'class-transformer';
import { User } from '../../users/entities/user.entity';


// ====================================================================================

@Injectable()
// Convert plain response data to User instances before returning it
// the password will be excluded as i marked it @Exclude in user.entity
export class UsersInterceptor implements NestInterceptor {
    intercept(context: ExecutionContext, next: CallHandler<User>): Observable<User> | Promise<Observable<User>> {
        return next.handle().pipe(
            //  Response ======================================

            map((data) => { // RxJS map transforms the entire emitted response (whether it's single object or array of objects)
                return plainToInstance(User, data)
            })
        );
    }
}
