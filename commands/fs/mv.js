import path from "node:path";
import { unlink } from "node:fs/promises";
import { cp } from "./cp.js";

export const mv = async (source, destination) => {
  await cp(source, destination);

  const srcPath = path.resolve(process.cwd(), source);
  await unlink(srcPath);
};
