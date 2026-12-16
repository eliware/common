import { resolve as pathResolve } from "path";
import getCurrentDirname from "../current/dirname.mjs";

const resolvePath = (metaOrDir, ...segments) =>
  pathResolve(getCurrentDirname(metaOrDir), ...segments);
export default resolvePath;
