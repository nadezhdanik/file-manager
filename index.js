import { printDir } from "./utils/printDir.js";
import { init } from "./core/init.js";

const prefix = "--username=";
let username = "Guest";

const args = process.argv.slice(2);

if (args.length && args[0].startsWith(prefix)) {
  username = args[0].slice(prefix.length);
}

console.log(`Welcome to the File Manager, ${username}!`);
printDir();

init(username);
