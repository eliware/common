# Logging

Use the default `log` object for shared logging.
Call `createLogger(options)` when an application needs separate settings or transports.

```js
import { createLogger } from "@eliware/common";

const logger = createLogger({
  level: "info",
  format: "json",
  timestamp: true,
  keys: ["sessionId"],
});

logger.info("Request completed", { requestId: "demo", sessionId: "private-value" });
```

The root package and `@eliware/common/log` subpath export the logger APIs.

## Configure a logger

| Option        | Default                  | Purpose                                          |
| ------------- | ------------------------ | ------------------------------------------------ |
| `level`       | `info`                   | Set the minimum Winston level.                   |
| `transports`  | Console transport        | Set Winston output transports.                   |
| `format`      | `text`                   | Select `text` or `json` output.                  |
| `timestamp`   | `false`                  | Add timestamps to JSON output.                   |
| `keys`        | Standard sensitive names | Set property names for redaction.                |
| `redact.keys` | None                     | Set property names in a nested redaction object. |

The logger uses Winston levels: `error`, `warn`, `info`, `http`, `verbose`, `debug`, and `silly`.
Winston filters records with a lower level than the configured level.
The default `log` object uses the default `info` level.

Logger methods accept a message and optional metadata.
Primitive and array metadata values appear under the `value` field.
Use `logger.child(context)` to add shared context to a child logger.

## Redact and serialize metadata

The logger redacts standard sensitive keys when `keys` is omitted.
When callers set `keys` or `redact.keys`, those names replace the standard sensitive keys.
The top-level `keys` option takes precedence when both options appear.
The logger serializes metadata defensively.
Use `safeSerialize(value, options)` when an application requires a bounded representation before logging.
The function does not call `toJSON`.

```js
import { createLogger, safeSerialize } from "@eliware/common";

const logger = createLogger({ format: "json", keys: ["sessionId"] });
const metadata = safeSerialize({ sessionId: "private-value", count: 2n });

logger.info("Job completed", metadata);
```

`safeSerialize` accepts `keys`, `redactKeys`, `marker`, `circularMarker`, `maxDepth`, `maxKeys`, `maxArray`, and `maxString`.
It marks cycles, truncated values, BigInts, and special values.
Read [Redaction and safe serialization](redaction.md) for exact limits.

Redaction can miss unknown secrets.
Use it as one layer in safe logging, then check output before you share it.

## Use logging with other APIs

Signals, path helpers, and Snowflake generators accept custom logger shapes.
Read [Path utilities](paths.md), [Signal handling](signals.md), and [Snowflake IDs](snowflake-ids.md) for required methods.
