import RoleRepository from "../repositories/RoleRepository";
import ApiError from "../common/ApiError";
import { RoleData } from "../types/Role";

class RoleService {
    public async findAll() {
        const roles = await RoleRepository.findAll();
        return roles;
    }
    public async findById(id: string) {
        const role = await RoleRepository.findById(id);
        if (!role) {
            throw new ApiError(
                404,
                "Role not found"
            );
        }
        return role;
    }
    public async create(data: RoleData) {
        const existedRole = await RoleRepository.findByName(data.name);
        if (existedRole) {
            throw new ApiError(
                409,
                "Role name already exists"
            );
        }
        return await RoleRepository.create(data);
    }
    public async update(
        id: string,
        data: Partial<RoleData>
    ) {
        const existedRole = await RoleRepository.findById(id);
        if (!existedRole) {
            throw new ApiError(
                404,
                "Role not found"
            );
        }
        if (data.name) {
            const roleWithSameName = await RoleRepository.findByName(data.name);
            if (
                roleWithSameName && roleWithSameName.id !== existedRole.id
            ) {

                throw new ApiError(
                    409,
                    "Role name already exists"
                );

            }
        }
        return await RoleRepository.update(id, data);
    }
    public async delete(id: string) {
        const existedRole = await RoleRepository.findById(id);
        if (!existedRole) {
            throw new ApiError(
                404,
                "Role not found"
            );
        }
        const isInUse = await RoleRepository.isRoleInUse(id);
        if (isInUse) {
            throw new ApiError(
                409,
                "Cannot delete a role that is being used by users"
            );
        }
        return await RoleRepository.delete(id);
    }
}

export default new RoleService();