import redactValue from "../../structured/redact/value.mjs";
import inspectHeaderInput from "../inspect-header-input.mjs";
import redactEntries from "./entries.mjs";

function redactHeaders(headers, options = {}) {
  const input = inspectHeaderInput(headers);
  if (input.type === "object") return redactValue(input.value, options);
  if (input.failed) return [];
  return redactEntries(input.entries, input.type, options);
}

export default redactHeaders;
