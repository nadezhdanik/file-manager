import path from "node:path";

export const up = async (arg) => {
  try {
    if (arg) {
      console.log("Invalid input");
      return;
    }

    const root = path.parse(process.cwd()).root;
    const current = process.cwd();

    if (current === root) return;

    const parentDir = path.dirname(current);
    process.chdir(parentDir);
  } catch {
    console.log("Operation failed");
  }
};
