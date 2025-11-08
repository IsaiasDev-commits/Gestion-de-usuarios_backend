export interface User {
  id: string;
  name: string;
  email: string;
}

// Commands
export class CreateUserCommand {
  constructor(public readonly name: string, public readonly email: string) {}
}
export class UpdateUserCommand {
  constructor(public readonly id: string, public readonly name: string, public readonly email: string) {}
}
export class DeleteUserCommand {
  constructor(public readonly id: string) {}
}

// Queries
export class ListUsersQuery {}
export class GetUserByIdQuery {
  constructor(public readonly id: string) {}
}
