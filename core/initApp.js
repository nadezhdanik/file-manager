import readline from "node:readline/promises";
import { stdin as input, stdout as output } from "node:process";
import { exitApp } from "./exitApp.js";

export const initApp = async (username) => {
  const rl = readline.createInterface({ input, output });

  process.on("SIGINT", () => {
    console.log();
    exitApp(rl, username);
  });

  while (true) {
    let command;
    try {
      command = await rl.question("> ");
    } catch (err) {
      exitApp(rl, username);
    }

    if (command.trim() === ".exit") {
      exitApp(rl, username);
    }
  }
};
