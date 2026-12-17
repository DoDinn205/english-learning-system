import "dotenv/config";
import { seedRole } from "./seed/RoleSeed";
import { seedRank } from "./seed/RankSeed";
import { seedCEFRLevel } from "./seed/CEFRLevelSeed";
import { seedAdmin } from "./seed/AdminSeed";

async function main() {
    await seedRole();     
    await seedRank();
    await seedCEFRLevel();
    await seedAdmin();
}

main()
    .then(() => {
        console.log("Seed completed.");
    })
    .catch((error) => {
        console.error(error);
        process.exit(1);
    });