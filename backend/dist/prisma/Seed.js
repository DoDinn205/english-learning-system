"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const CEFRLevelSeed_1 = require("./seed/CEFRLevelSeed");
async function main() {
    await (0, CEFRLevelSeed_1.seedCEFRLevel)();
}
main()
    .then(() => {
    console.log("🎉 Seed completed.");
})
    .catch((error) => {
    console.error(error);
    process.exit(1);
});
