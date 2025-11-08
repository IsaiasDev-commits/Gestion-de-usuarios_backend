"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.CreateUserHandler = void 0;
const cqrs_1 = require("@nestjs/cqrs");
const uuid_1 = require("uuid");
const create_user_command_1 = require("../..//commands/create-user.command");
const user_repository_1 = require("../../../infrastructure/user.repository");
const user_entity_1 = require("../../../domain/user.entity");
let CreateUserHandler = class CreateUserHandler {
    constructor(repo) {
        this.repo = repo;
    }
    async execute(command) {
        if (!command.name?.trim())
            throw new Error('Name is required');
        if (!command.email?.includes('@'))
            throw new Error('Invalid email');
        const user = new user_entity_1.User((0, uuid_1.v4)(), command.name.trim(), command.email.trim());
        await this.repo.save(user);
        return { ok: true, id: user.id };
    }
};
exports.CreateUserHandler = CreateUserHandler;
exports.CreateUserHandler = CreateUserHandler = __decorate([
    (0, cqrs_1.CommandHandler)(create_user_command_1.CreateUserCommand),
    __metadata("design:paramtypes", [user_repository_1.InMemoryUserRepository])
], CreateUserHandler);
//# sourceMappingURL=create-user.handler.js.map