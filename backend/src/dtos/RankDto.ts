export interface CreateRankDto {
    name: string;
    minXP: number;
    maxXP: number;
}
export interface UpdateRankDto {
    name?: string;
    minXP?: number;
    maxXP?: number;
}