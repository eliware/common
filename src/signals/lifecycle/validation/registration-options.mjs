import logger from "../../../log/index.mjs";
import { defaultSignals } from "../defaults.mjs";
import validateLogger from "./logger.mjs";
import normalizeSignals from "./signals.mjs";
import validateOptions from "./options.mjs";
import validateLifecycleOptions from "./lifecycle-options.mjs";

function validateRegistrationOptions(options = {}) {
  if (options === null || typeof options !== "object") {
    throw new TypeError("options must be an object");
  }
  const {
    processObj = process,
    log = logger,
    signals,
    shutdownHook,
    exitCode = 0,
    exit = true,
    signal,
  } = options;
  validateOptions({ processObj, shutdownHook, signal });
  validateLifecycleOptions({ exit, exitCode });
  validateLogger(log);
  return {
    options,
    processObj,
    log,
    signals: normalizeSignals(signals, defaultSignals),
    shutdownHook,
    exitCode,
    exit,
    signal,
  };
}

export default validateRegistrationOptions;
