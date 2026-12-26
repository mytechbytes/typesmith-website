---
layout: ../../../layouts/Docs.astro
title: "Reports from a database"
description: "Connections on the server and queries in a report."
---

# Reports from a database

![The request carries parameters; the server runs the report's queries.](/illustrations/data.svg)

A report names a connection, such as `billing`. The server uses **its own** connection of that name, never the address or password from your computer, and refuses to publish a report naming one it does not have.

## Add a connection

In the admin page, **Connections** (admins only). It takes effect at once.

![The server's connections.](/screens/admin-connections.png)

- Give a database user that can only read.
- JSON, CSV, SQLite and certificate files are read only from the `connection-files` folder inside the data folder.
- Connections added here are kept with their passwords as written, in `connections.json` in the data folder. Guard it and your backups.

A PostgreSQL connection can also be written in `config.toml`. These are **not encrypted**, so use them only on one machine or a private network.

```toml
[connections.billing]
url = "postgres://report_reader@localhost:5432/billing"
password_env = "BILLING_PASSWORD"
```

## The report's side

```toml
connection = "billing"

[params]
invoice_no = { type = "text", required = true }

[queries]
invoice = { file = "queries/invoice.sql", rows = "one" }
items = { file = "queries/items.sql", rows = "many" }
```

Studio writes these for you from the [Data panel](/docs/studio/connections). Values are bound, never pasted into the SQL. A `one` query must find exactly one row.

## Run it from the admin page

**Run** takes the parameters as fields and makes one PDF or a batch.

![Running a report.](/screens/admin-run.png)
