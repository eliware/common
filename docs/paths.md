# Path Utilities

Use path helpers to build filesystem paths and file URLs from an ESM module location.
The helpers use native Node.js path behavior and do not read or write files.

```js
import { fileUrlToPath, path, pathUrl, relativePath, resolvePath } from "@eliware/common";

const file = path(import.meta, "data", "input.json");
const absolute = resolvePath(import.meta, "data", "input.json");
const relative = relativePath(import.meta, "data", "input.json");
const url = pathUrl(import.meta, "data", "input.json");
const localFile = fileUrlToPath(url);
```

The root package and `@eliware/common/path` subpath export these APIs.

## Select a helper

| Function                               | Result                                                                       |
| -------------------------------------- | ---------------------------------------------------------------------------- |
| `getCurrentFilename(input)`            | Return a filename from `import.meta` or return a directory string unchanged. |
| `getCurrentDirname(input, dirnameFn?)` | Return a module directory or apply `dirnameFn` to a filename.                |
| `path(input, ...segments)`             | Join segments to the module directory.                                       |
| `resolvePath(input, ...segments)`      | Resolve segments from the module directory.                                  |
| `relativePath(input, ...segments)`     | Return a relative path from the module directory.                            |
| `pathUrl(input, ...segments)`          | Return a file URL string for a joined path.                                  |
| `fileUrlToPath(url)`                   | Convert a file URL string or `URL` object to a filesystem path.              |

Pass `import.meta` or a directory string as `input`.
A string always means a directory path.
The helpers use that string only as a directory path.
Pass `dirnameFn` only with `import.meta` input.

## Add operation logging

Call `createPathHelpers({ logger })` to create helpers that report operations.
The logger must provide a `log(record)` method.
The default logger is the package `log` object.

```js
import { createPathHelpers } from "@eliware/common";

const records = [];
const helpers = createPathHelpers({ logger: { log: (record) => records.push(record) } });
const file = helpers.path(import.meta, "data", "input.json");
```

Each completed call writes a `debug` record with the operation and result type.
Each failed call writes an `error` record, then rethrows the same error.
The default logger filters debug records at its `info` level.

## Input errors

Pass a valid `import.meta` object or a directory string.
Pass a file URL to `fileUrlToPath`.
The helpers normalize parent segments using native Node.js path rules.
They do not access the filesystem.
