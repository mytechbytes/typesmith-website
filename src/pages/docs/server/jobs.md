---
layout: ../../../layouts/Docs.astro
title: "Jobs and batches"
description: "Renders in the background, one or thousands."
---

# Jobs and batches

![A query lists records; each becomes a PDF; you get a ZIP or one PDF.](/illustrations/batch.svg)

![Jobs in the admin page.](/screens/admin-jobs.png)

## Jobs

A job takes the same request as a render, sent to `POST /api/v1/jobs`. You get an id at once.

| Request | What it does |
| --- | --- |
| `GET /api/v1/jobs/{id}` | How it stands |
| `GET /api/v1/jobs/{id}/pdf` | The PDF, when `done` |
| `POST /api/v1/jobs/{id}/cancel`, `retry` | Cancel or queue again |

Accepted jobs survive a restart. A finished job and its PDF are removed after 24 hours (`job_hours`).

## Batches

```json
{ "template": "invoice", "output": "zip",
  "records": [
    { "name": "INV-1", "params": { "invoice_no": "INV-1" } },
    { "name": "INV-2", "params": { "invoice_no": "INV-2" } }
  ] }
```

Send it to `POST /api/v1/batches`. `output` is `zip` or `merged` (one PDF). Failed records are listed with why, and can be retried. Instead of listing records, a report can list them with its own query, or the **Run** page can read them from a CSV file.

The output is put together in memory: 10,000 invoices took about a minute and up to 1.7 GB on an 8-processor Mac.
