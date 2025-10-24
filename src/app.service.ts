import { Injectable } from '@nestjs/common';

@Injectable()
export class AppService {
  getHello(): string {
     return `<h1 style="color:red;">This is Crud Apis using <span style="color:Black;">TypeOrm</span>,<span style="color:Orange;">NestJs</span>,<span style="color:Blue;">QueryBuilder</span>, <span style="color:skyBlue;">PgAdmin</span></h1>`;
  }
}
