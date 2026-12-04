import normalizeLoggerOptions from "./normalize-options.mjs";
import validateLoggerOptions from "./validate-options.mjs";

function prepareLoggerOptions(options) {
  const normalized = normalizeLoggerOptions(options);
  validateLoggerOptions(normalized);
  return normalized;
}

export default prepareLoggerOptions;
