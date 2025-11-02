import { up } from "../commands/nwd/up.js";
import { cd } from "../commands/nwd/cd.js";
import { ls } from "../commands/nwd/ls.js";
import { cat } from "../commands/fs/cat.js";
import { add } from "../commands/fs/add.js";
import { mkdir } from "../commands/fs/mkdir.js";
import { rn } from "./fs/rn.js";
import { cp } from "./fs/cp.js";
import { mv } from "./fs/mv.js";
import { rm } from "./fs/rm.js";
import { osCommand } from "./os/os.js";
import { hash } from "./fs/hash.js";
import { compress } from "./fs/compress.js";
import { decompress } from "./fs/decompress.js";

export const commands = {
  up: { func: up, args: 0 },
  cd: { func: cd, args: 1 },
  ls: { func: ls, args: 0 },
  cat: { func: cat, args: 1 },
  add: { func: add, args: 1 },
  mkdir: { func: mkdir, args: 1 },
  rn: { func: rn, args: 2 },
  cp: { func: cp, args: 2 },
  mv: { func: mv, args: 2 },
  rm: { func: rm, args: 1 },
  os: { func: osCommand, args: 1 },
  hash: { func: hash, args: 1 },
  compress: { func: compress, args: 2 },
  decompress: { func: decompress, args: 2 },
};
