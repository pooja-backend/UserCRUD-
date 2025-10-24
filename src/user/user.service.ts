import {
  Injectable,
  ConflictException,
  Body,
  NotFoundException,
} from '@nestjs/common';
import { UserRepository } from './repository/user.repository';
import { CreateUserInput } from './dto/create-user-input.dto';
import { User } from './database/user.entity';
import { FindAllInput } from './dto/find-all-user.input';
import { UpdateUserInput } from './dto/upadte-user-dto';
import { UpdateResult } from 'typeorm';
import { EmailInput } from './dto/create-email.input.dto';

@Injectable()
export class UserService {
  constructor(private readonly userRepository: UserRepository) {}

  async createUser(createUserInput: CreateUserInput) {
    // const existingUser = await this.userRepository.findOne({
    //   where: { email: createUserInput.email },
    // });
    // if (existingUser) {
    //   throw new ConflictException('Email already in use.');
    // }

    const newUser =
      await this.userRepository.createUserWithRelations(createUserInput);

    return {
      message: 'User, addresses, and subjects created successfully.',
      user: newUser,
    };
  }
  // Check auth for creating accessToken
  async findByEmail(email: string) {
    return this.userRepository.findByEmail(email);
  }
  // check Auth for save refreshToken in it
  async update(user_id: number, refresh_token: string) {
    const saveUpdate = await this.userRepository.update(
      user_id,
      refresh_token,
    );
  }
  // search token in db
  async search(refresh_token:string){
    const search=await this.userRepository.searchToken(refresh_token)
    return search;
  }

  async upadteUser(updateUserDto: UpdateUserInput) {
    const updatedUser = await this.userRepository.updateUser(updateUserDto);
    return {
      message: 'User, addresses, and subjects updated successfully.',
      user: updatedUser,
    };
  }

  async getUser(user_id: number) {
    return this.userRepository.findAllUsersWithAddressAndSubjects(user_id);
  }

  async listUser(findAllInput: FindAllInput) {
    return this.userRepository.listUsers(findAllInput);
  }

  async deleteUser(user_id: number) {
    return this.userRepository.deleteUser(user_id);
  }
// marks updated acc to middleware
async marksUpdated(createMarksEmail:EmailInput){
  
  // console.log(createMarksEmail.email,createMarksEmail.marks); 
  
  // console.log(`${cr} and ${marks}`);
  
}
}
