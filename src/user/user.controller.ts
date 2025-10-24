import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  ParseIntPipe,
  Patch,
  Post,
  Put,
  Query,
  Req,
  Request,
  UseGuards,
  UseInterceptors,
} from '@nestjs/common';
import { UserService } from './user.service';
import { CreateUserInput } from './dto/create-user-input.dto';
import { FindAllInput } from './dto/find-all-user.input';
import { UpdateUserInput } from './dto/upadte-user-dto';

import { JwtAuthGuard, JwtRefreshGuard } from 'src/auth/jwt-auth.guard';
import { EmailInput } from './dto/create-email.input.dto';
import { EmailMiddleware } from './middleware/email.middleware';
import { AppInterceptor } from './interceptors/app.intercepter';
import { FileInterceptor } from '@nestjs/platform-express';

@Controller('users')
export class UserController {
  constructor(private readonly userService: UserService) {}

  @Post()
  createUser(@Body() createUserDto: CreateUserInput) {
    return this.userService.createUser(createUserDto);
  }
  @UseGuards(JwtAuthGuard)
  @Get(':user_id')
  getUser(@Param('user_id') user_id: number) {
    return this.userService.getUser(user_id);
  }
  @Get()
  async listUsers(@Query() findAllInput: FindAllInput) {
    return this.userService.listUser(findAllInput);
  }

  @Patch()
  updateUser(@Body() updatedUserData: UpdateUserInput) {
    return this.userService.upadteUser(updatedUserData);
  }
//  @UseGuards(JwtAuthGuard)
  @Delete(':user_id')
  deleteUser(@Param('user_id') user_id: number) {
    return this.userService.deleteUser(user_id);
  }

// MiddleWare
//   @Post('/email')
//   async createEmail(@Body('email') createEmailDto: EmailInput){
//  return {message:
//   "User Email created succeesfully",
//   "Email":createEmailDto
//   }

@Post('/marks')
// @UseInterceptors(AppInterceptor)
async marks(@Body() createEmaiMarks:EmailInput){
  return this.userService.marksUpdated(createEmaiMarks);
  // console.log(createEmaiMarks.marks,createEmaiMarks.email);
  

 
  
}
// interceptor
@Post('/name')
@UseInterceptors(AppInterceptor)
async createName(@Body() name:string){
  return name
}

/* PhotoUploader*/



}


