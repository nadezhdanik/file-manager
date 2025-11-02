import { createInterface } from "./createInterface.js";
import { runAppLoop } from "./runAppLoop.js";

export const initApp = async (username) => {
  const rl = createInterface();
  await runAppLoop(rl, username);
};
