import DashboardRepository from "../repositories/AdminDashboardRepository";

class AdminDashboardService{
    public async getDashboard(){
        return await DashboardRepository.getDashboard();
    }
}

export default new AdminDashboardService();