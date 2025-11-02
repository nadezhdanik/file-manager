import path from "node:path";

export const up = async () => {
  const root = path.parse(process.cwd()).root;
  const current = process.cwd();

  if (current === root) return;

  const parentDir = path.dirname(current);
  process.chdir(parentDir);
};
