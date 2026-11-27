# AGENTS.md

## Project

Eliware maintains `@eliware/common`, a shared native ESM package for Node.js utilities.

## Scope and boundaries

Keep repository requirements in `specs/directives.yaml` and library behavior in the matching specifications under `specs/`.

## Layout

Use `README.md`, `docs/README.md`, and `specs/README.md` to find maintained files.

## Development

Keep each source and test module focused on one responsibility. Keep public documentation aligned with maintained behavior.

## Validation

Use Node.js 26 or later and native ESM for maintained JavaScript modules.
Run `npm test` for aggregate validation.
Run `npm run lint` for lint checks.
Run `npm run audit` for dependency checks.

Run `npm run format` to format files.
Run `npm run format:check` to check formatting.
Run `npm run typecheck` to check TypeScript declarations.

## Security

Keep credentials, secret values, private data, and runtime state out of Git.

## Changes

Describe each user-visible change in `RELEASE_NOTES.md`.
Keep release notes accurate.

## Library

Run focused tests first during development.
Run one test file with `npm test -- tests/path/to/example.test.mjs`.
Run multiple test files with `npm test -- tests/path/to/first.test.mjs tests/path/to/second.test.mjs`.
Prevent repeated full-suite runs during development.
Run the full `npm test` suite for final validation before a commit, milestone, or release.

## npm publication

Run `npm run pack` to check package contents.
Follow Operations release procedures before publication.
