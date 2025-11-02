import path from "node:path";
import fs from "node:fs/promises";

export const mkdir = async (dirName) => {
  const dirPath = path.resolve(process.cwd(), dirName);
  await fs.mkdir(dirPath, { recursive: false });
};
