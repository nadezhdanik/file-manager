import { printDir } from "./printDir.js";
import { commands } from "../commands/commands.js";
import { exitApp } from "./exitApp.js";

export const runAppLoop = async (rl, username) => {
  while (true) {
    let userInput;
    try {
      userInput = await rl.question("> ");
    } catch {
      exitApp(rl, username);
    }

    const trimmedInput = userInput.trim();
    if (!trimmedInput) continue;

    const [command, ...args] = trimmedInput.split(/\s+/);

    if (command === ".exit") {
      exitApp(rl, username);
      break;
    }

    const cmdEntry = commands[command];

    if (!cmdEntry || args.length !== cmdEntry.args) {
      console.log("Invalid input");
      printDir();
      continue;
    }

    try {
      await cmdEntry.func(...args);
    } catch {
      console.log("Operation failed");
    }

    printDir();
  }
};
