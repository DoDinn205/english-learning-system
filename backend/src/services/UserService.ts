import UserRepository from "../repositories/UserRepository";
import ApiError from "../common/ApiError";
import { UserData } from "../types/User";
import bcrypt from "bcrypt";

class UserService {
    public async findAll() {
        const users = await UserRepository.findAll();
        return users;
    }
    public async findById(id: string) {
        const user = await UserRepository.findById(id);
        if (!user) {
            throw new ApiError(
                404,
                "User not found"
            );
        }
        return user;
    }
    public async create(data: UserData) {
        const existedUser = await UserRepository.findByEmail(data.email);
        if (existedUser) {
            throw new ApiError(
                409,
                "User email already exists"
            );
        }
        const hashedPassword = await bcrypt.hash(data.password, 10);
        const userData: UserData = {
            ...data,
            password: hashedPassword
        };
        return await UserRepository.create(userData);
    }
    public async update(
        id: string,
        data: Partial<UserData>
    ) {
        const existedUser = await UserRepository.findById(id);
        if (!existedUser) {
            throw new ApiError(
                404,
                "User not found"
            );
        }
        if (data.email) {
            const userWithSameEmail = await UserRepository.findByEmail(data.email);
            if (userWithSameEmail && userWithSameEmail.id !== existedUser.id) {
                throw new ApiError(
                    409,
                    "User email already exists"
                );
            }
        }
        const userData: Partial<UserData> = {
            ...data
        };
        if (data.password) {
            userData.password = await bcrypt.hash(data.password, 10);
        }
        return await UserRepository.update(id, userData);
    }
    public async delete(id: string) {
        const existedUser = await UserRepository.findById(id);
        if (!existedUser) {
            throw new ApiError(
                404,
                "User not found"
            );
        }
        if (existedUser.status === "INACTIVE") {
            throw new ApiError(
                409,
                "User is already inactive"
            );
        }
        return await UserRepository.deactivate(id);
    }
}

export default new UserService();