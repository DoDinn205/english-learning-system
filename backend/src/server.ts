import "dotenv/config";
import app from "./app";
import { env } from "./config/EnvConfig";

app.listen(env.PORT, () => {
    console.log(`🚀 Server is running on port ${env.PORT}`);
});