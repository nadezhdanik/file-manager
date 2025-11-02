import { printDir } from "./utils/homeDir.js";
import { homedir } from "node:os";

import { initApp } from "./core/initApp.js";

const prefix = "--username=";
let username = "Guest";

const args = process.argv.slice(2);

if (args.length && args[0].startsWith(prefix)) {
  username = args[0].slice(prefix.length);
}

console.log(`Welcome to the File Manager, ${username}!`);
process.chdir(homedir());
printDir();

initApp(username);
