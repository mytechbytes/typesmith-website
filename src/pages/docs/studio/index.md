---
layout: ../../../layouts/Docs.astro
title: "TypeSmith Studio"
description: "The desktop designer."
---

# TypeSmith Studio

Studio writes like a word processor and lays out like a report designer. The document is a plain `.typ` file: nothing that prints is kept only in the app.

![Studio with its ribbon, side bars and a page.](/screens/studio-design.jpg)

## The window

- **Ribbon** — File, Home, Insert, Layout, References, Review, View, Window and Help.
- **Design and Source** — edit on the page, or edit the Typst text of the same file.
- **Side bars** — panels such as Structure, Properties, Data, Code and Comments. One opens on each side.
- **Search tools** — finds any button or menu item (⌘⇧P on macOS, Ctrl+Shift+P elsewhere).
- **Status bar** — page, word count, zoom.

## macOS, Windows and Linux

The app is the same on all three. What differs:

| | macOS | Windows | Linux |
| --- | --- | --- | --- |
| Shortcut key | ⌘ | Ctrl | Ctrl |
| Saved passwords | Keychain | Credential Manager | Secret Service (GNOME Keyring, KWallet) |
| Settings and recovery files | `~/Library/Application Support/org.typesmith.studio` | `%APPDATA%\org.typesmith.studio` | `~/.local/share/org.typesmith.studio` |

On Linux, at the default window size the right end of the Home tab can be slightly cut off; widen the window.
