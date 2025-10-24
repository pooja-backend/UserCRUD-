import { Injectable, NotFoundException } from '@nestjs/common';
import { Brackets, Repository } from 'typeorm';
import { Address } from '../database/address.entity';
import { InjectRepository } from '@nestjs/typeorm';
import { User } from 'src/user/database/user.entity';
import { CreateAddressDto } from '../dto/create-address.dto';
import { FindAllInputAddress } from '../dto/find-all-address.dto';
import { UpdateAddressDto } from '../dto/update-address.dto';

@Injectable()
export class AddressRepository {
  constructor(
    @InjectRepository(Address)
    private readonly addressRepo: Repository<Address>,
    @InjectRepository(User)
    private readonly userRepo: Repository<User>,
  ) {}

  //   1.Create Address with user-Id
  async createAddressWithUser(createAddressInput: CreateAddressDto) {
    const user = await this.userRepo.findOne({
      where: { user_id: createAddressInput.userId },
    });
    if (!user) {
      throw new NotFoundException('Address not found!!');
    }
    const newAddress = new Address();
    newAddress.city = createAddressInput.city;
    newAddress.state = createAddressInput.state;
    newAddress.zipcode = createAddressInput.zipcode;
    newAddress.user = user;

    await this.addressRepo.save(newAddress);
    return newAddress;
  }

  //   2.Get Address-
  async findAllAddress(id: number) {
    const address = await this.addressRepo.findOne({
      where: { id },
      relations: ['user'],
    });
    if (!address) {
      throw new NotFoundException('No Address found!!');
    }
    return address;
  }

  //   3. List Address-with city and state
  async listAddress(findAllAddress: FindAllInputAddress) {
    const { take, skip, search } = findAllAddress;
    const queryBuilder = this.addressRepo.createQueryBuilder('address');

    queryBuilder.leftJoinAndSelect('address.user', 'user');

    if (search) {
      queryBuilder.andWhere(
        new Brackets((qb) => {
          qb.where('LOWER(address.city) LIKE LOWER(:search)', {
            search: `%${search}%`,
          }).orWhere('LOWER(address.state) LIKE LOWER(:search)', {
            search: `%${search}%`,
          });
        }),
      );
    }

    queryBuilder.take(take).skip(skip);

    const addresses = await queryBuilder.getMany();

    return { addresses };
  }
  // 4.Updated Address
  async updateAddress(updateAddressDto: UpdateAddressDto) {
    const address = await this.addressRepo.findOne({
      where: { id: updateAddressDto.id },
      relations: ['user'],
    });
    if (!address) {
      throw new NotFoundException('Address not found!!');
    }
    address.city = updateAddressDto.city;
    address.state = updateAddressDto.state;
    address.zipcode = updateAddressDto.zipcode;
    await this.addressRepo.save(address);
  }

  // 4.Delete - permanent
  async deleteAddress(id: number) {
    const address = await this.addressRepo.findOne({
      where: { id },
      relations: ['user'],
    });
    if (!address) {
      throw new NotFoundException('Address not found!!');
    }
    await this.addressRepo.delete(id);
  }
}
