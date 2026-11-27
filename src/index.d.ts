import * as fs from "node:fs";
export { fs };
export { createLogger, default as log } from "./log/index.mjs";
export type {
  LoggerWithConfiguredLevels,
  RedactionOptions,
  SafeSerializedValue,
} from "./log/index.mjs";
export {
  path,
  createPathHelpers,
  pathUrl,
  getCurrentDirname,
  getCurrentFilename,
  resolvePath,
  relativePath,
  fileUrlToPath,
} from "./path/index.mjs";
export type { PathLogger, PathHelpersOptions, PathHelpers } from "./path/index.mjs";
export {
  createSnowflakeGenerator,
  generate,
  default as snowflake,
  constants,
} from "./snowflake/index.mjs";
export type { SnowflakeGeneratorOptions, SnowflakeConstants } from "./snowflake/index.mjs";
export {
  createPolicy,
  defaultPolicy,
  redactValue,
  redactHeaders,
  redactText,
  replaceLiteralSecret,
  safeSerialize,
} from "./redact/index.mjs";
export type {
  RedactionPolicy,
  SerializationOptions,
  StructuredRedactionOptions,
  TextRedactionOptions,
} from "./redact/index.mjs";
export { default as registerHandlers } from "./errors/index.mjs";
export { defaultEvents } from "./errors/index.mjs";
export { default as registerSignals } from "./signals/index.mjs";
export type {
  Logger,
  ProcessEvent,
  ProcessListener,
  ProcessLike,
  RegisterHandlersOptions,
  RegisteredHandlers,
} from "./errors/index.mjs";
export type {
  NodeSignal,
  ProcessLike as SignalsProcessLike,
  SignalsLogger,
  RegisterSignalsOptions,
  SignalsRegistration,
} from "./signals/index.mjs";
