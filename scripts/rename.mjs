// Gives a new project its own name. Run once: node scripts/rename.mjs recipe-finder "Recipe Finder"
import { execFileSync } from "node:child_process";
import { readFileSync, writeFileSync } from "node:fs";

const [name = "", title = ""] = process.argv.slice(2);
// The name becomes part of a web address. The title goes into code, so keep it to plain characters.
if (!/^[a-z][a-z0-9-]{0,48}[a-z0-9]$/.test(name) || !/^[\p{L}\p{N}][\p{L}\p{N} -]*$/u.test(title)) {
  console.error('Use a lowercase name and a plain title, such as: recipe-finder "Recipe Finder"');
  process.exit(1);
}

// These two files explain the placeholder, so they keep it.
const keep = ["scripts/rename.mjs", "docs/new-project.md"];
const files = execFileSync("git", ["ls-files", "-z"], { encoding: "utf8" }).split("\0");
for (const file of files.filter((path) => path && !keep.includes(path))) {
  const before = readFileSync(file, "utf8");
  const after = before.replaceAll("my-app", name).replaceAll("My App", title);
  if (after === before) continue;
  writeFileSync(file, after);
  console.log(`Renamed in ${file}`);
}
