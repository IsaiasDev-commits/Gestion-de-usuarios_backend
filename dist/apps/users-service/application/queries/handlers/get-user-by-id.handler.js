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
exports.GetUserByIdHandler = void 0;
const cqrs_1 = require("@nestjs/cqrs");
const get_user_by_id_query_1 = require("../get-user-by-id.query");
const user_repository_1 = require("../../../infrastructure/user.repository");
let GetUserByIdHandler = class GetUserByIdHandler {
    constructor(repo) {
        this.repo = repo;
    }
    async execute(query) {
        const user = await this.repo.findById(query.id);
        if (!user)
            return null;
        return user;
    }
};
exports.GetUserByIdHandler = GetUserByIdHandler;
exports.GetUserByIdHandler = GetUserByIdHandler = __decorate([
    (0, cqrs_1.QueryHandler)(get_user_by_id_query_1.GetUserByIdQuery),
    __metadata("design:paramtypes", [user_repository_1.InMemoryUserRepository])
], GetUserByIdHandler);
//# sourceMappingURL=get-user-by-id.handler.js.map