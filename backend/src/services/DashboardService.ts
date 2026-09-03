import DashboardRepository from "../repositories/DashboardRepository";

class DashboardService{
    public async getDashboard(){
        return await DashboardRepository.getDashboard();
    }
}

export default new DashboardService();