
import { MiddlewareConsumer, Module, NestModule } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { UserModule } from './user/user.module';


import { SubjectsModule } from './subjects/subjects.module';
import { AddressModule } from './address/address.module';
import { User } from './user/database/user.entity';
import { Address } from './address/database/address.entity';
import { Subjects } from './subjects/database/subject.entity';
import { AuthModule } from './auth/auth.module';
import { EmailMiddleware } from './user/middleware/email.middleware';
import { AppInterceptor } from './user/interceptors/app.intercepter';
import { PhotoModule } from './photo/photo.module';
import { ServeStaticModule } from '@nestjs/serve-static';
import { join } from 'path';

@Module({
  
  imports: [
    UserModule,
    PhotoModule,
    TypeOrmModule.forRoot({
      type: 'postgres',     
      port: 5432,              
      username: 'postgres',      
      password: '12345_admin',  
      database: 'InfoUser',  
      entities: [User,Address,Subjects],        
      synchronize: true,       
    }),
    UserModule,
    SubjectsModule,
    AddressModule,
    AuthModule,
   ServeStaticModule.forRoot({
    rootPath:join(__dirname,'..','uploads'),
    serveRoot:'/uploads/'
   })
   
  ],
  
  controllers: [AppController],
  providers: [AppService,AppInterceptor],
})
     export class AppModule implements NestModule {
  configure(consumer: MiddlewareConsumer) {
    consumer
      .apply(EmailMiddleware)
      .forRoutes('users/marks')
  }
}
