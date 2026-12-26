---
layout: ../../../layouts/Docs.astro
title: "Passwords and signing"
description: "Protected and signed PDFs."
---

# PDF passwords and signing

## Passwords

```json
{ "template": "payslip", "params": { "month": "2026-05" },
  "protect": { "password": "open-me", "print": false, "copy": false } }
```

PDFs are encrypted with AES-256. `print` and `copy` restrictions are only a request that some readers ignore. In a batch each record can have its own password, from a column of the report's query or of a CSV file; a record with none fails rather than going out unprotected.

## Signing

Set up the certificate and key under **Settings → Sending and signing**, or:

```toml
[signing]
certificate = "signing.pem"
key = "signing.key"     # PEM, not encrypted
reason = "Issued by Accounts"
```

Then add `"sign": true` to a render, job, batch or schedule.

- The key is RSA, P-256 or P-384 and begins `BEGIN PRIVATE KEY`. Anyone who can read it can sign as you.
- Readers trust the signature only if they trust the certificate. A self-made one shows as unknown until added.
- Keys held in hardware tokens or cloud signing services are not supported.
- Not yet tried: Adobe Reader, or a certificate from a certificate authority.
