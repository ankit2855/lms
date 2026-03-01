import { IsString } from "class-validator";

export class CreateAuthDto {
    @IsString()
    fname : string;

    @IsString()
    lname : string;

    @IsString()
    password : string;

    @IsString()
    email : string;
}
