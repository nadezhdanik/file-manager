import path from "node:path";
import { createReadStream, createWriteStream } from "node:fs";
import { pipeline } from "node:stream/promises";

export const cp = async (source, destination) => {
  const srcPath = path.resolve(process.cwd(), source);
  const destPath = path.resolve(
    process.cwd(),
    destination,
    path.basename(source)
  );

  await pipeline(
    createReadStream(srcPath),
    createWriteStream(destPath, { flags: "wx" })
  );
};
