# API Reference

Import values from `@eliware/common` or use a focused package subpath.

```js
import { createLogger, path, redactText } from "@eliware/common";
import { registerSignals } from "@eliware/common/signals";
```

## Export groups

| Group          | Main exports                                                                                                                      | Guide                                                     |
| -------------- | --------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------- |
| File system    | `fs`                                                                                                                              | [Node.js file system API](https://nodejs.org/api/fs.html) |
| Redaction      | `createPolicy`, `defaultPolicy`, `redactHeaders`, `redactText`, `redactValue`, `replaceLiteralSecret`, `safeSerialize`            | [Redaction and serialization](redaction.md)               |
| Logging        | `log`, `createLogger`                                                                                                             | [Logging](logging.md)                                     |
| Paths          | `path`, `pathUrl`, `resolvePath`, `relativePath`, `fileUrlToPath`, `getCurrentDirname`, `getCurrentFilename`, `createPathHelpers` | [Path utilities](paths.md)                                |
| Process errors | `defaultEvents`, `registerHandlers`                                                                                               | [Process error handlers](process-errors.md)               |
| Signals        | `registerSignals`                                                                                                                 | [Signal handling](signals.md)                             |
| Snowflake IDs  | `createSnowflakeGenerator`, `generate`, `snowflake`, `constants`                                                                  | [Snowflake IDs](snowflake-ids.md)                         |

The `log`, `path`, `snowflake`, `registerHandlers`, and `registerSignals` values also have default exports from their focused subpaths.

## Import paths

Use the root import for the complete API.
Use these subpaths for focused imports:

- `@eliware/common/redact`
- `@eliware/common/log`
- `@eliware/common/path`
- `@eliware/common/errors`
- `@eliware/common/signals`
- `@eliware/common/snowflake`

The package exposes native ESM entry points and TypeScript declarations.
It does not expose internal source modules as public import paths.

## TypeScript types

The root entry point exports these types:

- `Logger`, `LoggerWithConfiguredLevels`, `RedactionOptions`, and `SafeSerializedValue`.
- `PathLogger`, `PathHelpersOptions`, and `PathHelpers`.
- `ProcessEvent`, `ProcessListener`, `ProcessLike`, `RegisterHandlersOptions`, and `RegisteredHandlers`.
- `NodeSignal`, `SignalsLogger`, `SignalsProcessLike`, `RegisterSignalsOptions`, and `SignalsRegistration`.
- `RedactionPolicy`, `SerializationOptions`, `StructuredRedactionOptions`, and `TextRedactionOptions`.
- `SnowflakeGeneratorOptions` and `SnowflakeConstants`.

The focused subpaths export the type definitions for their APIs.
Read each guide for option details and return values.
