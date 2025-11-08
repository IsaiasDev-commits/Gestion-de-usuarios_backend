import { Module } from '@nestjs/common';
import { UsersController } from './users/users.controller';
import { UsersService } from './controllers/users.service';

@Module({
  imports: [],
  controllers: [UsersController],
  providers: [UsersService],
})
export class AppModule {}












