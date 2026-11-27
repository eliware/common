import createTextRedactor from "./apply/redactions.mjs";
import processBoundaryRedaction from "./boundary/process.mjs";

function redactText(value, options = {}) {
  return processBoundaryRedaction(value, options, createTextRedactor(options));
}

export default redactText;
