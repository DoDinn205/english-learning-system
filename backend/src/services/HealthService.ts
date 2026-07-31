class HealthService {
    public async check() {
        return {
            success: true,
            message: "English Learning System API is running"
        };
    }
}

export default new HealthService();