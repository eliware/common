# Process Error Handlers

Call `registerHandlers(options)` to listen for errors that escape application handlers, unhandled promise rejections, or warnings.
The function preserves unrelated listeners on the process-like object.
It does not stop the application or start it again.

```js
import { registerHandlers } from "@eliware/common";

const handlers = registerHandlers({ events: ["warning"] });

// Remove handlers during application cleanup.
handlers.removeHandlers();
```

The root package and `@eliware/common/errors` subpath export this API.

## Options

| Option       | Default           | Purpose                                                         |
| ------------ | ----------------- | --------------------------------------------------------------- |
| `processObj` | Node.js `process` | Supply an event source for controlled use.                      |
| `log`        | Package `log`     | Supply a logger with `error`, `warn`, and `debug`.              |
| `events`     | `defaultEvents`   | Select supported process events.                                |
| `once`       | `false`           | Process each selected event one time, then remove all handlers. |
| `signal`     | None              | Remove handlers when an `AbortSignal` aborts.                   |

`defaultEvents` contains `uncaughtException`, `unhandledRejection`, and `warning`.
The `events` option must be a non-empty array of supported names.
The function rejects unsupported values with an error.

Warnings use the logger's `warn()` method.
Unhandled rejections and uncaught exceptions use `error()`.
The handlers log value types and fixed error labels without forwarding raw event values.

## Process-like objects

Pass an object with `on()`, `off()`, and `listeners()` methods.
The `once()` method is optional.
When `once` is true, the package uses `once()` when the object provides it.
If it lacks `once()`, the package uses `on()` and ignores later calls for events that fired.
Use this option for tests or a controlled event source.

## Registration and cleanup

Each process object can have one active registration.
Repeated calls return that registration and ignore new options.
Pass an `AbortSignal` with `addEventListener()` and `removeEventListener()` when automatic cleanup is required.

Call `removeHandlers()` to remove the registered listeners.
The read-only `ready` property is true after handler setup ends.
The read-only `removed` property reports cleanup state.
The `removed` property stays false until cleanup removes every handler and abort listener.
If removal fails, the function throws and lets a later call retry failed cleanup.

If a signal returns `false` from `removeEventListener()`, cleanup reports failure.
If setup cleanup fails, the thrown error includes `registration.removeHandlers()` for retry.

The function returns logger and listener failures to the caller.
After an uncaught process error, apply the recovery or shutdown policy for your application.

## TypeScript

Use `ProcessEvent`, `ProcessListener`, `Logger`, `ProcessLike`, `RegisterHandlersOptions`, and `RegisteredHandlers` from the package.
Read the [API reference](api.md) for the full export list.
