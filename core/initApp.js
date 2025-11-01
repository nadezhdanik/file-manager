import readline from "node:readline/promises";
import { exitApp } from "./exitApp.js";

export const initApp = (username) => {
  const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout,
  });

  rl.prompt();

  rl.on("line", (input) => {
    if (input.trim() === ".exit") {
      exitApp(rl, username);
    } else {
      rl.prompt();
    }
  });

  rl.on("SIGINT", () => {
    exitApp(rl, username);
  });
};
