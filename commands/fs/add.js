import path from "node:path";
import { open } from "node:fs/promises";

export const add = async (file) => {
  const filePath = path.resolve(process.cwd(), file);

  const filehandle = await open(filePath, "wx");
  await filehandle.close();
};
