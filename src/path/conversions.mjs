import { pathToFileURL } from "url";
import __methods from "./current-path.mjs";
const { path } = __methods;

const pathUrl = (metaOrDir, ...segments) => pathToFileURL(path(metaOrDir, ...segments)).href;

export default pathUrl;
