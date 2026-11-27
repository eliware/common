import applyConfiguredTextRedactions from "./configured/text-redactions.mjs";
import builtInRules from "../rules/built-in.mjs";
import redactKeyMaterial from "../rules/redact/key/material.mjs";

function createTextRedactor(options) {
  return (input, secrets, processingLimit) => {
    let output = redactKeyMaterial(input);
    for (const rule of builtInRules) output = rule(output);
    return applyConfiguredTextRedactions(output, {
      ...options,
      secrets,
      maxOutputLength: processingLimit,
    });
  };
}

export default createTextRedactor;
