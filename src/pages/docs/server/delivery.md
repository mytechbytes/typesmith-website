---
layout: ../../../layouts/Docs.astro
title: "Email and webhooks"
description: "Send finished files and tell other systems."
---

# Email and webhooks

Nothing is sent until you say how, and to where.

## Set it up

As an admin, open **Settings → Sending and signing**, choose **Set up here**, save, and restart from the same page. Then send a test.

![Settings for sending and signing.](/screens/admin-settings.png)

Or write it in `config.toml`:

```toml
public_url = "https://reports.example.com"

[email]
host = "smtp.example.com"
security = "starttls"
port = 587
username = "reports"
password_env = "SMTP_PASSWORD"
from = "Reports <reports@example.com>"
domains = ["example.com"]

[webhooks]
hosts = ["hooks.example.com"]
secret_env = "WEBHOOK_SECRET"
```

What is set up in the page takes the place of the same section of the file. Email has not yet been tried with a real mail server.

## Ask for delivery

```json
{ "template": "invoice", "params": { "month": "2026-05" },
  "deliver": { "email": ["accounts@example.com"], "subject": "May invoices",
               "webhooks": ["https://hooks.example.com/reports"] } }
```

Email is sent only when there is a file; a large one goes as a download link. Anyone with the link can read the file until it is removed.

## Check a webhook came from your server

Compute HMAC-SHA256, with your secret, over the `X-TypeSmith-Timestamp` value, a full stop and the body as received. Compare it with `X-TypeSmith-Signature` after `sha256=`, and refuse old timestamps.
