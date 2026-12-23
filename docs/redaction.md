# Redaction and Safe Serialization

Use redaction APIs to lower accidental disclosure in logs and diagnostics.
They provide best-effort filtering. They do not prove that a value is safe to share.

## Select an API

| Function                                       | Use                                                                     |
| ---------------------------------------------- | ----------------------------------------------------------------------- |
| `createPolicy(options)`                        | Build a policy for repeated use with custom sensitive names or markers. |
| `redactValue(value, options)`                  | Copy an object or array and replace sensitive values.                   |
| `redactHeaders(headers, options)`              | Replace sensitive values in common header input shapes.                 |
| `redactText(value, options)`                   | Filter known credential patterns and configured text values.            |
| `replaceLiteralSecret(value, secret, marker?)` | Replace exact occurrences of one supplied secret.                       |
| `safeSerialize(value, options)`                | Create a bounded representation for logs and diagnostics.               |

The root package and the `@eliware/common/redact` subpath export these functions.

## Set sensitive names

The default policy checks these names without regard to letter case:

```text
token, accesstoken, authtoken, authorization, cookie, set-cookie,
proxy-authorization, password, passwd, secret, clientsecret, apikey,
api-key, accesskey, privatekey, passphrase, credential, webhook,
signature, tlskey, tlscert
```

Pass `keys` or `redactKeys` to replace the default names.
Include `defaultPolicy.keys` when you want to add names.

```js
import { createPolicy, defaultPolicy, redactValue } from "@eliware/common";

const policy = createPolicy({
  keys: [...defaultPolicy.keys, "sessionId"],
  marker: "[HIDDEN]",
});

const clean = redactValue({ sessionId: "example", status: 200 }, policy);
```

The policy uses `[REDACTED]` as its default marker.
The `circularMarker` option applies to cycles in `redactValue`.

## Redact structured values

`redactValue` returns a copy and leaves the input unchanged.
It checks property names and does not inspect text inside ordinary string values.
It supports objects, arrays, `Error` values, cycles, accessors, and hostile objects.

The traversal defaults to depth 20, 1,000 keys, and 1,000 array items.
Set `maxDepth`, `maxKeys`, and `maxArray` to change those limits.
Finite fractional limits are floored. Negative limits become zero.
Non-finite limits use their defaults.

The function replaces cycles with `[CIRCULAR]` by default.
It marks omitted object properties with `__truncated` and omitted array entries with `[TRUNCATED]`.
It chooses a numeric suffix when an object has a `__truncated` property.
It does not read values for sensitive object properties or array entries.
When it copies array properties, it omits non-sensitive function-valued properties.
The function does not read accessors after it reaches the key limit.

## Redact headers

`redactHeaders` accepts a plain object, an array of name-value pairs, or an object with `entries()`.
Header names match without regard to case.

- Plain objects keep their header names and replace sensitive values.
- Pair arrays keep duplicate names and return an array.
- `entries()` inputs return lowercase names. The last value wins unless an earlier value was redacted.
- Malformed pairs are skipped while valid pairs remain.
- An unreadable header pair returns an empty array or an empty object for an `entries()` input.
- An unreadable iterator returns an empty array.

## Redact text

`redactText` checks authorization and bearer values, credential assignments, query values, provider tokens, JWT-like strings, and key blocks.
The function also checks names supplied through `keys` and literal values supplied through `secrets`.
Assignment matching uses complete key names. A key suffix inside a longer name does not match.
The function also redacts CLI assignments with two leading hyphens.

```js
import { redactText, replaceLiteralSecret } from "@eliware/common";

const message = redactText("sessionId=example-value", {
  keys: ["sessionId"],
  marker: "[HIDDEN]",
});
const clean = replaceLiteralSecret("token=example-secret", "example-secret");
const command = redactText("deploy --password=example-secret");
```

The command example returns `deploy --password=[REDACTED]`.
Literal matching is exact and case-sensitive.
If text rules change part of a configured literal, the function can return only the redaction marker.
Pass no more than 100 literal secrets with 10,000 characters total.
The function throws a `RangeError` when the secret limits are exceeded.

The default output limit is 10,000 characters.
Set `maxOutputLength` to change it.
The function returns no more than this limit.

It checks for configured secrets and JWT prefixes that cross the output limit.
It uses `[TRUNCATED]` when that marker fits.
Limits from 1 to 10 use `…`.
A zero limit returns an empty string.

When a JWT-like value crosses the output limit, the function uses `[REDACTED][TRUNCATED]` for limits of 21 characters or more.
It uses `[REDACTED]…` for limits from 11 to 20 and `[R]…` for limits from 4 to 10.
It uses `…` for limits from 1 to 3 and returns an empty string for a zero limit.

## Serialize values safely

`safeSerialize` does not call `toJSON`.
It returns JSON-safe data for common values and text labels for special values.
The defaults limit depth to 20, keys to 1,000, array items to 1,000, and strings to 10,000 characters.

The serializer maps `undefined`, functions, symbols, BigInts, buffers, and cycles to bounded labels.
It omits enumerable symbol keys and custom array properties.
It preserves sparse array holes and own `__proto__` data without changing output prototypes.
Errors include bounded `name`, `message`, `stack`, and custom properties.

The output has no single total character limit.
Traversal limits do not replace secrecy rules.
Inspect output before sending it to a different system.

## Limits

Redaction can miss unknown formats and can mark harmless text.
Add application-specific names and literal values when known.
Use access controls, encryption, and retention rules for data protection.
