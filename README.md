# [![eliware.org](https://eliware.org/logos/brand.png)](https://discord.gg/M6aTR9eTwN)

## @eliware/common [![npm](https://img.shields.io/npm/v/@eliware/common)](https://www.npmjs.com/package/@eliware/common) [![License](https://img.shields.io/github/license/eliware/common)](https://github.com/eliware/common/blob/main/LICENSE) [![CI](https://github.com/eliware/common/actions/workflows/ci.yaml/badge.svg)](https://github.com/eliware/common/actions/workflows/ci.yaml)

Shared native ESM utilities for filesystem access, redaction, logging, paths, process errors, signals, and Snowflake IDs.

## Table of Contents

- [Features](#features)
- [Requirements](#requirements)
- [Setup](#setup)
- [Usage](#usage)
- [Development](#development)
- [Testing](#testing)
- [Troubleshooting](#troubleshooting)
- [Security](#security)
- [API](#api)
- [Packaging](#packaging)
- [Examples](#examples)
- [Support](#support)
- [Links](#links)
- [License](#license)

## Features

This package provides filesystem, redaction, logging, path, process error, signal, and Snowflake ID APIs.

## Requirements

Use Node.js 26 or later and a project that supports native ECMAScript modules.

## Setup

Install the package with npm.

```text
npm install @eliware/common
```

## Usage

Import APIs from `@eliware/common` or one of its focused subpaths. Read the [user documentation](docs/README.md) to find an API and learn its behavior.
Read the [release notes](RELEASE_NOTES.md) for version changes.

## Development

Read [repository requirements](specs/README.md) before changing maintained files.

## Testing

Run `npm test` for aggregate tests, lint, format, dependency, and package checks.
Run `npm run typecheck` to check TypeScript declarations.

## Troubleshooting

Use the [troubleshooting guide](docs/troubleshooting.md) to resolve common import, type, API, and runtime issues.

## Security

Read the [redaction guide](docs/redaction.md) before logging data that may contain secrets.

## API

Read the [API reference](docs/api.md) for exports and the [usage guide](docs/usage.md) for examples.

## Packaging

Read the [package guide](docs/package.md) for public entry points, included files, migration notes, and publication details.

## Examples

Browse the [examples index](examples/README.md) for runnable native ESM examples.

## Support

For help, questions, or to chat with the author and community, visit:

[![Discord](https://eliware.org/logos/discord_96.png)](https://discord.gg/M6aTR9eTwN)[![eliware.org](https://eliware.org/logos/eliware_96.png)](https://discord.gg/M6aTR9eTwN)

**[eliware.org on Discord](https://discord.gg/M6aTR9eTwN)**

## Links

- [Home Page](https://eliware.org)
- [GitHub Org](https://github.com/eliware)
- [GitHub Repo](https://github.com/eliware/common)
- [Bug Reports](https://github.com/eliware/common/issues)
- [npm](https://www.npmjs.com/package/@eliware/common)
- [Discord](https://discord.gg/M6aTR9eTwN)

## License

[MIT © Eliware](LICENSE)
