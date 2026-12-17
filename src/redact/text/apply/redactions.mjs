import applyConfiguredTextRedactions from "./configured/text-redactions.mjs";
import applyBuiltInTextRedactions from "../rules/apply.mjs";
import replaceLiteralSecrets from "../replace-literal/secrets.mjs";
import limitOutput from "../limit-output.mjs";

function createTextRedactor(options) {
  return (input, secrets, processingLimit) => {
    const output = applyBuiltInTextRedactions(input);
    const configured = {
      ...options,
      secrets,
      maxOutputLength: processingLimit,
    };
    const result = applyConfiguredTextRedactions(output, configured);
    const marker = options.marker ?? "[REDACTED]";
    const masked = replaceLiteralSecrets(input, secrets, marker);
    if (masked !== input) {
      const alternate = applyConfiguredTextRedactions(
        applyBuiltInTextRedactions(masked),
        configured,
      );
      if (alternate !== result) return limitOutput(marker, processingLimit);
    }
    return result;
  };
}

export default createTextRedactor;
