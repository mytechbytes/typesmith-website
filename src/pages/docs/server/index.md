---
layout: ../../../layouts/Docs.astro
title: "TypeSmith Server"
description: "A self-hosted service that renders published reports."
---

# TypeSmith Server

A console program that renders reports with the same engine as Studio, so the server's PDF has the same layout as your preview. You host it; it needs no screen.

![Applications ask the server for PDFs; the server reads your database.](/illustrations/overview.svg)

![The server's admin page.](/screens/admin-overview.png)

## What it does

- Keeps every published version of a report, with approval, roll back and history
- Renders over HTTP or from the command line
- Reads report data from your database
- Runs in the background as a service
- Runs background jobs, batches and schedules
- Emails finished files and calls webhooks
- Protects PDFs with a password and signs them

## Start it

```sh
typesmith-server user create admin --role admin
typesmith-server serve
```

To keep it running in the background, [install it as a service](/docs/install) instead.

The admin page is at `http://127.0.0.1:8080/admin`. Everything the server keeps is in one **data folder**, `typesmith-data` unless you say otherwise. See [Install](/docs/install) for each system.

> The server speaks plain HTTP. Put HTTPS in front of it before another computer uses it. See the [Infrastructure guide](/docs/infrastructure).
