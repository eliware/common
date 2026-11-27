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

| Option       | Default           | Purpose                                                       |
| ------------ | ----------------- | ------------------------------------------------------------- |
| `processObj` | Node.js `process` | Supply an event source for controlled use.                    |
| `log`        | Package `log`     | Supply a logger with `error`, `warn`, and `debug`.            |
| `events`     | `defaultEvents`   | Select supported process events.                              |
| `once`       | `false`           | Remove the registration after each selected event fires once. |
| `signal`     | None              | Remove handlers when an `AbortSignal` aborts.                 |

`defaultEvents` contains `uncaughtException`, `unhandledRejection`, and `warning`.
The `events` option must be a non-empty array of supported names.
The function rejects unsupported values with an error.

## Process-like objects

Pass an object with `on()`, `off()`, and `listeners()` methods.
The object can also provide `once()` and `listeners()`.
Use this option for tests or a controlled event source.

## Registration and cleanup

Each process object can have one active registration.
Repeated calls return the active registration and ignore new options.
Pass an `AbortSignal` with `addEventListener()` and `removeEventListener()` when automatic cleanup is required.

Call `removeHandlers()` to remove the registered listeners.
The read-only `ready` property is true after handler setup ends.
The read-only `removed` property reports cleanup state.
The `removed` property stays false until cleanup removes every handler and abort listener.
If cleanup fails, call `removeHandlers()` again after the failing source can remove listeners.
If removal fails, the function throws and lets a later call retry failed cleanup.

The function returns logger and listener failures to the caller.
After an uncaught process error, apply the recovery or shutdown policy for your application.

## TypeScript

Use `ProcessEvent`, `ProcessListener`, `Logger`, `ProcessLike`, `RegisterHandlersOptions`, and `RegisteredHandlers` from the package.
Read the [API reference](api.md) for the full export list.
