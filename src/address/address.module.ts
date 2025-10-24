import { Module } from '@nestjs/common';
import { AddressService } from './address.service';
import { AddressController } from './address.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Address } from './database/address.entity';
import { User } from 'src/user/database/user.entity';
import { AddressRepository } from './repository/address.repository';

@Module({
  imports:[TypeOrmModule.forFeature([Address,User])],
  controllers: [AddressController],
  providers: [AddressService,AddressRepository],
  exports:[AddressService,AddressRepository]
})
export class AddressModule {}
