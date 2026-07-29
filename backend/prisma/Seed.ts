import { seedRole } from "./seed/RoleSeed";
import { seedRank } from "./seed/RankSeed";
import { seedCEFRLevel } from "./seed/CEFRLevelSeed";
import { seedMedia } from "./seed/MediaSeed";

async function main() {
    await seedRole();
    await seedRank();
    await seedCEFRLevel();
    await seedMedia();
}

main()
    .then(() => {
        console.log("🎉 Seed completed.");
    })
    .catch((error) => {
        console.error(error);
        process.exit(1);
    });