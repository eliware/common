import normalizeOutputLimit from "../../limits/normalize/output-limit.mjs";

function prepareBoundaryInput(value, configuredLimit) {
  return {
    input: String(value ?? ""),
    maxLength: normalizeOutputLimit(configuredLimit),
  };
}

export default prepareBoundaryInput;
