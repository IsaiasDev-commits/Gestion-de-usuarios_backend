"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.InMemoryUserRepository = void 0;
class InMemoryUserRepository {
    constructor() {
        this.users = [];
    }
    async save(user) {
        this.users.push(user);
    }
    async findById(id) {
        return this.users.find(u => u.id === id);
    }
    async findAll() {
        return this.users;
    }
}
exports.InMemoryUserRepository = InMemoryUserRepository;
//# sourceMappingURL=user.repository.js.map