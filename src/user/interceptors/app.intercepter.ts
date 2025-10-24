import {
  CallHandler,
  ExecutionContext,
  Injectable,
  NestInterceptor,
} from '@nestjs/common';

import { map, Observable, tap } from 'rxjs';

@Injectable()
export class AppInterceptor implements NestInterceptor {
  intercept(
    context: ExecutionContext,
    next: CallHandler<any>,
  ): Observable<any> {
    console.log('Intercept Running....');

    // const ctx = context.switchToHttp();
    // const request = ctx.getRequest();
    // console.log('Before body data', request.body);

    // request.body.name = 'Pooja Dwivedi';
    // console.log('After body data', request.body);
    // const response=ctx.getResponse();
    // response.json.name="Arti Dwivedi"
    // console.log("Changing Response data",response.body);

    return next.handle().pipe(
      map((data) => {
        
        
        data.name="Arti Dwivedi"
        console.log("Changing response from interceptor...",data);
        return {data};
      }),
    );

    // return next.handle().pipe(
    // //   map(data=>({
    // //     timeStamp:new Date().toISOString,
    // //     data:data

    // //   }))
    // // )

    //     console.log("This is An interceptor");
    //     // console.log(context);

    //     return next.handle().pipe(

    //         map(data=>{

    //             console.log("After interceptor!!");

    //   const user={
    //     name:"Arti"
    //   }
    //    console.log(user);
    //             return{
    //                 customData:`This data was added!! ${data.name} `,
    //                 originalData:user
    //             }

    //         })
    //     )

    // }
  }
}
