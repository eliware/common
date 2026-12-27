# Release Notes

## 27.0.0 — 2026-12-27

### Changed

- Upgrade `@eliware/test` to 27.0.0 and refresh compatible dependencies.

## 26.0.0 — 2026-12-25

### Changed

- Use lowercase eliware and official project names in reader-facing prose.

## 25.0.1 — 2026-12-23

### Fixed

- Restore redaction of CLI password, token, and configured key assignments.
- Preserve unrelated longer key names when matching assignments.

## 25.0.0 — 2026-12-22

### Fixed

- Preserve text assignments with longer names that end in a sensitive key.
- Redact short JWT prefixes that cross the output limit.
- Return an empty result when a header pair cannot be read.
- Exclude non-sensitive function data properties from the array property key limit.

### Changed

- Remove the Dev deployment from the Knit workflow. Pushes and version tags request notifications without deployment.

## 24.0.0 — 2026-12-20

### Fixed

- Redact JWT prefixes that cross the text output limit.

### Changed

- Update the repository test dependency to 24.0.0.

## 23.0.0 — 2026-12-19

### Changed

- Update the repository test dependency to 23.0.0.

## 22.0.0 — 2026-12-19

### Fixed

- Keep abort listener cleanup retryable when a signal rejects removal.

### Changed

- Update the repository test dependency to 22.0.0.

## 21.0.0 — 2026-12-18

### Changed

- Update the repository test dependency to 21.0.0.

## 20.1.0 — 2026-12-17

### Changed

- Update the repository test dependency to 20.1.0.

## 20.0.0 — 2026-12-17

### Fixed

- Remove signal listeners that fire during registration.
- Hide configured literal values when text rules change part of the value.

## 19.2.0 — 2026-12-16

### Fixed

- Keep signal cleanup and setup rollback retryable when a listener throws a falsy value.
- Preserve Snowflake clock failures when a logger is set and the clock throws a non-Error value.

## 19.0.0 — 2026-12-12

### Changed

- Align the package description and keywords with its documented features.

## 18.0.0 — 2026-12-11

### Changed

- Document text redaction markers for short output limits.

## 17.0.0 — 2026-12-04

### Changed

- Upgrade `@eliware/test` to 17.0.0 and align package metadata with Convention 17.
- Clarify how structured redaction handles function-valued array properties.

### Fixed

- Keep process error cleanup retryable when listener inspection fails after removal.
- Reject signal listener registrations that return `false` and remove attempted handlers.
- Keep abort cleanup retryable when listener removal fails or setup throws.
- Redact incomplete JWT prefixes that cross the output limit when literal redaction expands output.
- Keep redaction and truncation markers readable when output limits are short.

## 16.0.0 — 2026-11-30

### Changed

- Upgrade the package and `@eliware/test` to 16.0.0, refresh dependencies, and align metadata with Convention 16.
- Accept `redact.keys` in `createLogger()`. When both key options appear, top-level `keys` controls redaction.

### Fixed

- Keep process error and signal cleanup retryable after listener removal or setup rollback fails.
- Keep recovery handles when process listener setup rollback cannot remove a handler.
- Keep abort listener recovery when setup rollback cannot remove its listener.
- Keep sensitive object getter values unread during structured redaction and safe serialization.

### Breaking changes

- Require `removeEventListener()` on AbortSignal-like values passed to `registerSignals()`.
- Reject repeated `registerSignals()` calls when their lifecycle options do not match the active registration.

## 15.2.0 — 2026-11-27

### Added

- Consolidate the Redact, Log, Path, Errors, Signals, and Snowflake libraries in `@eliware/common`.
- Export each library API from the package root and its focused subpath with public TypeScript declarations.
- Add API-specific source folders, tests, behavior specifications, and end-user guides.
- Add the error registration `ready` state and expose it as a read-only property.
- Add limits for configured literal secrets and document the supported redaction behavior.

### Changed

- Remove the six former eliware runtime packages from the package dependencies.
- Require `listeners()` on Signals process objects and verify handler removal before cleanup completes.
- Require error event sources to provide `on()`, `off()`, and `listeners()` methods.
- Require error handler abort signals to support listener removal.
- Preserve default sensitive key redaction when logger callers omit custom keys.
- Limit configured literal secrets to 100 values and 10,000 total characters.
- Require JWT separators before redacting a token at a text boundary.
- Keep TypeScript declarations aligned with runtime signal names, process objects, and cleanup state.
- Rewrite user guides for the consolidated package and document package publication details.

### Fixed

- Keep signal and error handler cleanup retryable after a removal failure.
- Preserve accurate cleanup state when abort listener removal fails.
- Remove handlers after setup or registration logging fails.
- Preserve valid header redactions when input also contains malformed pairs or duplicate names.
- Preserve readable error fields when a standard getter throws.
- Redact JWT prefixes at the bounded text scan boundary.

### Breaking changes

- Replace former package imports with `@eliware/common` or a focused subpath, then remove the former package dependencies.
- Add `@eliware/common` to application dependencies before removing the former packages.
- Provide `listeners()` on custom Signals process objects passed to `registerSignals()`.
- Provide `removeEventListener()` on AbortSignal-like values used by error handlers.
- Limit configured literal secrets to 100 values and 10,000 total characters.

### Migration

- Install `@eliware/common` in each application that used a former library package.
- Replace imports with the matching root or focused subpath exports.
- Update custom process and abort signal objects to provide the required cleanup methods.
- Read the [package migration guide](docs/package.md) and [API reference](docs/api.md) before updating application code.

## 15.0.1 — 2026-10-26

### Changed

- Set the Common package version and each eliware runtime dependency to 15.0.1.
- Set the eliware test dependency to 15.0.1.
- Refresh the lockfile with the latest compatible transitive dependencies.

## 15.0.0 — 2026-10-21

### Changed

- Upgrade all eliware runtime and test dependencies to major version 15.
- Align package metadata and repository specifications with Convention 15.
- Export each dependency API from its package. Export `safeSerialize` and other Redact APIs directly from `@eliware/redact`.
- Restore Log types after `@eliware/log` fixed its public declarations. Remove the internal Log wrapper.
- Update the guides to describe the version 15 APIs and types.

### Added

- Check every runtime dependency export against the Common package entry point.
- Check all retained public types in a strict packed-package consumer.

### Breaking changes

- Require major version 15 of the eliware runtime dependencies.

## 14.0.0 — 2026-10-21

### Added

- Re-exported the complete runtime APIs and public types from the eliware errors, log, path, redact, signals, and snowflake packages.
- Added `createPathHelpers` with structured operation records and added type parity checks for dependency APIs.

### Changed

- Upgraded the package and its eliware runtime and test dependencies to major version 14.
- Aligned package metadata, specifications, CI, npm publication, and Knit workflows with convention version 14.
- Expanded and corrected the API, setup, usage, package, and troubleshooting guides.
- Simplified `README.md` and `AGENTS.md` while keeping the content required by repository conventions.
- Removed invalid Log type aliases from Common and kept Common's valid public types available.
- Added a strict packed-consumer check for Common's retained public types.

### Breaking changes

- Require major version 14 of the eliware runtime dependencies.

## 12.0.1 — 2026-10-12

### Added

- Added `@eliware/redact` APIs and TypeScript option types.

## 12.0.0 — 2026-10-12

### Added

- Added Snowflake ID exports, constants, and TypeScript types.
- Added user docs for APIs, package contents, setup, and troubleshooting.

### Changed

- Updated the eliware runtime dependencies to major version 12.
- Moved the public runtime and declaration entry points into `src/`.

### Breaking changes

- Removed the root-level `index.mjs` and `index.d.ts` files. Import from `@eliware/common`.
- Require major version 12 of the eliware runtime dependencies.

## 2.0.0 — 2026-08-25

### Changed

- Modernized the package for the shared eliware conventions and Node.js `>=26`.
- Replaced direct Jest tooling with `@eliware/test`, with enforced 100×4 coverage and shared linting.
- Updated CI for Ubuntu and Windows validation on `main`, pull requests, and `v*` tags, with gated publishing.
- Updated package metadata, documentation, and dependency checks.

### Breaking changes

- Required Node.js `>=26`.
- Replaced direct Jest and Oxlint project tooling with the shared `@eliware/test` harness.
