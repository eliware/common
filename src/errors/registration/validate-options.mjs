import normalizeEvents from "../validation/events.mjs";
import validateProcessObject from "../validation/process-object.mjs";
import validateLogger from "../validation/logger.mjs";
import validateSignal from "../validation/signal.mjs";

function validateRegistrationOptions({ processObj, log, events, signal }) {
  const selected = normalizeEvents(events);
  const remove = validateProcessObject(processObj);
  validateLogger(log);
  validateSignal(signal);
  return { selected, remove };
}

export default validateRegistrationOptions;
