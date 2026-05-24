import { readFileSync } from "fs";
const p = JSON.parse(readFileSync("node_modules/remotion/package.json", "utf8"));
console.log("main:", p.main);
console.log("exports:", JSON.stringify(p.exports));
console.log("types:", p.types);
