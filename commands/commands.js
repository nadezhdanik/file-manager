import { up } from "../commands/nwd/up.js";
import { cd } from "../commands/nwd/cd.js";
import { ls } from "../commands/nwd/ls.js";
import { cat } from "../commands/fs/cat.js";
import { add } from "../commands/fs/add.js";
import { mkdir } from "../commands/fs/mkdir.js";

export const commands = {
  up: { func: up, args: 0 },
  cd: { func: cd, args: 1 },
  ls: { func: ls, args: 0 },
  cat: { func: cat, args: 1 },
  add: { func: add, args: 1 },
  mkdir: { func: mkdir, args: 1 },
};
