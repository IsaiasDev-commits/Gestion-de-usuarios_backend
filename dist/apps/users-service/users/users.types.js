"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.GetUserByIdQuery = exports.ListUsersQuery = exports.DeleteUserCommand = exports.UpdateUserCommand = exports.CreateUserCommand = void 0;
class CreateUserCommand {
    constructor(name, email) {
        this.name = name;
        this.email = email;
    }
}
exports.CreateUserCommand = CreateUserCommand;
class UpdateUserCommand {
    constructor(id, name, email) {
        this.id = id;
        this.name = name;
        this.email = email;
    }
}
exports.UpdateUserCommand = UpdateUserCommand;
class DeleteUserCommand {
    constructor(id) {
        this.id = id;
    }
}
exports.DeleteUserCommand = DeleteUserCommand;
class ListUsersQuery {
}
exports.ListUsersQuery = ListUsersQuery;
class GetUserByIdQuery {
    constructor(id) {
        this.id = id;
    }
}
exports.GetUserByIdQuery = GetUserByIdQuery;
//# sourceMappingURL=users.types.js.map