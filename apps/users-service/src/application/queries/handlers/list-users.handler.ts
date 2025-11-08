import { IQueryHandler, QueryHandler } from '@nestjs/cqrs';
import { ListUsersQuery } from '../list-users.query';
import { InMemoryUserRepository } from '../../../infrastructure/user.repository';

@QueryHandler(ListUsersQuery)
export class ListUsersHandler implements IQueryHandler<ListUsersQuery> {
  constructor(private readonly repo: InMemoryUserRepository) {}

  async execute(_: ListUsersQuery) {
    return this.repo.findAll();
  }
}
