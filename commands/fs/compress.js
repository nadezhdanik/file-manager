import path from "node:path";
import { pipeline } from "node:stream/promises";
import { createBrotliCompress } from "node:zlib";
import { createReadStream, createWriteStream } from "node:fs";

export const compress = async (source, destination) => {
  const srcPath = path.resolve(process.cwd(), source);
  const destPath = path.resolve(
    process.cwd(),
    destination,
    path.basename(source) + ".br"
  );

  await pipeline(
    createReadStream(srcPath),
    createBrotliCompress(),
    createWriteStream(destPath)
  );
};
