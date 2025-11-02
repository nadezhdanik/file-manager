import path from "node:path";
import { open } from "node:fs/promises";

export const add = async (file) => {
  try {
    if (!file) {
      console.log("Invalid input");
      return;
    }

    const filePath = path.resolve(process.cwd(), file);

    const filehandle = await open(filePath, "wx");
    await filehandle.close();
  } catch {
    console.log("Operation failed");
  }
};
