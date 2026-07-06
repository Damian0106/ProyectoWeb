import { Module } from '@nestjs/common';
import { AuthController } from './auth.controller';
import { AuthService } from './auth.service';
import { JwtModule } from '@nestjs/jwt';
import { Jwtstrategy } from './jwt.strategy';

@Module({
  imports:[
    JwtModule.register({
      secret: "Mi Codigo Secreto",
      signOptions: {expiresIn: '60S'}
    })
  ],
  controllers: [AuthController],
  providers: [AuthService, Jwtstrategy]
})
export class AuthModule {}
