import { Injectable, UnauthorizedException } from '@nestjs/common';

import { JwtService } from '@nestjs/jwt';
import bcrypt from 'node_modules/bcryptjs';
import { use } from 'passport';
import { emitWarning } from 'process';
import * as bcrpyt from 'bcryptjs';
import { User } from 'src/user/database/user.entity';
import { CreateUserInput } from 'src/user/dto/create-user-input.dto';
import { UserService } from 'src/user/user.service';

@Injectable()
export class AuthService {
  constructor(
    private readonly usersService: UserService,
    private readonly jwtService: JwtService,
  ) {}
  async register(createUserInput: CreateUserInput) {
    // const salt=10;
    const hashedpassword = await bcrypt.hash(createUserInput.password, 10);
    createUserInput.password = hashedpassword;
    return this.usersService.createUser(createUserInput);
  }

  async validateUser(email: string, password: string) {
    const user = await this.usersService.findByEmail(email);
    if (user) {
      const userpassword = await bcrypt.compare(password, user.password);
      if (userpassword) {
        const { password: userPassword, ...result } = user;
        return result;
      }
    }
  }
  // For generate Access_Token and Refresh_Token
  async getTokens(user: User) {
    const payload = { email: user.email, sub: user.user_id };
    const access_token = this.jwtService.sign(payload, {
      secret: '123jwtsecret',
      expiresIn: '5h',
    });
    const refresh_token = this.jwtService.sign(payload, {
      secret: 'refreshToken123',
      expiresIn: '7d',
    });
    console.log('This is accessToken', access_token);
    console.log('This is refreshToken', refresh_token);

   
    const savedToken = await this.usersService.update(
      user.user_id,
      refresh_token,
    );

    // console.log(refresh_token);
    const decode = await this.jwtService.decode(refresh_token);
    return { access_token: access_token, refresh_token: refresh_token };
  }
  //  Generate Access Token with Refresh Token
  async refreshToken(refresh_token: string) {
  
  
    const serachToken=await this.usersService.search(refresh_token)
  
  
    console.log(serachToken);
  
    if(!serachToken){
      throw new UnauthorizedException()
    }
    return this.getTokens(serachToken);

  
    
  }
}
