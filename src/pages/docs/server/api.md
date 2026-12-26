---
layout: ../../../layouts/Docs.astro
title: "Render with the API"
description: "HTTP requests, keys and error answers."
---

# Render with the API

Every request carries a key or a sign-in token:

```sh
curl http://127.0.0.1:8080/api/v1/render \
  -H "Authorization: Bearer $KEY" \
  -H "Content-Type: application/json" \
  -d '{"template": "gst-invoice", "params": {"invoice_no": "A-1"}}' \
  -o invoice.pdf
```

In Windows PowerShell use `curl.exe`, and put the JSON in a file to avoid quoting trouble:

```powershell
curl.exe http://127.0.0.1:8080/api/v1/render -H "Authorization: Bearer $env:KEY" -H "Content-Type: application/json" -d "@request.json" -o invoice.pdf
```

| Field | Meaning |
| --- | --- |
| `template` | The report's name |
| `version` | Optional; the active one is used without it |
| `data` | The report's data as JSON, **or** |
| `params` | Values for the report's queries |
| `protect`, `sign` | See [Passwords and signing](/docs/server/security) |

The answer is the PDF, with `X-Template-Version` saying which version made it.

## Without a server running

```sh
typesmith-server render ./gst-invoice --data data.json -o invoice.pdf
```

## When it is refused

The answer is `{"error": …, "message": …, "problems": […]}`.

| Status | Meaning |
| --- | --- |
| 400 | The request or the data is wrong |
| 401 | No key, or one not in force |
| 404 | No template of that name, or a one-row query found nothing |
| 413 | The request or the PDF is over its limit |
| 422 | The template cannot be laid out |
| 502 | The database could not be asked |
| 503 | No worker became free in time |
| 504 | The render took too long |
