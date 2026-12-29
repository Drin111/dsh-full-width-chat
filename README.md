# Left-aligned wide chat for DeepSeek Harness

English | [简体中文](README.zh.md)

[![npm version](https://img.shields.io/npm/v/dsh-full-width-chat.svg)](https://www.npmjs.com/package/dsh-full-width-chat)
[![license: MIT](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE)

![Illustrative preview: a left-aligned chat and composer with a reserved band for the floating Session panel](docs/preview.png)

> Illustrative preview, not a capture of a private conversation.

A small, dependency-free DeepSeek Harness plugin that fills the main conversation from the left side of the center column and reserves a right-hand band for DSH's built-in floating Session panel (Environment, Context, Subagents, and similar cards).

## Why this plugin

- Uses the empty left side of the center column instead of centering a narrow transcript.
- Keeps the built-in floating Session panel clear at normal desktop widths.
- Reflows automatically when the left sidebar, the right sidebar, or the window changes width.
- Leaves embedded conversations, other pages, the header, the theme, and the sidebars untouched.
- Makes no model requests, opens no network connections, collects no data, and stores no settings.

## Install

From DSH's Plugin Manager, search for `dsh-full-width-chat`, or install it from npm:

```sh
dsh plugin --profile desktop add dsh-full-width-chat
```

Replace `desktop` with your profile name if you use a different DSH profile. Once the plugin is listed in the community catalog, it can also be installed from the dsh-market **Discover** page.

For local development, add the plugin directory through DSH's **Plugins → Add plugin**, or pass the directory to the same `dsh plugin ... add` command.

## Use

Open **Plugins**, find **Left-aligned wide chat**, and enable or disable it. It takes effect immediately for every session in the current DSH profile. Disabling it restores DSH's default adaptive width and any previously saved width preference.

No configuration keys are required.

## Layout details

The transcript keeps its normal 32 px left inset, while the composer keeps its 16 px left inset. On desktop widths the right-hand reserve is 304 CSS px, enough for DSH's 280 px Session-panel overlay and its 8 px edge offset with additional clearance.

The full reserve remains while the transcript can stay at least 400 px wide (a center column of at least 768 px). Below that, the reserve shrinks smoothly so the transcript keeps its 400 px minimum. The built-in width-drag handles are hidden and unavailable while the plugin is enabled.

The plugin changes only the main conversation's width variables and composer geometry. It does not modify DSH's installation, session data, model settings, credentials, or other plugins.

## Compatibility

Developed and verified with DeepSeek Harness `0.4.0-rc.1` on Windows Desktop. Other DSH versions are not yet tested.

## Uninstall

Disable or remove **Left-aligned wide chat** in **Plugins**. Removing the plugin restores DSH's original layout immediately; no stored data needs to be cleaned up.

## Source layout

| File | Purpose |
| --- | --- |
| `client.js` | Browser plugin: registers a zero-size style contribution in `shell.overlay` |
| `index.js` | Empty Host half required by the bundle |
| `cordis.patch.yml` | Inserts the bundle row |
| `locale/*.json` | Plugin Manager title and description |
| `icon.svg` | Plugin artwork |
| `screenshots.json` | Community-market preview declaration |

## License

[MIT](LICENSE) © Drin111
