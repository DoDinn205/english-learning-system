"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const Prisma_1 = __importDefault(require("../config/Prisma"));
class RoleRepository {
    async findAll() {
        return Prisma_1.default.role.findMany({
            orderBy: {
                name: "asc"
            }
        });
    }
    async findById(id) {
        return Prisma_1.default.role.findUnique({
            where: {
                id
            }
        });
    }
    async findByName(name) {
        return Prisma_1.default.role.findUnique({
            where: {
                name
            }
        });
    }
    async isRoleInUse(id) {
        const count = await Prisma_1.default.user.count({
            where: {
                roleId: id
            }
        });
        return count > 0;
    }
    async create(data) {
        return Prisma_1.default.role.create({
            data
        });
    }
    async update(id, data) {
        return Prisma_1.default.role.update({
            where: {
                id
            },
            data
        });
    }
    async delete(id) {
        return Prisma_1.default.role.delete({
            where: {
                id
            }
        });
    }
}
exports.default = new RoleRepository();
