import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { User, UserDocument } from './schemas/user.schema';
import { JwtService } from '@nestjs/jwt';

@Injectable()
export class UserService {
  constructor(@InjectModel(User.name) private userModel: Model<UserDocument>,
private readonly jwtService : JwtService) {}

  async registerUser(registerDTO: any): Promise<String> {
    const createdUser = await this.userModel.create({
        firstName : registerDTO.fname,
        lastName : registerDTO.lname,
        password : registerDTO.password,
        email : registerDTO.email,
        role : 'student'
    });

    const payload = {sub : createdUser._id, email : createdUser.email};

    const token = await this.jwtService.signAsync(payload);
    return token;
  }

  async findByEmail(email: string): Promise<UserDocument | null> {
    return this.userModel.findOne({ email }).exec();
  }

  async findById(id: string): Promise<UserDocument | null> {
    return this.userModel.findById(id).exec();
  }
}
