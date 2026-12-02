# Ludicord 4.2.4

Ludicord 4.2.4 fixes Activity query timeout reporting, improves CLI project discovery, and raises compatible dependency versions.

## Release summary

- Activity queries report a timeout during retry backoff, keep cached data, and recover on a successful refetch.
- The CLI discovers config-free projects with nested Activity pages and shares production setup warnings with the server.
- Dependency updates cover the development compiler, WebSocket runtime, and lint tooling. Chromium CI checks production launch, WebSocket reconnect, and Phaser and Three.js Fast Refresh and cleanup.

## Upgrade

Install `ludicord@4.2.4`, refresh your lockfile to pick up compatible transitive updates, and rebuild your Activity. For npm projects with an existing lockfile, run `npm update cross-spawn body-parser proxy-addr qs` after upgrading. See the [CLI reference](https://ludicord.extra.codes/docs/cli) and [native renderer guide](https://ludicord.extra.codes/docs/engine-compatibility).

Live mobile and two-user Discord validation remains open. The Discord Embedded App SDK still requires Zod 3, and the [Zod advisory](https://github.com/advisories/GHSA-mrhx-c7xc-m3w5) lists its fix in Zod 4.
