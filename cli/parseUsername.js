const prefix = "--username=";
let username = "Guest";
const args = process.argv.slice(2);

export const parseUsername = () => {
  if (args.length && args[0].startsWith(prefix)) {
    username = args[0].slice(prefix.length);
  }
  return username;
};
