import { dirname as pathDirname } from "path";
import getCurrentFilename from "./filename.mjs";

const getCurrentDirname = (metaOrDir, dirnameFn = pathDirname) => {
  if (typeof metaOrDir === "string") return metaOrDir;
  return dirnameFn(getCurrentFilename(metaOrDir));
};

export default getCurrentDirname;
