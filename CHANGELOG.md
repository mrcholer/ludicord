# Release history

## 4.3.1 — December 26, 2026

## Live component inspector

Open Developer Tools, choose Components, then point at an element and click to pin it. Inspect its size and available React component names while editing the Activity. Press Escape to return to the Activity. The inspector runs only in development.

## Release stability

Public example checks now follow the published version while a new release is staged. The documentation workflow checks for verified releases and refreshes the changelog, API reference, and support table.

## Upgrade

Run `npm install ludicord@4.3.1` and restart your development server.

[GitHub release](https://github.com/mrcholer/ludicord/releases/tag/v4.3.1) · [ludicord on npm](https://www.npmjs.com/package/ludicord/v/4.3.1) · [creator on npm](https://www.npmjs.com/package/create-ludicord-app/v/4.3.1)

[Full release notes](releases/v4/4.3.1.md)


## 4.3.0 — December 20, 2026

## Developer Tools

Select the Ludicord mark in development to inspect issues, registered routes, React rendering times, Discord SDK status, and network activity. Choose a theme, density, badge position, and panel opacity in Settings.

Save an edit to refresh the running Activity. The badge shows rendering progress, and resolved errors disappear automatically. Compatible React updates preserve state. Changes to the route structure can reload the document.

Copy for AI places the selected error, available source excerpt, and stack on your clipboard. Review that text before sharing it.

## Upgrade

Run `npm install ludicord@4.3.0` and rebuild your Activity. For a new project run `npx create-ludicord-app@4.3.0 my-activity`.

[GitHub release](https://github.com/mrcholer/ludicord/releases/tag/v4.3.0) · [ludicord on npm](https://www.npmjs.com/package/ludicord/v/4.3.0) · [creator on npm](https://www.npmjs.com/package/create-ludicord-app/v/4.3.0)

[Full release notes](releases/v4/4.3.0.md)


## 4.2.5 — December 2, 2026

Ludicord 4.2.5 fixes a development startup race and expands automated coverage for shared Activity state.

## Release summary

- `ludicord dev` detects configuration and environment saves made during startup or immediately when it prints `Ready`. Those saves trigger a controlled restart that loads the new values.
- Chromium CI uses two signed test sessions in one Activity to verify room joins and leaves, shared counter updates, state recovery on rejoin, and automatic WebSocket reconnect.
- `create-ludicord-app` now scaffolds projects targeting Ludicord 4.2.5.

## Upgrade

Run `npm install ludicord@4.2.5` in an existing project, refresh its lockfile, and rebuild the Activity. For a new Activity, run `npx create-ludicord-app@4.2.5 my-activity`.

Physical mobile and two-user Discord validation remain open in the [Discord and renderer milestone](https://github.com/mrcholer/ludicord/milestone/3). The Discord Embedded App SDK still uses Zod 3. The [Zod advisory](https://github.com/advisories/GHSA-mrhx-c7xc-m3w5) lists its fix in Zod 4.

[GitHub release](https://github.com/mrcholer/ludicord/releases/tag/v4.2.5) · [ludicord on npm](https://www.npmjs.com/package/ludicord/v/4.2.5) · [creator on npm](https://www.npmjs.com/package/create-ludicord-app/v/4.2.5)

[Full release notes](releases/v4/4.2.5.md)


## 4.2.4 — December 2, 2026

Ludicord 4.2.4 fixes Activity query timeout reporting, improves CLI project discovery, and raises compatible dependency versions.

## Release summary

- Activity queries report a timeout during retry backoff, keep cached data, and recover on a successful refetch.
- The CLI discovers config-free projects with nested Activity pages and shares production setup warnings with the server.
- Dependency updates cover the development compiler, WebSocket runtime, and lint tooling. Chromium CI checks production launch, WebSocket reconnect, and Phaser and Three.js Fast Refresh and cleanup.

## Upgrade

Install `ludicord@4.2.4`, refresh your lockfile to pick up compatible transitive updates, and rebuild your Activity. For npm projects with an existing lockfile, run `npm update cross-spawn body-parser proxy-addr qs` after upgrading. See the [CLI reference](https://ludicord.extra.codes/docs/cli) and [native renderer guide](https://ludicord.extra.codes/docs/engine-compatibility).

Live mobile and two-user Discord validation remains open. The Discord Embedded App SDK still requires Zod 3, and the [Zod advisory](https://github.com/advisories/GHSA-mrhx-c7xc-m3w5) lists its fix in Zod 4.

[GitHub release](https://github.com/mrcholer/ludicord/releases/tag/v4.2.4) · [ludicord on npm](https://www.npmjs.com/package/ludicord/v/4.2.4) · [creator on npm](https://www.npmjs.com/package/create-ludicord-app/v/4.2.4)

[Full release notes](releases/v4/4.2.4.md)


## 4.2.3 — November 22, 2026

Ludicord 4.2.3 makes it easier to diagnose an Activity's local production setup.

## Release summary

- Run `ludicord info --check` to check required Discord settings and get warnings about unrestricted hosts and origins. The command reports missing settings by name and keeps credential values out of the output.
- Run CLI commands from projects with `app/page.tsx` even when they rely on the default configuration.
- Use the updated guidance for refreshing Phaser and Three.js embeds during development. Chromium regression checks cover renderer replacement, parent state, and cleanup on navigation.

## Upgrade

Install `ludicord@4.2.3`, update your lockfile, and rebuild your Activity. See the [CLI reference](https://ludicord.extra.codes/docs/cli) and [native renderer guide](https://ludicord.extra.codes/docs/engine-compatibility).

[GitHub release](https://github.com/mrcholer/ludicord/releases/tag/v4.2.3) · [ludicord on npm](https://www.npmjs.com/package/ludicord/v/4.2.3) · [creator on npm](https://www.npmjs.com/package/create-ludicord-app/v/4.2.3)

[Full release notes](releases/v4/4.2.3.md)


## 4.2.2 — October 9, 2026

Ludicord 4.2.2 improves browser dependency compatibility during development.

## Release summary

- Discover browser dependencies on demand, including CommonJS libraries that need conversion before the browser can load them.
- Add guidance for using native Phaser and Three.js APIs with React effect cleanup, asynchronous imports, and same-origin assets.
- Verify a normal dashboard and isolated Phaser and Three.js examples in development and production, with regression coverage for browser-only dependencies and unchanged plain/Tailwind scaffolds.

## Compatibility

This is a backward-compatible patch for Ludicord 4.x. Public APIs, routing, authentication, WebSocket behavior, server isolation, production compilation, and the default scaffold remain unchanged. Rendering libraries remain optional application dependencies.

The checks cover Phaser 3.90.0 and Three.js 0.186.1 in a browser. They do not establish compatibility with every engine version or replace testing inside the actual Discord Activity frame, including proxy mappings, CSP, audio permissions, mobile input, and GPU limits.

## Upgrade

Update with `npm install ludicord@4.2.2`, update your lockfile, and rebuild your production Activity. Newly generated projects use Ludicord `^4.2.2`. See [native rendering libraries](https://ludicord.extra.codes/docs/engine-compatibility) and the [upgrade guide](https://ludicord.extra.codes/docs/migration).

[GitHub release](https://github.com/mrcholer/ludicord/releases/tag/v4.2.2) · [ludicord on npm](https://www.npmjs.com/package/ludicord/v/4.2.2) · [creator on npm](https://www.npmjs.com/package/create-ludicord-app/v/4.2.2)

[Full release notes](releases/v4/4.2.2.md)


## 4.2.1 — October 4, 2026

Ludicord 4.2.1 fixes two edge cases in client WebSocket retry scheduling.

## Release summary

- Preserve scheduled reconnect backoff when `LudicordWebSocketConnection.start()` is called repeatedly while a retry is pending.
- Keep zero-delay retry calculations finite for large retry budgets instead of producing `NaN` after exponential overflow.
- Preserve explicit `reconnect()` behavior: cancel the pending retry and connect immediately.

## Compatibility

This is a backward-compatible patch for Ludicord 4.x. Configured retry budgets, jitter, ceilings, authentication, diagnostics APIs, and developer-owned UI remain unchanged. No missed application actions are replayed automatically.

The regression tests cover preservation of the original retry deadline, cancellation of the old timer on explicit reconnect, and 1100 zero-delay retries.

## Upgrade

Update with `npm install ludicord@4.2.1`, update your lockfile, and rebuild your production Activity. Newly generated projects use Ludicord `^4.2.1`. See [WebSockets](https://ludicord.extra.codes/docs/websockets) and the [upgrade guide](https://ludicord.extra.codes/docs/migration).

[GitHub release](https://github.com/mrcholer/ludicord/releases/tag/v4.2.1) · [ludicord on npm](https://www.npmjs.com/package/ludicord/v/4.2.1) · [creator on npm](https://www.npmjs.com/package/create-ludicord-app/v/4.2.1)

[Full release notes](releases/v4/4.2.1.md)


## 4.2.0 — October 4, 2026

Ludicord 4.2.0 strengthens realtime recovery and exposes connection and performance data for applications to display in their own UI.

## Release summary

- Recover from stalled handshakes, transport errors, and stale open sockets with configurable timeouts and bounded retries.
- Add reconnect jitter and negotiated health probes, including fresh checks when an Activity becomes visible or returns online.
- Expose immutable connection snapshots through `useWSDiagnostics()`: status, latency, retry counts, next retry delay, safe error codes, and close details.
- Add `useActivityPerformance()` for optional FPS and frame-time samples plus framework startup timings, with developer-controlled sampling.
- Provide non-React getters and subscriptions for diagnostics and startup timings; these APIs render no UI and send no telemetry.

## Recovery controls

The handshake timeout defaults to 10 seconds. Health checks default to a 15-second interval and a 10-second response deadline. Reconnect jitter defaults to 20%; set `reconnect.jitter: 0` for deterministic delays. Settings are configurable globally or per connection. `reconnect.enabled: false` disables automatic retries and browser-resume recovery. Manual close cancels pending timers.

Health support is negotiated after authentication. Older clients receive no extra capability messages, and newer clients on older servers send no probes. Probes use the existing session and rate-limit protections. Missed application actions are never replayed automatically; applications own resynchronization and idempotency.

## Data APIs

Import `useWSDiagnostics` from `ludicord/ws/client`. Diagnostics subscriptions are separate from ordinary `useWS` consumers, avoiding extra message-consumer renders for latency changes.

Import `useActivityPerformance`, `getActivityStartupTimings`, and `subscribeActivityStartupTimings` from `ludicord/runtime`, `ludicord/activity`, or `ludicord`. Calling the hook opts into frame sampling; `enabled: false` stops it, and `sampleIntervalMs` controls publication frequency (default 1000ms). Sampling pauses while hidden and cleans up on unmount. FPS measures animation-frame callback frequency, not GPU paint performance or server ticks.

## Upgrade

Update with `npm install ludicord@4.2.0`, update your lockfile, and rebuild your production Activity. Newly generated projects use Ludicord `^4.2.0`. Existing 4.x applications retain their routes, authentication, shared-state behavior, and UI. See [WebSockets](https://ludicord.extra.codes/docs/websockets), [development and performance](https://ludicord.extra.codes/docs/development), and [configuration](https://ludicord.extra.codes/docs/configuration).

[GitHub release](https://github.com/mrcholer/ludicord/releases/tag/v4.2.0) · [ludicord on npm](https://www.npmjs.com/package/ludicord/v/4.2.0) · [creator on npm](https://www.npmjs.com/package/create-ludicord-app/v/4.2.0)

[Full release notes](releases/v4/4.2.0.md)


## 4.1.2 — October 3, 2026

Ludicord 4.1.2 makes restricted host configuration work automatically with your application's Discord Activity proxy domain.

## Release summary

- Automatically include `<application-id>.discordsays.com` in explicit `server.allowedHosts` lists using your configured Discord application ID.
- Apply the same host policy to HTTP requests, WebSocket upgrades, and development assets.
- Use the effective production application ID, including runtime environment overrides, when resolving the Activity hostname.
- Reject malformed Host values while continuing to reject unrelated Activity domains under a restricted host list.

## Configuration

Keep your deployment or tunnel hostname in `server.allowedHosts`. Ludicord adds only your application's exact Discord proxy hostname when the application ID is valid; it does not add a wildcard for other applications. The existing `server.allowedHosts: true` default remains unrestricted.

Host acceptance does not authenticate a player or establish Activity membership. Origin, authentication, session, and route authorization checks remain in effect.

Update with `npm install ludicord@4.1.2`, update your lockfile, and rebuild your production Activity. Newly generated projects also use Ludicord `^4.1.2`.

[GitHub release](https://github.com/mrcholer/ludicord/releases/tag/v4.1.2) · [ludicord on npm](https://www.npmjs.com/package/ludicord/v/4.1.2) · [creator on npm](https://www.npmjs.com/package/create-ludicord-app/v/4.1.2)

[Full release notes](releases/v4/4.1.2.md)


## 4.1.1 — October 1, 2026

Ludicord 4.1.1 improves Activity opening behavior and makes repeat openings reuse production assets safely.

## Activity startup

- Show an accessible loading shell in the initial HTML before client modules finish downloading.
- Start the selected page import alongside its layout, loading component, and metadata.
- Load unopened embeds' layouts and optional error, sign-in, not-found, and minimized screens on demand.
- Preserve shared embed layout state during hash navigation and respect custom loading screens.
- Replace failed startup imports with a safe reload screen and prevent stale mounts after entry disposal.
- Record local browser startup timings for page imports, Discord initialization, authentication, and React commits, without sending telemetry.

## Production caching

- Cache compiler-emitted hashed assets for one year with immutable caching and HTTP validators.
- Revalidate HTML and mutable public files so deployments and runtime configuration stay current.
- Keep authenticated responses and failures uncached by default, while preserving explicit API cache policies.
- Return an uncached 404 for missing compiled assets and retain conservative caching for older builds.

Release announcements now require an explicit workflow opt-in. Read [startup measurements](https://ludicord.extra.codes/docs/development#startup-measurements), [page loading](https://ludicord.extra.codes/docs/pages-and-embeds#activity-opening-and-loading), and [production caching](https://ludicord.extra.codes/docs/production#production-http-caching) for details.

[GitHub release](https://github.com/mrcholer/ludicord/releases/tag/v4.1.1) · [ludicord on npm](https://www.npmjs.com/package/ludicord/v/4.1.1) · [creator on npm](https://www.npmjs.com/package/create-ludicord-app/v/4.1.1)

[Full release notes](releases/v4/4.1.1.md)


## 4.1.0 — September 22, 2026

Ludicord 4.1.0 adds a supported compiler plugin system and makes WebAssembly the first official plugin.

## Plugin configuration

- Add trusted extensions through `plugins` in `ludicord.config.mjs`.
- Author typed plugins with `definePlugin()` from `ludicord/config`.
- Use `resolveId`, `load`, and `transform` hooks across client and server builds.
- Read the plugin context to distinguish development from production and browser from server compilation.
- Generate ambient project declarations from a plugin without asking users to maintain manual module shims.
- Use conditional false, null, or undefined entries in a plugin list.

## Official WebAssembly plugin

- Import `wasm()` from `ludicord/plugins/wasm` or `ludicord/plugins`.
- Import a precompiled `.wasm` module from a React component, API route, or WebSocket route.
- Instantiate through the default export, reuse the cached `compile()` result, and inspect `byteLength`.
- Use the same module API in development and production without a separate public asset URL or MIME configuration.
- Bound unexpectedly large modules with the configurable 16 MiB default limit.

## Generated projects and builds

- New projects include `ludicord.plugins.generated.d.ts` and reference it from `ludicord-env.d.ts`.
- Production builds retain generated route and plugin declarations under `.ludicord/types`.
- Plugin errors identify the plugin and failing hook with a focused Ludicord diagnostic.

Read [Plugins and WebAssembly](https://ludicord.extra.codes/docs/plugins) for configuration, authoring, trust boundaries, and complete examples.

[GitHub release](https://github.com/mrcholer/ludicord/releases/tag/v4.1.0) · [ludicord on npm](https://www.npmjs.com/package/ludicord/v/4.1.0) · [creator on npm](https://www.npmjs.com/package/create-ludicord-app/v/4.1.0)

[Full release notes](releases/v4/4.1.0.md)


## 4.0.1 — September 20, 2026

Ludicord 4.0.1 fixes Discord Activity startup when the initial iframe navigation does not include an `Origin` header. It also makes the effective Discord application ID consistent across the browser SDK, HTTP routes, authentication, and WebSockets.

## Discord Activity origin fix

- Allows origin-less `GET` and `HEAD` navigation so Discord can load the Activity document in its iframe.
- Continues to reject cross-site mutation requests without an allowed `Origin`.
- Continues to accept only the configured application's exact `https://<clientId>.discordsays.com` origin; other Discord application IDs remain rejected.
- Applies the same application identity to HTTP requests and WebSocket upgrades.

## Runtime Client ID consistency

- `LUDICORD_DISCORD_CLIENT_ID` can be supplied when `ludicord start` launches, including for a promoted build created without the ID.
- A runtime Client ID takes precedence over build metadata.
- The production server injects the effective ID into the served Activity document, including direct `/index.html` requests.
- The client SDK, origin middleware, authentication router, and WebSocket upgrade policy all use that same effective ID.
- Build and startup diagnostics warn when the default Discord Activity origin policy has no Client ID to derive an exact proxy origin.

## Validation

- Verified the initial cross-site iframe `GET` without `Origin` succeeds.
- Verified a cross-site `POST` without `Origin` remains blocked.
- Verified another application's `discordsays.com` origin remains blocked.
- Verified a runtime-only Client ID works for document delivery, API, authentication, and WebSockets.
- Passed the complete tracked framework suite: 128 passed, 0 failed, 2 skipped.

Read the [security guide](https://ludicord.extra.codes/docs/security), [deployment guide](https://ludicord.extra.codes/docs/production#production-http-caching), and [troubleshooting guide](https://ludicord.extra.codes/docs/troubleshooting) for configuration details.

[GitHub release](https://github.com/mrcholer/ludicord/releases/tag/v4.0.1) · [ludicord on npm](https://www.npmjs.com/package/ludicord/v/4.0.1) · [creator on npm](https://www.npmjs.com/package/create-ludicord-app/v/4.0.1)

[Full release notes](releases/v4/4.0.1.md)


## 4.0.0 — September 20, 2026

Ludicord 4.0 introduces unified file-system routing and automatic development recovery while retaining the existing Discord, authentication, realtime and production architecture.

## Bundled docs and AI skills

- Ships a short `AGENTS.md` at the npm package root, with version-matched guides in `dist/docs/` and the reusable skill in `dist/skills/ludicord/`.
- Generated projects do not receive another root agent file and installation performs no external documentation download.
- AI guidance defaults to one root with embeds; additional pathname pages require project scale or a concrete independent-surface requirement.
- The public skill is discoverable through skills.sh and installable with `npx skills add mrcholer/ludicord --skill ludicord`.
- Release checks validate documentation links and required resources in the installed tarball.

## Unified file-system router

- Discover page.tsx, route.ts, socket.ts and embed.tsx throughout app/.
- Enforce one route type per directory and reject ambiguous public route patterns.
- Match static, nested and dynamic page, HTTP and socket paths.
- Resolve each embed against its nearest ancestor page and inherit page parameters.
- Use plain pages with an automatic Activity boundary, or explicit boundaries for local embed defaults.
- Keep legacy pages.tsx trees supported while providing an explicit migration path.
- Preserve compatible state during page, embed, component and CSS Fast Refresh.
- Regenerate route manifests/types after additions, deletions, renames and moves.
- Rebuild HTTP/socket modules in place and close stale sockets with code 1012.
- Use the new Ludicord logo in the development error badge and package headers.

## Cross-page and local-embed navigation

- The pathname chooses the active page, while the hash chooses a local embed owned by that page.
- `Link` and `useEmbedRouter()` navigate inside the active page without remounting its React root.
- `PrefixLink` and `prefixHref()` retain their established names for crossing pathname pages; they do not require a literal `prefix/` directory.
- `useActivityPrefix()` returns the concrete pathname and `usePageParams()` returns typed dynamic page parameters.
- Generated declarations now include the prefix union and embeds owned by each prefix.
- Existing root embed types remain available as compatibility aliases.

## Project-root imports

- Added configurable `imports.aliases` mappings to client compilation.
- Added the same alias map to API, WebSocket, instrumentation, and proxy server bundles.
- Generated applications configure `@/components`, `@/lib`, and root `@` mappings plus matching TypeScript `baseUrl` and `@/*` paths automatically.
- Starter imports now use `@/components/...` and `@/lib/...` instead of depth-sensitive relative paths.

## Generated application

- Carries forward the 3.1.1 Activity-canvas starter with a responsive visual hierarchy, sticky navigation, mobile safe areas, and accessible active states.
- Presents runtime topology, Activity-instance participants, global and channel presence, and authenticated API health without turning the starter into a product-specific template.
- Includes a focused Discord identity screen with useful browser-preview fallbacks.
- Keeps Tailwind CSS and plain CSS output at feature parity with no external image or icon dependency.
- Uses the V4 alias map throughout generated components so deeply nested page-owned embeds do not require traversal imports.

## Development lifecycle

- The HTTP listener starts before initial source validation.
- Local and network URLs are announced before compilation errors.
- Initial structural errors keep the development server alive.
- Invalid projects receive a styled 503 diagnostics document at Activity paths.
- Fixing the source triggers manifest regeneration and automatic recovery without changing the port.
- Startup output includes a PAGE/HTTP/SOCKET/EMBED route table for every discovered scope.
- Route inspection and project information include recursive page and embed ownership.

## Diagnostics interface

- Rebuilt the development error panel with a clearer hierarchy and documentation-aligned colors.
- Header and actions remain fixed while diagnostic content scrolls.
- Source excerpts and call stacks provide independent horizontal overflow.
- Vertical and horizontal native scrollbars are visually hidden without disabling scrolling.
- Error codes can link to the matching documentation guide when `LUDICORD_DOCS_ORIGIN` is configured.
- Retry, copy, source opening, keyboard issue navigation, automatic recovery, redaction, and Shadow DOM isolation remain supported.

## Build and manifests

- Production build schema advances to version 4.
- Added `.ludicord/manifests/prefix-manifest.json`.
- Build summaries list every pathname page and its owned embeds.
- Production serves all static and dynamic manifest page paths through one runtime.
- Client-secret scanning, atomic output replacement, API/WebSocket bundling, and sanitized production errors remain intact.

## Discord Activity origin policy

- `server.allowedOrigins` now defaults to `"discord-activity"` in the framework rather than being repeated by generated applications.
- The default accepts normal same-origin calls and this application's exact `https://<clientId>.discordsays.com` Activity proxy origin for both HTTP and WebSocket traffic.
- The proxy hostname is derived from `discord.clientId` or `LUDICORD_DISCORD_CLIENT_ID`; Ludicord does not allow a wildcard for other applications on `discordsays.com`.
- Explicit policies remain supported. Use `"same-origin"` for a strict host-only policy. Arrays must include both `"same-origin"` and `"discord-activity"` when retaining both built-in policies alongside another trusted HTTPS caller.

## Compatibility

- Existing V3 applications with only `app/pages.tsx` and `app/embeds/` remain valid.
- Additional pathname pages are optional and should be justified by project scale or a concrete requirement.
- Unified routing and legacy directory conventions must not be mixed.
- Applications should use generated page-ownership and embed types rather than handwritten route unions.
- V4 requires Node.js 20.19 or newer and supports React 18.3 through React 19.

## Validation

- Recursive scanner and manifest generation tests.
- Development and production requests for the root and six nested pathname pages.
- Generated page, owned-embed, and parameter declaration tests.
- Listener-first failure and source-recovery tests.
- Client and server custom-alias compilation tests, including project-boundary validation.
- Package build, strict TypeScript, lint, production build, and tracked framework test suite.

Read the full [page scopes and unified routing guide](https://ludicord.extra.codes/docs/prefix-router) and [V4 migration guide](https://ludicord.extra.codes/docs/migration-v4). The npm registry remains authoritative for package installability.

[GitHub release](https://github.com/mrcholer/ludicord/releases/tag/v4.0.0) · [ludicord on npm](https://www.npmjs.com/package/ludicord/v/4.0.0) · [creator on npm](https://www.npmjs.com/package/create-ludicord-app/v/4.0.0)

[Full release notes](releases/v4/4.0.0.md)


## 3.1.1 — September 12, 2026

Ludicord 3.1.1 refreshes the generated application so a new Discord Activity starts from a polished, production-shaped interface instead of a generic demo grid.

## Generated application design

- Rebuilt the starter around a responsive Activity canvas with a clear visual hierarchy, compact sticky navigation, safe-area support, and a focused mobile layout.
- Added an intentional hero, live connection state, runtime topology visualization, realtime metrics, server-health feedback, and practical extension points.
- Redesigned the profile embed to present verified Discord identity data with useful browser-preview fallbacks.
- Added active navigation states driven by the current Ludicord embed path.
- Kept Tailwind CSS and plain CSS generation at feature parity, with no external image or icon dependency.
- Preserved the existing authenticated API, WebSocket audience example, Activity-instance participant data, and production build workflow.

## Compatibility

- This is a backward-compatible patch release for Ludicord 3.1 applications.
- Existing applications are not restyled automatically. Generate a new app with `create-ludicord-app@3.1.1` to use the refreshed starter.
- Generated projects continue to expose only `dev`, `build`, and `start` as package scripts. Advanced framework commands remain available through the installed Ludicord CLI.

[GitHub release](https://github.com/mrcholer/ludicord/releases/tag/v3.1.1) · [ludicord on npm](https://www.npmjs.com/package/ludicord/v/3.1.1) · [creator on npm](https://www.npmjs.com/package/create-ludicord-app/v/3.1.1)

[Full release notes](releases/v3/3.1.1.md)


## 3.1.0 — September 8, 2026

Ludicord 3.1 strengthens production Discord Activities around authentication, Activity-instance isolation, realtime reliability, and multi-process deployment.

## Activity launch isolation

- Each browser launch now receives an opaque launch identifier that is attached automatically to same-origin HTTP requests and WebSocket connections.
- Session, OAuth-state, and pending-login cookies are isolated per launch.
- The same user can open two instances of the same Activity without one instance replacing the other instance's guild, channel, session, or WebSocket identity.
- Logging out or reauthenticating one launch does not log out another launch.
- External fetch requests are left unchanged.

## Authentication reliability

- Authenticated Activities renew their Discord-backed session before expiry without unmounting the running React tree.
- A failed renewal keeps the still-valid session and schedules another renewal attempt.
- Transient Discord Activity membership misses retry with bounded backoff.
- Discord rate-limit timing is returned to the client and respected during authentication retries.
- Cached Activity Instance data is refreshed once when a newly joined user is absent from the cached member list.
- Local fake authentication supports configurable users, instances, guilds, channels, and scopes.

## Multi-process deployments

- `LudicordEphemeralTokenStore` allows OAuth state and completion tokens to be shared across servers with atomic one-time consumption.
- `LudicordWebSocketAdapter` allows route and Activity-room events to cross process boundaries.
- Cluster-aware `totalClientCount()` helpers are available for routes, named rooms, and Activity instances.
- `LudicordSharedStateStore` provides atomic create and compare-and-set operations for shared Activity state.
- Memory-backed implementations remain available for single-process applications.
- `createLudicordProductionServer()` accepts shared session, ephemeral-token, and WebSocket adapters.

## WebSocket and shared-state behavior

- WebSocket connections wait for required authentication before opening.
- Reconnection resumes when the browser returns online or becomes visible after the normal retry burst is exhausted.
- `emitWithAck()` supports acknowledged events with bounded timeouts and server rejection details.
- Server route handlers receive route, room, and Activity broadcast helpers without keeping a client reference.
- `client.broadcast()` is Activity-instance-safe; explicit route-wide broadcasting uses `client.route.broadcast()`.
- Slow clients use latest-value coalescing by default instead of being disconnected immediately.
- Inbound message count and byte-rate limits are enforced independently.
- Shared-state validation, serialization, and size failures return an error event without disconnecting the client.
- Optimistic shared state rolls back to the latest authoritative value after rejection.
- Shared-state revisions can be coordinated atomically across multiple processes.

## Request and session security

- Framework HTTP routes validate allowed hosts and browser origins.
- WebSocket upgrades apply the same host and origin policy.
- Same-origin validation includes the port, and explicitly configured cross-origin callers remain supported.
- Production warns when every Host header is accepted.
- Activity Instance verification defaults to automatic activation when a Discord bot token is configured.
- Production WebSockets can require a server-verified Activity session.
- Production warns when Activity verification is inactive or a request proxy runs without Discord signature verification.
- Default WebSocket limits are reduced to 256 KiB per message and 512 KiB per second.

## Discord and React runtime

- Discord user, guild, channel, member, role, entitlement, permission, voice, orientation, and thermal payloads preserve the complete data returned by Discord.
- Scope diagnostics no longer update framework state during React render.
- `useActivityStorage()` supports explicit `application` and `instance` scopes while retaining the existing `activity` scope.
- `LUDICORD_VERSION` is typed as `string`, so patch releases do not break applications that consume the runtime version.

## Build, package, and generator

- The development server announces and reserves its Local URL before source compilation begins.
- Development startup also prints the LAN address when the server listens on all interfaces.
- Requests arriving during startup wait for the runtime handlers instead of receiving an early 404 response.
- Initial source compile failures keep the development server running and recover automatically after the file is fixed.
- Failed server builds remember the source dependency that caused the failure, allowing imported files to trigger recovery before a successful dependency graph exists.
- Compiler diagnostics take priority over duplicate module-load runtime errors in the development panel.
- Development diagnostics expose the current `listening`, `compiling`, `ready`, or `error` lifecycle state.
- Compiler cancellation messages caused by an intentional shutdown are ignored.
- Production builds use the new build schema and keep the previous valid output when a build fails.
- Package licenses are included in both public npm packages.
- `ludicord/internal` is no longer a public package export.
- Generated applications use automatic Activity Instance verification and same-origin request protection.
- Generated applications include safer WebSocket limits and configurable local Discord test identities.
- The generated app keeps the standard `dev`, `build`, and `start` scripts as its primary commands.

## Compatibility notes

- Cross-origin browser requests must be listed in `server.allowedOrigins`; the default is `"same-origin"`.
- Applications that intentionally send WebSocket messages larger than 256 KiB must set `websocket.maxPayload` explicitly.
- Multi-process applications should provide all required shared adapters. The memory stores remain process-local by design.
- Code importing `ludicord/internal` must stop; that path was never intended as an application API.

[GitHub release](https://github.com/mrcholer/ludicord/releases/tag/v3.1.0) · [ludicord on npm](https://www.npmjs.com/package/ludicord/v/3.1.0) · [creator on npm](https://www.npmjs.com/package/create-ludicord-app/v/3.1.0)

[Full release notes](releases/v3/3.1.0.md)


## 3.0.1 — September 6, 2026

This patch release improves clean-clone compatibility checks and keeps generated projects focused on the commands most applications need.

## Create Ludicord App

- Generated `package.json` files now include only `ludicord dev`, `ludicord build`, and `ludicord start` scripts.
- Lint, bundle analysis, route inspection, project information, and direct TypeScript checks remain available as advanced commands in the documentation.
- The focused starter app tree, authenticated API example, and realtime global, Home-viewer, and same-channel counters remain included.

## Compatibility checks

- Source checks now use `pnpm@10.30.3`, which supports every advertised Node.js version, including Node 20.19.
- Clean-clone typechecks build package declarations before checking workspace examples, so `ludicord` and its public subpath types resolve consistently on Linux, Windows, and macOS.
- The release workflow uses the same pinned package-manager version as source checks.

[GitHub release](https://github.com/mrcholer/ludicord/releases/tag/v3.0.1) · [ludicord on npm](https://www.npmjs.com/package/ludicord/v/3.0.1) · [creator on npm](https://www.npmjs.com/package/create-ludicord-app/v/3.0.1)

[Full release notes](releases/v3/3.0.1.md)


## 3.0.0 — September 6, 2026

Ludicord 3.0 is the first major framework release. It focuses on complete Discord data, a dependable Next-style development experience, safer long-running servers, and build output that remains usable when a new compile fails.

## Complete Discord data

- User, channel, guild, guild-member, participant, and voice-state values keep Ludicord's normalized convenience properties and now include `raw`, containing the complete object supplied by Discord.
- OAuth `/users/@me` fields such as banners, flags, decorations, locale, premium metadata, and future Discord additions are retained in `session.user.raw` and `useDiscordUser().raw`. OAuth credentials are never included.
- The selected `/users/@me/guilds` object is retained as `session.guildRaw` and used by `useDiscordGuild()` until richer verified REST data is available.
- `useDiscordData()` returns the complete shared Discord state snapshot.
- `useDiscordRawEvent(name)` returns the latest untouched SDK payload for supported events, including voice, speaking, layout, orientation, current-user, current-member, thermal, participant, and entitlement updates.
- `useCurrentGuildMember()` is enriched automatically from the verified server context when the SDK event is unavailable.
- `useDiscordGuildMembers()` retains the complete member object and complete nested user object on every result.
- Added verified `useDiscordGuildChannels()`, `useDiscordGuildRoles()`, and `useDiscordGuildMember(userId?)` resources with `data`, `status`, `error`, `updatedAt`, and `refresh()`.
- Added `refreshDiscordData()` to refresh core Discord context and every mounted server resource, and `useDiscordPermissions()` for explicit guild/channel/member bitfields and safe bigint-compatible checks.
- Discord avatar, banner, guild icon, member avatar, and avatar-decoration CDN helpers now normalize static and animated hashes consistently while every original hash remains in `.raw`.
- `createDiscordRest()` remains server-only and now provides `getUser`, `getGuild`, `getChannel`, `getGuildMember`, `listGuildMembers`, `listGuildChannels`, `listGuildRoles`, and a validated read-only API-v10 `get<T>()` escape hatch. Responses are not reduced to a small framework-owned shape.
- Server REST reads now use bounded caching, concurrent-request deduplication, abortable timeouts, Discord bucket/global limit tracking, and one bounded short-429 retry. Unsafe absolute, traversal, backslash, or newline-containing resource paths are rejected, and the bot token never enters generated client code.

## Compact, extensible sessions

- Complete Discord `.raw` user and guild payloads are stored behind an opaque random server-side data key instead of being placed in the encrypted browser cookie.
- Pending and final cookies remain compact even when Discord adds large profile fields, avoiding common four-kilobyte browser/proxy cookie failures.
- Session responses rehydrate the complete payload, while the internal data key is never returned to client code.
- The built-in store is bounded, expiring, and in-memory. `createMemorySessionDataStore()` and the `LudicordSessionDataStore` interface support controlled custom/shared storage for multi-process deployments.

## Diagnostics V2

- Replaced the old development overlay with the new Ludicord black/red panel design.
- Syntax, TypeScript, React render, event-handler, rejected-promise, API, and WebSocket failures share one diagnostic format.
- Errors show exact relative file, line, column, highlighted source frame, server stack, and React component stack when available.
- Clicking the source location uses the local editor endpoint and also copies the location.
- Copy includes the complete diagnostic rather than only the path.
- Retry re-reads active diagnostics and no longer hides an unresolved error.
- The panel can be minimized and reopened from its error badge; multiple errors support paging and keyboard navigation.
- Source highlighting uses a safe single-pass tokenizer. Source text is escaped before markup is added, preventing source snippets from becoming panel HTML.
- Removed external font requests so the panel works offline and under stricter Content Security Policies.
- Development diagnostic endpoints use a per-run client token for non-loopback access and are absent from production.
- Redaction now covers arbitrary environment variables whose names indicate secrets, tokens, passwords, signing-key material, database URLs, or API/access keys. Messages, frames, stacks, and component stacks are all redacted.
- Full-document development failures render a matching Ludicord HTML error screen instead of the previous JSON dead end.

## Routing and automatic not-found UI

- Added the automatic `app/not-found.tsx` convention. It is discovered, imported, and connected by Ludicord without edits to `app/pages.tsx`.
- Unknown URL hashes preserve the requested deep link and render the project not-found component.
- Projects without `app/not-found.tsx` receive a built-in dark reload/back screen.
- Typed `router.push()` and `router.replace()` still reject unknown routes with `LUDICORD2001`, catching application mistakes early.
- Embed navigation now synchronizes with real browser history, including browser back/forward and manual hash changes, while keeping the Activity pathname stable.
- Generated projects use the built-in not-found fallback until an app chooses to add `app/not-found.tsx`.
- Embed folders now support inherited `layout.tsx` files plus nearest-route `loading.tsx` and `error.tsx` files. The compiler discovers and connects them without changes to `pages.tsx`.
- Added `app/global-error.tsx` for root failures; it takes precedence over the normal Activity error component at the outer boundary.
- Added automatic `app/metadata.ts` with `defineMetadata()` for title, description, application name, theme color, and color-scheme metadata.
- Added server-only `app/instrumentation.ts` with a typed `register()` lifecycle and optional async cleanup. Development graph replacement cleans up and re-registers it; production runs cleanup after server drain.
- Added route groups such as `app/embeds/(games)/chess/embed.tsx`; parenthesized folders organize embeds, APIs, WebSockets, layouts, and fallbacks without changing URLs.
- Added typed `Link` navigation and `router.prefetch()`. Lazy embed modules are cached and can warm on viewport proximity, focus, or hover without double-loading during navigation.
- Added automatic server-only `app/proxy.ts` for redirects, maintenance responses, and pre-routing decisions. Framework-owned `/_ludicord/*` routes always bypass it.

## React and Activity state

- React Strict Mode is enabled by default in development and can be controlled with `react.strictMode`.
- Added `ludicord lint` with the Rules of Hooks and exhaustive dependency checks. It understands Ludicord's lowercase `embed()` convention while retaining exact source locations.
- Added `useActivityLifecycle()` for visibility, focus, online state, Discord readiness, and aggregate WebSocket readiness.
- Added `useActivityStorage()` with activity, user, guild, and channel scopes plus cross-tab updates and custom serialization.
- Added `useActivityQuery()` with bounded caching, request deduplication, stale times, retries, abortable timeouts, manual refetch, mutation, and stale-request race protection.
- Added `useDiscordEvent()` for cleanup-safe callbacks using untouched Discord SDK event payloads, with optional latest-event replay.
- Added `useActivityPresence()` for participants, current participant, voice states, speaking users, and alone-state summaries.
- Added `useGameLoop()` with managed animation frames, hidden-tab pausing, and clamped frame deltas.
- Added `useSharedActivityState()` and `defineSharedActivityState()` for small revision-checked values isolated by verified application and Activity instance. Rapid updates are queued behind one in-flight revision and reconnects reconcile with the server before resending. Built-in rooms, lifetime, JSON value size, and validation are bounded; durable or multi-process state remains application-owned.

## Development runtime reliability

- Saving `ludicord.config.mjs`, `.env`, `.env.local`, `.env.development`, or `.env.development.local` performs a controlled Ludicord restart automatically; developers no longer need to stop and rerun the command for these files.
- Config and environment changes use exact per-file polling instead of relying on unreliable recursive watcher filenames, including on Windows and OneDrive workspaces.
- Invalid configuration is reported clearly and can be retried by saving again.
- API/WebSocket source and imported local modules continue to rebuild without restarting the HTTP process.
- A failed server graph compile keeps the last working graph active.
- Successful graph replacement removes obsolete bundle directories, and dev shutdown removes the current run directory.
- The runtime remains Ludicord-branded; Vite stays an internal compiler implementation.
- Fixed browser-runtime dependencies are optimized up front, removing the background dependency-discovery shutdown race that could print false `build was canceled` or missing-cache-directory errors after the dev server stopped.

## Production build durability

- Production builds are created in an isolated temporary directory and installed atomically only after type checking, client compilation, server bundling, manifest writing, and client secret scanning succeed.
- A failed build preserves the previous `.ludicord` output instead of deleting the last deployable build.
- Failed temporary output and replacement backups are cleaned safely.
- Transient Windows, antivirus, and synced-folder locks receive bounded retries during atomic replacement. If replacement still fails, Ludicord restores the previous build instead of leaving the output half-installed.
- Strictly named temporary build and backup directories older than 24 hours are cleaned before a later build; fresh or unrelated directories are never matched.
- `build.json` now has an explicit build schema version. `ludicord start` checks schema compatibility instead of rejecting a valid build merely because the framework package version changed.
- An incompatible or missing schema reports `LUDICORD3002` with a direct instruction to run `ludicord build` again.
- Every successful build writes `.ludicord/bundle-report.json` with raw and gzip client-asset sizes. `ludicord analyze` and `ludicord analyze --json` inspect the result without rebuilding.
- `build.clientAssetWarningLimit` controls non-failing per-asset warnings and defaults to 512,000 bytes.

## API and WebSocket hardening

- API routes have a configurable `server.requestTimeout` (default `30000` ms, validated from 1 ms through 15 minutes).
- Timed-out API routes receive an aborted `request.signal` and return `504` with `LUDICORD_ROUTE_TIMEOUT`.
- Client disconnects also abort the Web `Request` signal so downstream operations can stop work.
- WebSocket clients have a configurable inbound `websocket.maxMessagesPerSecond` limit (default `120`, validated from 1 through 10000).
- Clients exceeding that limit close with WebSocket policy code `1008`.
- Existing payload-size, malformed-envelope, reserved-event, session-expiry, heartbeat, room-isolation, and outbound-backpressure protections remain in place.
- Production shutdown now stops accepting new connections, rejects late keep-alive work with structured `503 LUDICORD_SHUTTING_DOWN`, drains active responses, closes WebSockets with code `1001`, and force-closes leftovers after configurable `server.shutdownTimeout` (default `10000` ms).
- Shutdown is idempotent, so duplicate signal/host cleanup calls share one operation and instrumentation cleanup runs once.
- Instrumentation may define async `onRequestError(error, context)` for API, WebSocket, proxy, and server failures. Reporting failures are contained and diagnostics remain redacted.

## Create Ludicord App 3.0

- Generated projects target `ludicord@^3.0.0`.
- The interactive Tailwind choice and `--tailwind` / `--no-tailwind` flags remain available; Tailwind is the default for non-interactive generation.
- Starter configuration includes the API timeout and WebSocket inbound-rate defaults.
- Starter configuration also includes the graceful-shutdown deadline.
- Starter configuration enables React Strict Mode and the default client-asset warning threshold.
- Starter package scripts include `ludicord lint` and `ludicord analyze`.
- Starter projects keep a focused `app/` tree with `pages.tsx`, `globals.css`, `minimize.tsx`, auth states, Home and Me embeds, an authenticated API example, and a persistent audience WebSocket that counts unique global users, Home viewers, and users in the current Discord channel.

## Compatibility and migration

- Existing normalized Discord properties (`id`, `displayName`, `kind`, `memberCount`, and others) remain available. Use `.raw` when the exact Discord response is needed.
- The raw payload type is `Readonly<Record<string, unknown>>` because available fields depend on Discord scopes, permissions, client support, and future API additions. Narrow or validate fields before use.
- Run a new production build after upgrading because Ludicord 3 introduces build-schema metadata.
- Review the two new limits if an Activity intentionally runs API handlers longer than 30 seconds or receives more than 120 WebSocket events per client per second.
- OAuth scope changes still require users to authorize the new scopes again.
- `ludicord doctor` is not part of this release and remains removed from the roadmap.

[GitHub release](https://github.com/mrcholer/ludicord/releases/tag/v3.0.0) · [ludicord on npm](https://www.npmjs.com/package/ludicord/v/3.0.0) · [creator on npm](https://www.npmjs.com/package/create-ludicord-app/v/3.0.0)

[Full release notes](releases/v3/3.0.0.md)


## 2.2.5 — September 4, 2026

## Project creator

- Choose Tailwind CSS interactively when creating a project.
- Use `--tailwind` or `--no-tailwind` in scripts and automated setup.
- Start from a polished responsive interface with either Tailwind CSS or plain CSS.

## Package and documentation experience

- Added the Ludicord banner and live package badges to both npm package pages.
- Pointed package home, source, issues and release links to the public Ludicord repository.
- Added public package metadata snapshots, an LLM documentation index and agent instructions.
- Added a reusable Ludicord skill that teaches coding agents the framework's conventions, security boundaries and validation workflow.

## Release delivery

- Public npm trusted publishing now runs from the public repository with provenance.
- Private builds hand off only approved compiled tarballs, declarations and public notes; original TypeScript and private application code remain excluded.
- Version changes automatically stage the public payload, publish both packages, verify integrity, update the changelog and package records, and create matching public and maintainer releases.
- Discord announcements now use Components V2 with a role mention, branded container, changelog button and install command.

[GitHub release](https://github.com/mrcholer/ludicord/releases/tag/v2.2.5) · [ludicord on npm](https://www.npmjs.com/package/ludicord/v/2.2.5) · [creator on npm](https://www.npmjs.com/package/create-ludicord-app/v/2.2.5)

[Full release notes](releases/v2/2.2.5.md)


Verified against npm on September 4, 2026. Times are UTC. The packages have separate publication histories.

[GitHub release records](https://github.com/mrcholer/ludicord/releases) mirror this published-version list. GitHub records were created for this documentation repository; their creation dates are not the original npm publication dates, and their archives contain only documentation.

## 2.2.4 — September 4, 2026

Both packages are published at 2.2.4 through GitHub Actions trusted publishing.

Read the [changes and limitations](releases/v2/2.2.4.md) and [upgrade guide](docs/migration.md).

## ludicord

| Version | npm publication (UTC) | Status |
| --- | --- | --- |
| [2.2.5](https://www.npmjs.com/package/ludicord/v/2.2.5) | 2026-09-04 23:09:33 | Final v2 release |
| [2.2.4](https://www.npmjs.com/package/ludicord/v/2.2.4) | 2026-09-04 17:57:43 | Historical |
| [2.2.1](https://www.npmjs.com/package/ludicord/v/2.2.1) | 2026-09-04 12:03:18 | Historical |
| [2.2.0](https://www.npmjs.com/package/ludicord/v/2.2.0) | 2026-09-03 12:49:49 | Historical |
| [2.1.0](https://www.npmjs.com/package/ludicord/v/2.1.0) | 2026-09-02 11:39:29 | Historical |

## create-ludicord-app

| Version | npm publication (UTC) | Status |
| --- | --- | --- |
| [2.2.5](https://www.npmjs.com/package/create-ludicord-app/v/2.2.5) | 2026-09-04 23:09:38 | Final v2 release |
| [2.2.4](https://www.npmjs.com/package/create-ludicord-app/v/2.2.4) | 2026-09-04 17:57:47 | Historical |
| [2.2.3](https://www.npmjs.com/package/create-ludicord-app/v/2.2.3) | 2026-09-04 12:04:52 | Historical |
| [2.2.2](https://www.npmjs.com/package/create-ludicord-app/v/2.2.2) | 2026-09-03 13:50:52 | Historical |
| [2.2.1](https://www.npmjs.com/package/create-ludicord-app/v/2.2.1) | 2026-09-03 13:09:52 | Historical |
| [2.2.0](https://www.npmjs.com/package/create-ludicord-app/v/2.2.0) | 2026-09-03 12:54:07 | Historical |
| [2.1.0](https://www.npmjs.com/package/create-ludicord-app/v/2.1.0) | 2026-09-02 11:40:11 | Historical |

Detailed per-version notes for these historical publications were not recorded here; no feature changes are inferred from version numbers.

## Check current registry status

```bash
npm view ludicord version
npm view create-ludicord-app version
npm view ludicord versions --json
npm view create-ludicord-app versions --json
```

Documentation updates and GitHub release notices do not publish npm packages.
