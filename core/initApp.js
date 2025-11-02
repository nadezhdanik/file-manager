import readline from "node:readline/promises";
import { stdin as input, stdout as output } from "node:process";
import { exitApp } from "./exitApp.js";
import { printDir } from "./printDir.js";
import { up } from "../commands/nwd/up.js";
import { cd } from "../commands/nwd/cd.js";
import { ls } from "../commands/nwd/ls.js";

export const initApp = async (username) => {
  const rl = readline.createInterface({ input, output });

  process.on("SIGINT", () => {
    console.log();
    exitApp(rl, username);
  });

  while (true) {
    let input;
    try {
      input = await rl.question("> ");
    } catch (err) {
      exitApp(rl, username);
    }

    const trimmedInput = input.trim();
    if (!trimmedInput) continue;

    const [command, ...args] = trimmedInput.split(/\s+/);

    switch (command) {
      case "up":
        await up();
        printDir();
        break;
      case "cd":
        await cd(args[0]);
        printDir();
        break;
      case "ls":
        await ls();
        printDir();
        break;
      case ".exit":
        exitApp(rl, username);
        break;
      default:
        console.log("Invalid input");
    }
  }
};
