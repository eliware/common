import createDefaultTransports from "./default-options.mjs";

const normalizeLoggerOptions = ({ level, transports, format, timestamp, keys, redact }) => {
  const configuredTransports = transports ?? createDefaultTransports();
  const redactionKeys = keys === undefined ? redact?.keys : keys;
  return {
    level,
    transports: configuredTransports,
    format,
    timestamp,
    redact: redactionKeys === undefined ? {} : { keys: redactionKeys },
  };
};

export default normalizeLoggerOptions;
