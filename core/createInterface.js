import readline from "node:readline/promises";
import { stdin as input, stdout as output } from "node:process";

export const createInterface = () => {
  const rl = readline.createInterface({ input, output });
  process.on("SIGINT", () => {
    console.log();
    rl.close();
  });
  return rl;
};
