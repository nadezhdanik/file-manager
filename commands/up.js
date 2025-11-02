import path from "node:path";

export const up = async () => {
  const root = path.parse(process.cwd()).root;
  const parentDir = path.dirname(process.cwd());

  if (process.cwd() === root) return;

  process.chdir(parentDir);
};
