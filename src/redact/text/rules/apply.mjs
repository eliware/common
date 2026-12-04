import builtInRules from "./built-in.mjs";
import redactKeyMaterial from "./redact/key/material.mjs";

function applyBuiltInTextRedactions(value) {
  let output = redactKeyMaterial(value);
  for (const rule of builtInRules) output = rule(output);
  return output;
}

export default applyBuiltInTextRedactions;
