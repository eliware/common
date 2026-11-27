import winston from "winston";

function validateLoggerOptions(options) {
  const { level, transports, format, timestamp } = options;
  const keys = Object.hasOwn(options, "keys") ? options.keys : options.redact?.keys;
  if (format !== "text" && format !== "json") throw new TypeError("format must be text or json");
  if (typeof timestamp !== "boolean") throw new TypeError("timestamp must be a boolean");
  if (!Array.isArray(transports)) throw new TypeError("transports must be an array");
  if (keys !== undefined && !Array.isArray(keys)) throw new TypeError("keys must be an array");
  if (keys?.some((key) => typeof key !== "string"))
    throw new TypeError("keys must contain only strings");
  if (!Object.hasOwn(winston.config.npm.levels, level))
    throw new TypeError(`Unknown logger level "${level}"`);
}

export default validateLoggerOptions;
