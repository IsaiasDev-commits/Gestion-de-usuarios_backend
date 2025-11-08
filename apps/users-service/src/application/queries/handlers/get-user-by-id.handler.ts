import { IQueryHandler, QueryHandler } from '@nestjs/cqrs';
import { GetUserByIdQuery } from '../get-user-by-id.query';
import { InMemoryUserRepository } from '../../../infrastructure/user.repository';

@QueryHandler(GetUserByIdQuery)
export class GetUserByIdHandler implements IQueryHandler<GetUserByIdQuery> {
  constructor(private readonly repo: InMemoryUserRepository) {}

  async execute(query: GetUserByIdQuery) {
    const user = await this.repo.findById(query.id);
    if (!user) return null;
    return user;
  }
}
