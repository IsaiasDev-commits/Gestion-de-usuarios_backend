import { Injectable } from '@nestjs/common';
import { ClientProxy, ClientProxyFactory, Transport } from '@nestjs/microservices';
import { CreateUserDto } from '../users/dto/create-user.dto';
import { UpdateUserDto } from '../users/dto/update-user.dto';

@Injectable()
export class UsersService {
  private client: ClientProxy;

  constructor() {
    this.client = ClientProxyFactory.create({
      transport: Transport.TCP,
      options: {
        host: '127.0.0.1',
        port: 4001, // 👈 el mismo puerto del microservicio users
      },
    });
  }

  findAll() {
    return this.client.send({ cmd: 'findAllUsers' }, {});
  }

  findOne(id: string) {
    return this.client.send({ cmd: 'findOneUser' }, id);
  }

  create(createUserDto: CreateUserDto) {
    return this.client.send({ cmd: 'createUser' }, createUserDto);
  }

  update(id: string, updateUserDto: UpdateUserDto) {
    return this.client.send({ cmd: 'updateUser' }, { id, ...updateUserDto });
  }

  remove(id: string) {
    return this.client.send({ cmd: 'removeUser' }, id);
  }
}






