import { Body, Controller, Post } from '@nestjs/common';
import { RegisterAuthDto } from './dto/register-auth.dto';
import { LoginAuthDto } from './dto/login_auth.dto';
import { AuthService } from './auth.service';


@Controller('auth')
export class AuthController {

    constructor(private authService: AuthService) {

    }
    @Post('register')
    register(@Body()userObj:RegisterAuthDto){
        return this.authService.register(userObj);

    }

    @Post('login')
    login(@Body()credenciales: LoginAuthDto){
        this.authService.login(credenciales);
    }
}
