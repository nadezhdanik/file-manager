import path from "node:path";
import fs from "node:fs/promises";

export const mkdir = async (dirName) => {
  try {
    if (!dirName) {
      console.log("Invalid input");
      return;
    }

    const dirPath = path.resolve(process.cwd(), dirName);
    await fs.mkdir(dirPath, { recursive: false });
  } catch {
    console.log("Operation failed");
  }
};
