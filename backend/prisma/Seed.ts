import { seedRole } from "./seed/RoleSeed";
import { seedRank } from "./seed/RankSeed";
import { seedCEFRLevel } from "./seed/CEFRLevelSeed";
import { seedMedia } from "./seed/MediaSeed";

async function main() {
    await seedCEFRLevel();
}

main()
    .then(() => {
        console.log("🎉 Seed completed.");
    })
    .catch((error) => {
        console.error(error);
        process.exit(1);
    });