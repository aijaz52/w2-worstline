const { readFileSync } = require("node:fs");
const { join } = require("node:path");

const entry = readFileSync(
  join(__dirname, "text.txt"),
  "utf8",
);

process.stdout.write(entry);
