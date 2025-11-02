import { createHash } from "node:crypto";
import { createReadStream } from "node:fs";
import { pipeline } from "node:stream/promises";
import path from "node:path";

export const hash = async (file) => {
  const filePath = path.resolve(process.cwd(), file);

  const hash = createHash("sha256").setEncoding("hex");

  await pipeline(createReadStream(filePath), hash);

  console.log(hash.read());
};
