import { join as pathJoin, relative as pathRelative, resolve as pathResolve } from "path";
import __methods from "./base.mjs";
const { getCurrentDirname } = __methods;

const path = (metaOrDir, ...segments) => pathJoin(getCurrentDirname(metaOrDir), ...segments);
const resolvePath = (metaOrDir, ...segments) =>
  pathResolve(getCurrentDirname(metaOrDir), ...segments);
const relativePath = (metaOrDir, ...segments) => {
  const dirname = getCurrentDirname(metaOrDir);
  return pathRelative(dirname, pathResolve(dirname, ...segments));
};

export default { path, resolvePath, relativePath };
