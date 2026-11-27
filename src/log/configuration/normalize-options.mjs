import createDefaultTransports from "./default-options.mjs";

const normalizeLoggerOptions = ({ level, transports, format, timestamp, keys }) => {
  const configuredTransports = transports ?? createDefaultTransports();
  return {
    level,
    transports: configuredTransports,
    format,
    timestamp,
    redact: { keys: keys === undefined ? [] : keys },
  };
};

export default normalizeLoggerOptions;
