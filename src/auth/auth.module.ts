import { Module } from '@nestjs/common';
import { AuthService } from './auth.service';
import { JwtModule } from '@nestjs/jwt';
import { JwtStrategy } from './jwt.strategy';
import { AuthController } from './auth.controller';
import { UserModule } from 'src/user/user.module';
import { JwtRefreshGuard } from './jwt-auth.guard';



@Module({
  imports: [
    UserModule,
    JwtModule.register({
      secret: '123jwtsecret',
      signOptions: { expiresIn: '1h' },
    }),
  ],
  providers: [AuthService, JwtStrategy,JwtRefreshGuard],
  controllers: [AuthController],
})
export class AuthModule {}