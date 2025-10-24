import { Injectable } from '@nestjs/common';
import { CreateAddressDto } from './dto/create-address.dto';
import { UpdateAddressDto } from './dto/update-address.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { AddressRepository } from './repository/address.repository';
import { FindAllInputAddress } from './dto/find-all-address.dto';

@Injectable()
export class AddressService {
  constructor(private readonly AddressRep: AddressRepository) {}

  async createAddress(createAddressDto: CreateAddressDto) {
    const newAdd =
      await this.AddressRep.createAddressWithUser(createAddressDto);
  return {
      message: 'Address created successfully.',
    };
  }

  async findAll(findAllAddress: FindAllInputAddress) {
    return await this.AddressRep.listAddress(findAllAddress);
  }

  async findOne(id: number) {
    return await this.AddressRep.findAllAddress(id);
  }

  async updateAdd(updateAddressDto: UpdateAddressDto) {
    const updatedUser = await this.AddressRep.updateAddress(updateAddressDto);
    return {
      message: 'Address updated successfully.',
    };
  }

  async deleteAdd(id: number) {
    await this.AddressRep.deleteAddress(id);
    return {
      message: 'Address deleted !!.',
    };
  }
}
