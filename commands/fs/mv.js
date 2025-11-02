import { cp } from "./cp.js";
import { rm } from "./rm.js";

export const mv = async (source, destination) => {
  await cp(source, destination);
  await rm(source);
};
