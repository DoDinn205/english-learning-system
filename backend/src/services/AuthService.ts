import UserRepository from "../repositories/UserRepository";
import RoleRepository from "../repositories/RoleRepository";
import ApiError from "../common/ApiError";
import Jwt from "../utils/Jwt";
import bcrypt from "bcrypt";

class AuthService {
    public async register(
        fullName: string,
        email: string,
        password: string
    ) {
        const existedUser = await UserRepository.findByEmail(email);
        if (existedUser) {
            throw new ApiError(
                409,
                "Email already exists"
            );
        }
        const studentRole = await RoleRepository.findByName("STUDENT");
        if (!studentRole) {
            throw new ApiError(
                500,
                "Student role not found"
            );
        }
        const hashedPassword = await bcrypt.hash(password, 10);
        const user = await UserRepository.create({
            fullName,
            email,
            password: hashedPassword,
            roleId: studentRole.id
        });
        return user;
    }
    public async login(
        email: string,
        password: string
    ) {
        const user = await UserRepository.findByEmail(email);
        if (!user) {
            throw new ApiError(
                401,
                "Invalid email or password"
            );
        }
        if (user.status !== "ACTIVE") {
            throw new ApiError(
                403,
                "User account is not active"
            );
        }
        const isPasswordValid = await bcrypt.compare(
            password,
            user.password
        );
        if (!isPasswordValid) {
            throw new ApiError(
                401,
                "Invalid email or password"
            );
        }
        const accessToken = Jwt.generateAccessToken({
            userId: user.id,
            role: user.role.name
        });
        return {
            accessToken,
            user: {
                id: user.id,
                fullName: user.fullName,
                email: user.email,
                role: user.role.name
            }
        };
    }
}

export default new AuthService();