import { log as defaultLogger } from "../log/index.mjs";
import __methods from "./current-path.mjs";
const { path, relativePath, resolvePath } = __methods;
import pathUrl from "./conversions.mjs";
import fileUrlToPath from "./file-url-to-path.mjs";
import __methods1 from "./base.mjs";
const { getCurrentDirname, getCurrentFilename } = __methods1;
import inputClassification from "./input-classification.mjs";
const { classifyDirectoryInput, classifyFileUrlInput } = inputClassification;

const createPathHelpers = ({ logger = defaultLogger } = {}) => {
  if (!logger || typeof logger.log !== "function") {
    throw new TypeError("logger must provide a log(info) function");
  }

  const execute = (operation, inputType, context, action) => {
    let result;
    try {
      result = action();
    } catch (error) {
      logger.log({
        level: "error",
        message: "Path operation failed",
        operation,
        inputType,
        ...context,
      });
      throw error;
    }

    logger.log({
      level: "debug",
      message: "Path operation completed",
      operation,
      inputType,
      ...context,
      resultType: typeof result,
    });
    return result;
  };

  return {
    getCurrentFilename: (metaOrDir) =>
      execute("getCurrentFilename", classifyDirectoryInput(metaOrDir), {}, () =>
        getCurrentFilename(metaOrDir),
      ),
    getCurrentDirname: (metaOrDir, dirnameFn) =>
      execute(
        "getCurrentDirname",
        classifyDirectoryInput(metaOrDir),
        { customDirname: typeof dirnameFn === "function" },
        () => getCurrentDirname(metaOrDir, dirnameFn),
      ),
    path: (metaOrDir, ...segments) =>
      execute("path", classifyDirectoryInput(metaOrDir), { segmentCount: segments.length }, () =>
        path(metaOrDir, ...segments),
      ),
    pathUrl: (metaOrDir, ...segments) =>
      execute("pathUrl", classifyDirectoryInput(metaOrDir), { segmentCount: segments.length }, () =>
        pathUrl(metaOrDir, ...segments),
      ),
    resolvePath: (metaOrDir, ...segments) =>
      execute(
        "resolvePath",
        classifyDirectoryInput(metaOrDir),
        { segmentCount: segments.length },
        () => resolvePath(metaOrDir, ...segments),
      ),
    relativePath: (metaOrDir, ...segments) =>
      execute(
        "relativePath",
        classifyDirectoryInput(metaOrDir),
        { segmentCount: segments.length },
        () => relativePath(metaOrDir, ...segments),
      ),
    fileUrlToPath: (fileUrl) =>
      execute("fileUrlToPath", classifyFileUrlInput(fileUrl), {}, () => fileUrlToPath(fileUrl)),
  };
};

export default createPathHelpers;
