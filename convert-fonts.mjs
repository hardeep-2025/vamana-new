import fs from "fs";
import path from "path";
import ttf2woff2 from "ttf2woff2";

for (const file of fs.readdirSync("src", { recursive: true })) {
  if (!file.toLowerCase().endsWith(".ttf")) continue;
  const input = path.join("src", file);
  fs.writeFileSync(input.replace(/\.ttf$/i, ".woff2"), ttf2woff2(fs.readFileSync(input)));
  console.log("Converted", file);
}
