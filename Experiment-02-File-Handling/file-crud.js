import { mkdir, writeFile, readFile, appendFile, readdir, unlink, rmdir } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const directory = path.join(path.dirname(fileURLToPath(import.meta.url)), "fs-demo");
const file = path.join(directory, "notes.txt");

try {
  await mkdir(directory, { recursive: true });
  await writeFile(file, "FSD Workshop-I\n", "utf8");
  console.log("File created.");

  console.log("Original content:");
  console.log((await readFile(file, "utf8")).trimEnd());

  await appendFile(file, "Learning Node.js file system module.\n", "utf8");
  console.log("\nUpdated content:");
  console.log((await readFile(file, "utf8")).trimEnd());

  console.log(`\nDirectory contents: ${(await readdir(directory)).join(", ")}`);
  await unlink(file);
  await rmdir(directory);
  console.log("\nFile and directory deleted.");
} catch (error) {
  console.error("File-system operation failed:", error);
  process.exitCode = 1;
}
