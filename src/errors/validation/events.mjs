import { defaultEvents } from "../constants.mjs";
import validateSupportedEvents from "./unsupported-events.mjs";

function normalizeEvents(events) {
  if (events === undefined) return defaultEvents;
  if (!Array.isArray(events)) throw new TypeError("events must be an array");
  const requested = [...new Set(events)];
  if (!requested.length)
    throw new RangeError("events must include at least one supported process event");
  validateSupportedEvents(requested);
  return requested;
}

export default normalizeEvents;
