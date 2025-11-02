import { homedir } from "node:os";
import { parseUsername } from "./cli/parseUsername.js";
import { printDir } from "./core/printDir.js";
import { initApp } from "./core/initApp.js";

const username = parseUsername();

console.log(`Welcome to the File Manager, ${username}!`);

process.chdir(homedir());
printDir();

await initApp(username);
