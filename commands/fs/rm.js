import path from "node:path";
import { unlink } from "node:fs/promises";

export const rm = async (file) => {
  const filePath = path.resolve(process.cwd(), file);
  await unlink(filePath);
};
