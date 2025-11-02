import readline from "node:readline/promises";
import { stdin as input, stdout as output } from "node:process";
import { exitApp } from "./exitApp.js";
import { printDir } from "./printDir.js";
import { up } from "../commands/nwd/up.js";
import { cd } from "../commands/nwd/cd.js";
import { ls } from "../commands/nwd/ls.js";
import { cat } from "../commands/fs/cat.js";
import { add } from "../commands/fs/add.js";
import { mkdir } from "../commands/fs/mkdir.js";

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
      case ".exit":
        exitApp(rl, username);
        break;
      case "up":
        await up(args[0]);
        printDir();
        break;
      case "cd":
        await cd(args[0]);
        printDir();
        break;
      case "ls":
        await ls(args[0]);
        printDir();
        break;
      case "cat":
        await cat(args[0]);
        printDir();
        break;
      case "add":
        await add(args[0]);
        printDir();
        break;
      case "mkdir":
        await mkdir(args[0]);
        printDir();
        break;
      default:
        console.log("Invalid input");
    }
  }
};
