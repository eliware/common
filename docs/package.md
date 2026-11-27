# Package Contents and Migration

`@eliware/common` combines filesystem, redaction, logging, path, process error, signal, and Snowflake APIs in one installable package.

## Requirements

Use Node.js 26 or later. Use a native ESM project.

```text
npm install @eliware/common
```

## Public entry points

Import from `@eliware/common` for the complete API.
Use focused subpaths when an application needs only one area.

| Subpath                     | Library area                     |
| --------------------------- | -------------------------------- |
| `@eliware/common/redact`    | Redaction and safe serialization |
| `@eliware/common/log`       | Logging                          |
| `@eliware/common/path`      | Path utilities                   |
| `@eliware/common/errors`    | Process error handlers           |
| `@eliware/common/signals`   | Signal handling                  |
| `@eliware/common/snowflake` | Snowflake IDs                    |

The package exposes native ESM entry points and TypeScript declarations.
It does not expose CommonJS entry points or private source files.

## Runtime dependencies

The package uses Winston for logger transports and output.
The package includes the Node.js type declarations required by its TypeScript API.
It no longer requires the six former Eliware runtime packages.

## Move from the former packages

Replace imports from former package names with `@eliware/common` or a focused subpath.
For example, import `createLogger` from `@eliware/common/log` and `redactText` from `@eliware/common/redact`.
Both imports resolve to implementations that the root package also exports.

Update dependency declarations in your application before you remove former packages.
Read the [API reference](api.md) and each guide before you change imports.

## Published files

The package includes `src/`, `docs/`, `examples/`, and `specs/`.
It also includes the package readme, license, and release notes.
The package excludes its tests, workflow files, and lockfile.

## Version and publication

Use a numeric `MAJOR.MINOR.PATCH` package version.
The npm workflow validates the package before publication.
It publishes only when a version tag matches the package version.
The workflow publishes with npm provenance.
Follow the current Operations release procedures before publication.

Read the [release notes](../RELEASE_NOTES.md) for version changes.
