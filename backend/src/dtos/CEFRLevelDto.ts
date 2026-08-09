export interface CreateCEFRLevelDto {
    code: string;
    name: string;
    description: string;
}
export interface UpdateCEFRLevelDto {
    code?: string;
    name?: string;
    description?: string;
}