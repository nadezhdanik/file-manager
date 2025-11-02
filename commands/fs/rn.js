import path from "node:path";
import { rename } from "node:fs/promises";

export const rn = async (oldPath, newName) => {
  const currentPath = path.resolve(process.cwd(), oldPath);
  const newPath = path.resolve(path.dirname(currentPath), newName);

  await rename(currentPath, newPath);
};
