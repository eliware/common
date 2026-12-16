import { pathToFileURL } from "url";
import path from "./operations/join.mjs";

const pathUrl = (metaOrDir, ...segments) => pathToFileURL(path(metaOrDir, ...segments)).href;

export default pathUrl;
