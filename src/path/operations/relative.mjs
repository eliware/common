import { relative as pathRelative, resolve as pathResolve } from "path";
import getCurrentDirname from "../current/dirname.mjs";

const relativePath = (metaOrDir, ...segments) => {
  const dirname = getCurrentDirname(metaOrDir);
  return pathRelative(dirname, pathResolve(dirname, ...segments));
};

export default relativePath;
