"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const ApiResponse_1 = __importDefault(require("../common/ApiResponse"));
const AsyncHandler_1 = __importDefault(require("../utils/AsyncHandler"));
const HealthService_1 = __importDefault(require("../services/HealthService"));
class HealthController {
    check = (0, AsyncHandler_1.default)(async (req, res) => {
        const result = await HealthService_1.default.check();
        ApiResponse_1.default.success(res, result, "Health check successfully");
    });
}
exports.default = new HealthController();
