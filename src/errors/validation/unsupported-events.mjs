import { defaultEvents } from "../constants.mjs";

function validateSupportedEvents(events) {
  const unsupported = events.filter((event) => !defaultEvents.includes(event));
  if (unsupported.length === events.length)
    throw new RangeError("events must include at least one supported process event");
  if (unsupported.length)
    throw new RangeError(`Unsupported process event(s): ${unsupported.join(", ")}`);
}

export default validateSupportedEvents;
