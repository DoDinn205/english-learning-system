"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const AdminDashboardRepository_1 = __importDefault(require("../repositories/AdminDashboardRepository"));
class AdminDashboardService {
    async getDashboard() {
        return await AdminDashboardRepository_1.default.getDashboard();
    }
}
exports.default = new AdminDashboardService();
