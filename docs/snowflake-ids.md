# Snowflake IDs

Call `createSnowflakeGenerator(options)` to make a generator.
Each generated ID is a decimal string.
Keep it as a string in JavaScript and JSON.

```js
import { createSnowflakeGenerator } from "@eliware/common";

const createId = createSnowflakeGenerator({ workerId: 3, processId: 7 });
const id = createId();

console.log(id);
```

The root package and `@eliware/common/snowflake` subpath export this API.

## Options

| Option      | Default            | Purpose                                        |
| ----------- | ------------------ | ---------------------------------------------- |
| `epoch`     | `365662380000n`    | Set the base Unix time in milliseconds.        |
| `workerId`  | `0`                | Set a worker value from 0 through 31.          |
| `processId` | `process.pid % 32` | Set a process value from 0 through 31.         |
| `now`       | `Date.now`         | Supply a clock that returns Unix milliseconds. |
| `logger`    | None               | Record safe generator events.                  |

Pass a safe integer or `bigint` for the epoch and identity values.
The `now` function must return Unix milliseconds as a safe integer or `bigint`.
Set an epoch from zero through `(1n << 42n) - 1n`.
Give every active generator a unique worker and process pair.
The default process value can repeat across hosts.

## ID layout

Each ID stores a 42-bit elapsed timestamp, a 5-bit worker value, a 5-bit process value, and a 12-bit sequence.
The package combines the fields as follows:

```text
((time - epoch) << 22) | (workerId << 17) | (processId << 12) | sequence
```

Use the same epoch when you decode an ID.
Convert the decimal string to `BigInt` before reading its fields.

```js
const value = BigInt(id);
const elapsed = value >> 22n;
const timestamp = new Date(Number(elapsed + 365662380000n));
```

The package does not provide a decoder.
An ID exposes generation time and identity fields, so it is not a secret or access token.

## Clock behavior and limits

The first clock value must be at or after the epoch.
If the clock later returns an earlier timestamp, the generator uses its last timestamp and advances the sequence.
Each generator can create 4,096 IDs at one millisecond.
The generator throws `RangeError` when the sequence or timestamp limit fails.
Retry sequence overflow after the clock advances.

## Logging

Pass a logger with `error`, `warn`, `info`, and `debug` methods.
The generator logs creation, generated timestamps, clock rollback, and error types.
It does not include generated IDs, credentials, or error messages in those records.

## Shared generator exports

`generate`, `snowflake`, and the default export use one shared generator.
Call `createSnowflakeGenerator()` for a separate epoch, clock, or identity.
The frozen `constants` export contains `epoch`, `sequenceBits`, `processBits`, and `workerBits` values.

## TypeScript

Use `SnowflakeGeneratorOptions`, `SnowflakeConstants`, and `LoggerWithConfiguredLevels` from the package.
