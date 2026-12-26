---
layout: ../../../layouts/Docs.astro
title: "Export, print and publish"
description: "PDF, pictures, printing, report files and publishing to a server."
---

# Export, print and publish

## Export

![The Export window.](/screens/studio-export.jpg)

**File → Export** (⌘E or Ctrl+E) writes PDF, PDF/A-2b or 3b, PNG, JPEG or SVG, for all pages or some (`1-3, 5`). PDF/A output has not been checked with a validator. There is no export to Word or HTML.

## Print

**Print** opens a PDF in your system's viewer; print it from there.

## Publish to a server

![The Publish window.](/screens/studio-publish.jpg)

1. Save the document.
2. **File → Publish…**
3. Give the server's address, a username and password **or** a key, a name and a version such as `1.0.0`.
4. Publish. Studio shows what was sent and an example request.

A new version usually **waits to be approved** before it is used. See [Templates and approval](/docs/server/templates).

Studio sends the document, what it reads, its schema and queries, the packages used, and fonts from your computer that appear on a page. Check that those fonts' licences allow copying them to a server. Sample data is not sent. Use an `https` address for any server that is not on your computer.
