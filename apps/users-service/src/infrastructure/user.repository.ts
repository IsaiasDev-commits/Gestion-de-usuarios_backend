import { User } from '../domain/user.entity';

export class InMemoryUserRepository {
  private users: User[] = [];

  async save(user: User) {
    this.users.push(user);
  }

  async findById(id: string) {
    return this.users.find(u => u.id === id);
  }

  async findAll() {
    return this.users;
  }
}
