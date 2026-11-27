# Troubleshooting

## Import errors

Use Node.js 26 or later and a native ESM project.
Install `@eliware/common` with npm.
Import public APIs from the package root or a documented subpath.
Do not import private files under `src/`.

## Type errors

Use declarations that match the installed package version.
Import types with the `type` modifier.
Read the [API reference](api.md) for public type names.
Run `npm install` after you change the package version in a project.

## Redaction questions

Add application-specific names through `keys` or `redactKeys`.
Supply known literal secrets through `secrets` or `replaceLiteralSecret`.
Read [Redaction and safe serialization](redaction.md) for supported patterns and limits.
Inspect output before you send it to a different system.

## Logger errors

Check the `level`, `transports`, and `format` values passed to `createLogger`.
Use `text` or `json` as the format.
Pass logger metadata as the second argument.
Read [Logging](logging.md) for logger options and serialization behavior.

## Path errors

Pass `import.meta` or a directory string to a path helper.
Pass a file URL string or `URL` object to `fileUrlToPath`.
Use a directory string as the starting directory, not as a filename.
Read [Path utilities](paths.md) for helper results.

## Process handler errors

Pass a process-like object with `on()`, `off()`, and `listeners()` methods.
Pass a logger with the methods required by the selected handler.
Call `removeHandlers()` when the registration ends.
Read [Process error handlers](process-errors.md) and [Signal handling](signals.md).

## Snowflake errors

Give each active generator a unique worker and process pair.
Keep generated IDs as decimal strings.
Check the configured epoch when the generator reports a timestamp error.
Wait for a later clock value after sequence overflow.
Read [Snowflake IDs](snowflake-ids.md) for field and clock limits.
