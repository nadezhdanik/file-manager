import { pipeline } from "node:stream/promises";
import { createReadStream } from "node:fs";

export const cat = async (filePath) => {
  try {
    await pipeline(createReadStream(filePath), process.stdout, { end: false });
    process.stdout.write("\n");
  } catch {
    console.log("Operation failed");
  }
};
