import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { User } from './entities/user.entity';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';

@Injectable()
export class UsersService {
  constructor(
    @InjectRepository(User)
    private readonly userRepository: Repository<User>,
  ) {}

  async create(createUserDto: CreateUserDto) {
    const user = this.userRepository.create(createUserDto);
    return await this.userRepository.save(user);
  }

  async findAll() {
    return await this.userRepository.find();
  }

  async findOne(id: string) {
    const cleanId = id.replace(/"/g, ''); // 🧹 Limpia comillas extra de UUID
    const user = await this.userRepository.findOne({ where: { id: cleanId } });

    if (!user) {
      throw new NotFoundException(`Usuario con ID ${cleanId} no encontrado`);
    }

    return user;
  }

  async update(id: string, updateUserDto: UpdateUserDto) {
    const cleanId = id.replace(/"/g, '');
    const user = await this.userRepository.findOne({ where: { id: cleanId } });

    if (!user) {
      throw new NotFoundException(`Usuario con ID ${cleanId} no encontrado`);
    }

    await this.userRepository.update(cleanId, updateUserDto);
    return this.findOne(cleanId);
  }

  async remove(id: string) {
    const cleanId = id.replace(/"/g, '');
    const user = await this.userRepository.findOne({ where: { id: cleanId } });

    if (!user) {
      throw new NotFoundException(`Usuario con ID ${cleanId} no encontrado`);
    }

    await this.userRepository.delete(cleanId);
    return { message: `Usuario ${cleanId} eliminado correctamente` };
  }
}




















