import createLogger from "./create-logger.mjs";
export {
  createPolicy,
  defaultPolicy,
  redactHeaders,
  redactText,
  redactValue,
  replaceLiteralSecret,
  safeSerialize,
} from "../redact/index.mjs";
export { createLogger };

export { default, default as log } from "./default.mjs";
