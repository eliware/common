import patchLoggerLevels from "./logger-levels.mjs";
import normalizeLoggerOptions from "./configuration/normalize-options.mjs";
import validateLoggerOptions from "./configuration/validate-options.mjs";
import buildLogger from "./configuration/build-logger.mjs";

const createLogger = ({
  level = "info",
  transports,
  format = "text",
  timestamp = false,
  keys,
  redact,
} = {}) => {
  const options = normalizeLoggerOptions({ level, transports, format, timestamp, keys, redact });
  validateLoggerOptions(options);
  return patchLoggerLevels(buildLogger(options));
};

export default createLogger;
