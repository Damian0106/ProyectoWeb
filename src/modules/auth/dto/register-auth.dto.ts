import {PartialType} from "@nestjs/mapped-types";
import {LoginAuthDto} from "./login_auth.dto";
import {IsNotEmpty} from "class-validator";

export class RegisterAuthDto extends PartialType(LoginAuthDto){
    @IsNotEmpty()
    name!: string;
}