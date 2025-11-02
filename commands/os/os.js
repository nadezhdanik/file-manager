import os from "node:os";

export const osCommand = (flag) => {
  switch (flag) {
    case "--EOL":
      console.log(JSON.stringify(os.EOL));
      break;

    case "--cpus":
      const cpus = os.cpus();
      console.log(`Total CPU cores: ${cpus.length}`);

      cpus.forEach((cpu, index) => {
        const clockRateGHz = (cpu.speed / 1000).toFixed(2);
        console.log(`CPU ${index + 1}: ${cpu.model} @ ${clockRateGHz} GHz`);
      });
      break;

    case "--homedir":
      console.log(`Home directory: ${os.homedir()}`);
      break;

    case "--username":
      console.log(`Current user: ${os.userInfo().username}`);
      break;

    case "--architecture":
      console.log(os.arch());
      break;

    default:
      console.log("Invalid input");
      console.log(
        "Available flags: --EOL, --cpus, --homedir, --username, --architecture"
      );
  }
};
