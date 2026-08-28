export interface CreateCEFRLevelDto {
    code: string;
    name: string;
    description: string | null;
}
export interface UpdateCEFRLevelDto {
    code?: string;
    name?: string;
    description?: string | null;
}