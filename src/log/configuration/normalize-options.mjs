import createDefaultTransports from "./default-options.mjs";
import validateLoggerOptions from "./validate-options.mjs";

const normalizeLoggerOptions = ({ level, transports, format, timestamp, keys }) => {
  const configuredTransports = transports ?? createDefaultTransports();
  validateLoggerOptions({ level, transports: configuredTransports, format, timestamp, keys });
  const validLevel = level;
  return {
    level: validLevel,
    transports: configuredTransports,
    format,
    timestamp,
    redact: { keys: keys ?? [] },
  };
};

export default normalizeLoggerOptions;
