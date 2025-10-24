import {
  BadGatewayException,
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { Brackets, DataSource, In, Repository } from 'typeorm';
import { User } from '../database/user.entity';
import { Address } from 'src/address/database/address.entity';
import { Subjects } from 'src/subjects/database/subject.entity';
import { CreateUserInput } from '../dto/create-user-input.dto';
import { log } from 'console';
import { UpdateUserInput } from '../dto/upadte-user-dto';
import { FindAllInput } from '../dto/find-all-user.input';
import { InjectRepository } from '@nestjs/typeorm';

@Injectable()
export class UserRepository {
  constructor(
    @InjectRepository(User)
    private readonly userRepository: Repository<User>,
    @InjectRepository(Subjects) // Inject the SubjectRepository
    private readonly subjectRepository: Repository<Subjects>,
    @InjectRepository(Address) // Inject the AddressRepository
    private readonly addressRepository: Repository<Address>,
    private readonly dataSource: DataSource,
  ) {
    // super(
    //   userRepository.target,
    //   userRepository.manager,
    //   userRepository.queryRunner,
    // );
  }
  // 1.createUser. - with address and subject(using Transaction)

  async createUserWithRelations(createUserInput: CreateUserInput) {
    const queryRunner = this.dataSource.createQueryRunner();
    await queryRunner.connect();
    await queryRunner.startTransaction();
    try {
      const existingUser = await queryRunner.manager.findOne(User, {
        where: { email: createUserInput.email },
      });
      if (existingUser) {
        throw new BadRequestException('Email is already in use!!');
      }
      const user = new User();
      user.name = createUserInput.name;
      user.email = createUserInput.email;
      user.password = createUserInput.password;

      const savedUser = await this.dataSource.manager.save(user);
      let addressArr: Address[] = [];
      for (const addr of createUserInput.addresses) {
        const address = new Address();
        address.city = addr.city;
        address.state = addr.state;
        address.zipcode = addr.zipcode;
        address.user = savedUser;
        addressArr.push(address);
      }
      await queryRunner.manager.save(Address, addressArr);
      const subjects = await queryRunner.manager.find(Subjects, {
        where: { id: In(createUserInput.subject_ids) },
      });

      savedUser.subjects = subjects;
      await this.dataSource.manager.save(User, savedUser);
      await queryRunner.commitTransaction();
      return savedUser;
      // console.log(savedUser);
    } catch (error) {
      console.error('Transaction failed, rolling back...', error);
      await queryRunner.rollbackTransaction();
    } finally {
      await queryRunner.release();
    }
  }

  //2. Update user
  async updateUser(updateData: UpdateUserInput) {
    const queryRunner = this.dataSource.createQueryRunner();
    await queryRunner.connect();
    await queryRunner.startTransaction();
    try {
      let user = await queryRunner.manager.findOne(User, {
        where: { user_id: updateData.user_id },
        relations: ['addresses', 'subjects'],
      });

      if (!user) {
        throw new NotFoundException(`User not found`);
      }

      user.email = updateData.email;
      user.password = updateData.password;
      user.name = updateData.name;

      // user = await this.userRepository.save(user);

      const addressIds = updateData.address
        .map((ad) => ad.id)
        .filter((add) => add !== undefined);

      console.log(addressIds);

      const addresses = await queryRunner.manager.find(Address, {
        where: { id: In(addressIds) },
      });

      console.log({ addresses });

      if (addressIds.length !== addresses.length) throw new NotFoundException();

      const existingUserAddresses = user.addresses;

      const existingUserAddressesMap = new Map();

      existingUserAddresses.map((address) =>
        existingUserAddressesMap.set(address.id, address),
      );

      console.log({ existingUserAddressesMap });

      // user = await this.userRepository.findOne({
      //   where: { user_id: updateData.user_id },
      // });

      const updatedAddresses: Address[] = [];
      for (const add of updateData.address) {
        if (add.id) {
          const addr = addresses.find((a) => a.id === add.id);
          if (addr) {
            addr.id = add.id;
            addr.city = add.city;
            addr.state = add.state;
            addr.zipcode = add.zipcode;
            updatedAddresses.push(addr);
            existingUserAddressesMap.delete(addr.id);
          }
        } else {
          let newAddress = new Address();
          newAddress.city = add.city;
          newAddress.state = add.state;
          newAddress.zipcode = add.zipcode;
          if (user) newAddress.user = user;

          updatedAddresses.push(newAddress);
        }
      }
      user.addresses = updatedAddresses;
      console.log(updatedAddresses);
      await queryRunner.manager.save(Address, updatedAddresses);

      // console.log({ existingUserAddressesMap });

      if (existingUserAddressesMap.size > 0) {
        const addressToDelete: Address[] = Array.from(
          existingUserAddressesMap.values(),
        );
        const deleteIds = addressToDelete.map((add) => add.id);
        await this.addressRepository.delete(deleteIds);
      }

      if (user) {
        user.subjects = [];
        const subjects = await queryRunner.manager.find(Subjects, {
          where: { id: In(updateData.subject_ids) },
        });
        user.subjects = subjects;
      }
      await queryRunner.manager.save(User, user);
      await queryRunner.commitTransaction();

      return { message: `User updated Successfully` };
    } catch (error) {
      await queryRunner.rollbackTransaction();
      console.log(error);
    } finally {
      await queryRunner.release();
    }
  }
  //4. getUser -  find user with all addresses add subjects.
  async findAllUsersWithAddressAndSubjects(user_id: number) {
    const users = await this.userRepository.findOne({
      where: { user_id },
      relations: ['addresses', 'subjects'],
    });

    if (!users) {
      throw new NotFoundException('No users found');
    }

    return users;
  }

  //3.listUser - with pagination and search filter  with name and id (Query Builder)

  async listUsers(findAllInput: FindAllInput) {
    const { take, skip, search } = findAllInput;

    const queryBuilder = this.userRepository.createQueryBuilder('user');

    queryBuilder
      .leftJoinAndSelect('user.addresses', 'addresses')
      .leftJoinAndSelect('user.subjects', 'subjects');

    if (search) {
      queryBuilder.andWhere(
        new Brackets((qb) => {
          qb.where('LOWER(user.name) LIKE LOWER(:search)', {
            search: `%${search}%`,
          });
        }),
      );
    }

    queryBuilder.take(take).skip(skip);

    const users = await queryBuilder.getMany();

    return {
      users,
    };
  }

  //5.Delete soft delete user
  async deleteUser(user_id: number) {
    const queryRunner = this.dataSource.createQueryRunner();
    await queryRunner.connect();
    await queryRunner.startTransaction();
    try {
      const user = await queryRunner.manager.findOne(User, {
        where: { user_id },
        relations: ['addresses', 'subjects'],
      });
      if (!user) {
        throw new NotFoundException(`User is not found ${user_id}`);
      }

      user.subjects = [];
      await queryRunner.manager.save(User, user);
      await queryRunner.manager.delete(Address, { user: { user_id: user_id } });
      await queryRunner.manager.softDelete(User, { user_id });
      await queryRunner.commitTransaction();
      return { message: `User with ID ${user_id} has been soft-deleted.` };
    } catch (error) {
      console.log(error);
      await queryRunner.rollbackTransaction();
    } finally {
      await queryRunner.release();
    }
  }

  // Check auth
  async findByEmail(email: string) {
    return this.userRepository.findOne({
      where: { email },
      relations: ['addresses', 'subjects'],
    });
  }
  // check Auth
  async update(user_id:number,refresh_token: string) {
    const user = await this.userRepository.findOne({ where: { user_id } });
    if (!user) {
      throw new NotFoundException('User with token not found!!');
    }
    user.refresh_token = refresh_token;
    await this.userRepository.save(user);
  }
  // Check Auth
  async findbyId(user_id: number) {
    return this.userRepository.findOne({
      where: { user_id },
    });
  }
  async searchToken(refresh_token:string){

     console.log("refresh_token >> ",refresh_token);
   const search= await this.userRepository.findOne({
      where:{refresh_token}
    })
    console.log("db",search);
    return search;
    
  }


}
