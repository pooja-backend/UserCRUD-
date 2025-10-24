import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

import { UserService } from './user.service';
import { UserController } from './user.controller';
import { User } from './database/user.entity';
import { Address } from 'src/address/database/address.entity';
import { Subjects } from 'src/subjects/database/subject.entity';
import { UserRepository } from './repository/user.repository';


@Module({
  imports: [TypeOrmModule.forFeature([User,Address,Subjects])],  
  controllers: [UserController],
   providers: [UserService,UserRepository],
   exports:[UserRepository,UserService]

})
export class UserModule {}
