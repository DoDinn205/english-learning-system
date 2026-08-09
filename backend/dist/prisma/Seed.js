"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const RoleSeed_1 = require("./seed/RoleSeed");
const RankSeed_1 = require("./seed/RankSeed");
const CEFRLevelSeed_1 = require("./seed/CEFRLevelSeed");
const MediaSeed_1 = require("./seed/MediaSeed");
async function main() {
    await (0, RoleSeed_1.seedRole)();
    await (0, RankSeed_1.seedRank)();
    await (0, CEFRLevelSeed_1.seedCEFRLevel)();
    await (0, MediaSeed_1.seedMedia)();
}
main()
    .then(() => {
    console.log("🎉 Seed completed.");
})
    .catch((error) => {
    console.error(error);
    process.exit(1);
});
