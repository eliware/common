# Setup and Usage

## Requirements

Use Node.js 26 or later. Use a project that supports native ECMAScript modules.

## Install the package

Install `@eliware/common` from npm.

```text
npm install @eliware/common
```

## Import the APIs

Import APIs from the package root when an application uses multiple library areas.

```js
import {
  createLogger,
  createSnowflakeGenerator,
  fs,
  path,
  redactText,
  registerHandlers,
  registerSignals,
} from "@eliware/common";

const configFile = path(import.meta, "config.json");
const createId = createSnowflakeGenerator({ workerId: 1, processId: 4 });
const logger = createLogger({ format: "json", keys: ["sessionId"] });
const cleanMessage = redactText("token=example-token");

logger.info("Reading configuration", { configFile, id: createId(), cleanMessage });
const handlers = registerHandlers();
const shutdown = registerSignals({
  shutdownHook: () => handlers.removeHandlers(),
});

console.log(fs.existsSync(configFile), shutdown.removed);
```

The example demonstrates the available APIs. Use cleanup callbacks that match the lifetime of your application.

## Read a file

Use the `fs` export as the Node.js file system module.

```js
import { fs } from "@eliware/common";

const text = await fs.promises.readFile("./config.json", "utf8");
const config = JSON.parse(text);
```

Read the [Node.js file system guide](https://nodejs.org/api/fs.html) for methods, options, and errors.

## Use a focused import

Import a library area directly when an application uses one area by itself.

```js
import { redactText, redactValue } from "@eliware/common/redact";
import { createLogger, log } from "@eliware/common/log";
import { createSnowflakeGenerator } from "@eliware/common/snowflake";
```

The package also provides `/path`, `/errors`, and `/signals` subpaths.
All subpaths use the same implementation as the root exports.

## Keep identifiers as strings

Keep Snowflake IDs as decimal strings in JavaScript and JSON.
Convert an ID to `BigInt` only when exact integer math is required.
Read [Snowflake IDs](snowflake-ids.md) for identity and timestamp limits.

## Read TypeScript types

Import public types with a `type` modifier.

```ts
import { createSnowflakeGenerator, registerSignals } from "@eliware/common";
import type { RegisterSignalsOptions, SnowflakeGeneratorOptions } from "@eliware/common";

const generatorOptions: SnowflakeGeneratorOptions = { workerId: 3, processId: 7 };
const signalOptions: RegisterSignalsOptions = { exit: false };
const createId = createSnowflakeGenerator(generatorOptions);
const registration = registerSignals(signalOptions);

console.log(createId());
registration.removeHandlers();
```

Read the [API reference](api.md) for exported values and types.
