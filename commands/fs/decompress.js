import path from "node:path";
import { pipeline } from "node:stream/promises";
import { createBrotliDecompress } from "node:zlib";
import { createReadStream, createWriteStream } from "node:fs";

export const decompress = async (source, destination) => {
  const srcPath = path.resolve(process.cwd(), source);

  const baseName = path.basename(source, ".br");
  const destPath = path.resolve(process.cwd(), destination, baseName);

  await pipeline(
    createReadStream(srcPath),
    createBrotliDecompress(),
    createWriteStream(destPath)
  );
};
