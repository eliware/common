# Signal Handling and Shutdown

Call `registerSignals(options)` to run cleanup after process signals or `beforeExit`.
The default signals are `SIGTERM`, `SIGINT`, and `SIGHUP`.

```js
import { registerSignals } from "@eliware/common";

const registration = registerSignals({
  shutdownHook: async (label) => {
    await closeConnections(label);
  },
});
```

The root package and `@eliware/common/signals` subpath export this API.

## Options

| Option         | Default                       | Purpose                                                                 |
| -------------- | ----------------------------- | ----------------------------------------------------------------------- |
| `processObj`   | Node.js `process`             | Supply an event source with `on()`, `off()`, and `listeners()` methods. |
| `log`          | Package `log`                 | Supply a logger with `debug`, `warn`, and `error`.                      |
| `signals`      | `SIGTERM`, `SIGINT`, `SIGHUP` | Select signal names.                                                    |
| `shutdownHook` | None                          | Add synchronous or asynchronous cleanup.                                |
| `exitCode`     | `0`                           | Set the process exit code after a signal.                               |
| `exit`         | `true`                        | Allow or prevent process exit after signal cleanup.                     |
| `signal`       | None                          | Remove or disable handlers when an `AbortSignal` aborts.                |

Pass an empty `signals` array to disable signal listeners.
The package also registers `beforeExit` cleanup.
It removes duplicate signal names while keeping their first order.
If listener setup fails, the package tries to remove listeners from that setup.
If `processObj.on()` fails and rollback cannot remove a handler, the error includes `registration.removeHandlers()` for retry.
For an aborted signal, the function returns a removed registration.

## Cleanup order

The package runs cleanup functions in registration order and waits for each function.
It continues after a cleanup function fails and logs a fixed error notice.
The notice omits the failed value, stack, and custom error fields.
The package also continues if its logger throws during cleanup.

The first shutdown request sets the label for all cleanup functions.
Later requests use the first shutdown promise.
Calls from inside a running cleanup function resolve immediately.
Only configured signal events trigger process exit.
Manual calls to `shutdown(label?)` do not trigger exit.

Node.js does not wait for asynchronous cleanup in its `exit` event.
The package uses `beforeExit` and keeps the event loop active while cleanup runs.
Keep cleanup tasks short so shutdown can complete promptly.

## Repeated registration and cleanup

Each process object can have one active registration.
Call `registerSignals()` again with a `shutdownHook` to add cleanup before shutdown starts.
Keep lifecycle options the same across repeated calls.
Remove the active registration before you use different lifecycle options.

The registration provides `shutdown(label?)`, `getShuttingDown()`, `removeHandlers()`, and read-only `removed` members.
The `removed` property stays false until cleanup removes every listener.
The package checks `listeners()` after each `off()` call to confirm that the handler is gone.
If cleanup fails, call `removeHandlers()` again after the failing source can remove listeners.
Set `exit: false` when the application controls process exit.

## TypeScript

Use `NodeSignal`, `SignalsLogger`, `SignalsProcessLike`, `RegisterSignalsOptions`, and `SignalsRegistration` from the package.
