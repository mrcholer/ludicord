# Support

Start with the [troubleshooting guide](docs/troubleshooting.md) or the
[Wiki](https://github.com/mrcholer/ludicord/wiki). Search the
[issue tracker](https://github.com/mrcholer/ludicord/issues), then choose the
[form that matches your report](https://github.com/mrcholer/ludicord/issues/new/choose).

Include:

- Installed Ludicord and generator versions, Node version and package manager.
- Development or production mode; Discord desktop/mobile/web or outside-Discord browser.
- Minimal reproduction steps and expected versus actual behavior.
- Sanitized error text and relevant configuration with all secret values removed.

Run `ludicord info`, `ludicord routes`, `ludicord lint`, and a production
`ludicord build` locally. Use `ludicord info --check` on 4.2.3 or later for
production setup diagnostics. Review the output before sharing and redact local
paths, user/guild/channel IDs, and sensitive data.

Never attach `.env` files, credentials, cookies, access tokens, private source archives or customer data. Use a small example you have permission to share.

For vulnerabilities, use [security reporting](SECURITY.md), not a public bug report. There is no guaranteed support response time.

For usage questions, open a
[Q&A discussion](https://github.com/mrcholer/ludicord/discussions/categories/q-a).
For community chat or moderator help, join the
[Ludicord Discord server](https://discord.gg/FzvXfvyPVe).
