import path from "node:path";
import fs from "node:fs/promises";

export const cd = async (target) => {
  try {
    if (!target) throw new Error();

    const current = process.cwd();
    const root = path.parse(current).root;

    const newPath =
      target === ".." ? path.dirname(current) : path.resolve(current, target);

    if (!newPath.startsWith(root)) throw new Error();

    const stats = await fs.stat(newPath);
    if (!stats.isDirectory()) throw new Error();

    process.chdir(newPath);
  } catch {
    console.log("Operation failed");
  }
};
