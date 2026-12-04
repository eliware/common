import patchLoggerLevels from "./logger-levels.mjs";
import prepareLoggerOptions from "./configuration/prepare-options.mjs";
import buildLogger from "./configuration/build-logger.mjs";

const createLogger = ({
  level = "info",
  transports,
  format = "text",
  timestamp = false,
  keys,
  redact,
} = {}) => {
  const options = prepareLoggerOptions({ level, transports, format, timestamp, keys, redact });
  return patchLoggerLevels(buildLogger(options));
};

export default createLogger;
