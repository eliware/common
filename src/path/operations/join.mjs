import { join as pathJoin } from "path";
import getCurrentDirname from "../current/dirname.mjs";

const path = (metaOrDir, ...segments) => pathJoin(getCurrentDirname(metaOrDir), ...segments);
export default path;
