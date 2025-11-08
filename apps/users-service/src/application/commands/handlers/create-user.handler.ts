import { CommandHandler, ICommandHandler } from '@nestjs/cqrs';
import { v4 as uuid } from 'uuid';
import { CreateUserCommand } from '../..//commands/create-user.command';
import { InMemoryUserRepository } from '../../../infrastructure/user.repository';
import { User } from '../../../domain/user.entity';

@CommandHandler(CreateUserCommand)
export class CreateUserHandler implements ICommandHandler<CreateUserCommand> {
  constructor(private readonly repo: InMemoryUserRepository) {}

  async execute(command: CreateUserCommand) {
    // Validaciones de dominio simples (ejemplo)
    if (!command.name?.trim()) throw new Error('Name is required');
    if (!command.email?.includes('@')) throw new Error('Invalid email');

    const user = new User(uuid(), command.name.trim(), command.email.trim());
    await this.repo.save(user);
    return { ok: true, id: user.id };
  }
}
