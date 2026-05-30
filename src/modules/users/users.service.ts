// ===============================================================
//? Importing 
// ===============================================================
import { Injectable } from '@nestjs/common';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { User } from './entities/user.entity';

// ===============================================================
@Injectable()
export class UsersService {
  constructor(
    @InjectRepository(User)
    private readonly userRepository: Repository<User>,
  ) { }


  findOne(options: any) {
    // if (typeof options === 'number') {
    //   return this.userRepository.findOne({ where: { id: options } as any });
    // }
    // return this.userRepository.findOne(options);
  }
  create(createUserDto: CreateUserDto) {
    // const newUser = this.userRepository.create(createUserDto);
    // return this.userRepository.save(newUser);
  }

  findAll() {
    // return this.userRepository.find();
  }


  update(id: number, updateUserDto: UpdateUserDto) {
    // return this.userRepository.update(id, updateUserDto);
  }

  remove(id: number) {
    // return this.userRepository.delete(id);
  }
}
