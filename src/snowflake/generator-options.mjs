import { DEFAULT_EPOCH, MAX_TIMESTAMP } from "./constants.mjs";
import __methods from "./validation.mjs";
const { validateIdentity } = __methods;
import validateGeneratorLogger from "./logger-validation.mjs";

const defaultNow = () => Date.now();

function validateGeneratorOptions({
  epoch = DEFAULT_EPOCH,
  workerId = 0,
  processId = process.pid % 32,
  now = defaultNow,
  logger,
} = {}) {
  if (typeof epoch === "number" && !Number.isSafeInteger(epoch))
    throw new RangeError("epoch must be between 0 and the timestamp limit");
  const baseEpoch = BigInt(epoch);
  if (baseEpoch < 0n || baseEpoch > MAX_TIMESTAMP)
    throw new RangeError("epoch must be between 0 and the timestamp limit");
  const identity = validateIdentity(workerId, processId);
  if (typeof now !== "function") throw new TypeError("clock source must be a function");
  validateGeneratorLogger(logger);

  return { baseEpoch, ...identity, now, logger };
}

export default validateGeneratorOptions;
