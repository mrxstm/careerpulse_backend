import { Injectable, ConflictException } from '@nestjs/common';
import { UsersService } from '../users/users.service.js';
import { CreateUserDto } from '../users/dto/create-user.dto.js';
import * as bcrypt from 'bcryptjs';

@Injectable()
export class AuthService {
  constructor(
    private readonly usersService: UsersService,
  ) {}

    async register(createUserDto: CreateUserDto) {
        const existingUser = await this.usersService.findByEmail(
            createUserDto.email,
        );

        if (existingUser) {
            throw new ConflictException('Email already registered');
        }

        const hashedPassword = await bcrypt.hash(createUserDto.password, 10);

        const newUser = await this.usersService.create({
            ...createUserDto,
            password: hashedPassword,
        });
        
        const { password, ...result } = newUser.toObject(); // removing password from the newUser object

        return result;   // returns newUser excluding password



    
    }
}