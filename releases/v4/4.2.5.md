# Ludicord 4.2.5

Ludicord 4.2.5 fixes a development startup race and expands automated coverage for shared Activity state.

## Release summary

- `ludicord dev` detects configuration and environment saves made during startup or immediately when it prints `Ready`. Those saves trigger a controlled restart that loads the new values.
- Chromium CI uses two signed test sessions in one Activity to verify room joins and leaves, shared counter updates, state recovery on rejoin, and automatic WebSocket reconnect.
- `create-ludicord-app` now scaffolds projects targeting Ludicord 4.2.5.

## Upgrade

Run `npm install ludicord@4.2.5` in an existing project, refresh its lockfile, and rebuild the Activity. For a new Activity, run `npx create-ludicord-app@4.2.5 my-activity`.

Physical mobile and two-user Discord validation remain open in the [Discord and renderer milestone](https://github.com/mrcholer/ludicord/milestone/3). The Discord Embedded App SDK still uses Zod 3. The [Zod advisory](https://github.com/advisories/GHSA-mrhx-c7xc-m3w5) lists its fix in Zod 4.
