import redactAuthorization from "./redact/authorization.mjs";
import redactJwt from "./redact/jwt.mjs";
import redactKeyMaterial from "./redact/key/material.mjs";
import redactKeyValues from "./redact/key/values.mjs";
import redactProviderToken from "./redact/provider-token.mjs";

const builtInRules = [
  redactKeyMaterial,
  redactAuthorization,
  redactKeyValues,
  redactProviderToken,
  redactJwt,
];

export default builtInRules;
