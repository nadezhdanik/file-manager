import fs from "node:fs/promises";

export const ls = async (arg) => {
  try {
    if (arg) {
      console.log("Invalid input");
      return;
    }

    const entries = await fs.readdir(process.cwd(), { withFileTypes: true });

    const folders = [];
    const files = [];

    entries.forEach((entry) => {
      entry.isDirectory() ? folders.push(entry.name) : files.push(entry.name);
    });

    folders.sort((a, b) => a.localeCompare(b));
    files.sort((a, b) => a.localeCompare(b));

    const tableData = [
      ...folders.map((name) => ({ Name: name, Type: "directory" })),
      ...files.map((name) => ({ Name: name, Type: "file" })),
    ];

    console.table(tableData);
  } catch {
    console.log("Operation failed");
  }
};
