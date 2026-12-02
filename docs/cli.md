# CLI reference

> Documentation for Ludicord 4.2.5. See [release status](../releases/README.md).

Run commands through your generated package scripts or the locally installed `ludicord` executable.

| Command | Purpose |
| --- | --- |
| `ludicord --help` | Show commands |
| `ludicord --version` | Print installed framework version |
| `ludicord dev` | Development server, hot updates and diagnostics |
| `ludicord build` | Validate, typecheck and produce a production build |
| `ludicord start` | Serve an existing production build |
| `ludicord routes` | List recursive prefixes and their scoped embeds, APIs, and sockets |
| `ludicord lint` | Validate React Hooks usage in Activity source |
| `ludicord analyze` | Inspect the latest production bundle report |
| `ludicord info` | Show environment/project information |
| `ludicord info --check` | Load local production environment and config, check required Discord authentication settings, and flag unrestricted host and origin settings. Missing required settings give exit code 1. The check runs locally and does not contact Discord. |
| `ludicord clean` | Remove generated `.ludicord` build/cache output |

`dev` supports `--port`/`-p`, `--host`/`-H`, `--open`, `--debug` and `--no-hmr`. `start` supports host/port overrides; it does not compile or open a development preview.

```bash
npx ludicord dev --port 3000 --host 127.0.0.1
npx ludicord build
npx ludicord start --port 3000
```

Use `npx ludicord` inside an application where the package is already installed. Review diagnostics before sharing them publicly.

In Ludicord 4.2.4, project discovery supports config-free Activities whose pages are all nested under `app/`. The `info --check` command shares Discord client ID resolution and startup warnings with the production server.

In Ludicord 4.2.5, `dev` detects configuration and environment saves made during startup or immediately when it prints `Ready`. These saves trigger the usual controlled restart.

Generated V4 projects intentionally keep only `dev`, `build`, and `start` in `package.json`. Run advanced commands through the project's package runner, for example `pnpm exec ludicord routes` or `npx ludicord lint`. In V4, `routes` prints the page and embed ownership tree, and `info` reports the page-scope count and total owned embeds. Use `ludicord --help` as the authority for flags supported by the installed version.

## Project generator

```bash
npx create-ludicord-app@latest my-activity
npx create-ludicord-app@latest my-activity --tailwind
npx create-ludicord-app@latest my-activity --no-tailwind
npx create-ludicord-app@latest my-activity --package-manager pnpm
npx create-ludicord-app@latest my-activity --package-manager npm --no-install
```

The target must be empty. In an interactive terminal, the creator asks whether to add Tailwind CSS when neither styling flag is supplied. Automated runs keep Tailwind by default for compatibility; pass `--no-tailwind` for the polished plain-CSS starter. `--no-install` writes the starter without installing dependencies. The generator package version and generated framework dependency can differ; inspect `package.json` and the lockfile. Check [release status](../CHANGELOG.md) before pinning an unpublished version.
