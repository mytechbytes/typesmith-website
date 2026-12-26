---
layout: ../../../layouts/Docs.astro
title: "Database connections"
description: "Read report data from files, web services and databases."
---

# Database connections

![A report reads named queries from a connection.](/illustrations/data.svg)

A connection is only the source: its name, type, address and sign-in. A report refers to it **by name**, so the same report works against a test database on your computer and the real one on a server.

## Types

| Type | What it reads |
| --- | --- |
| JSON, CSV | A file, or for JSON text typed in |
| REST | `GET` or `POST`, with headers and a password, token or key |
| PostgreSQL, MySQL, MariaDB, SQL Server, SQLite, Oracle | One `SELECT` for each entry |
| MongoDB | An aggregation pipeline |

The Oracle driver is a beta. Oracle 12 or later is needed.

## Add a connection

![The Connections window.](/screens/studio-connections.jpg)

1. **File → Connections…**
2. Choose the type, fill in the address and sign-in, and **Test**.
3. Save. Passwords go to your system's keychain, never into the document.

> Give the connection a database user that can **only read**. This matters most for SQL Server, which has no read-only transaction.

## Use it in a report

1. In the **Data** panel choose the connection.
2. Add parameters, then entries: a name, one row or many, and the query. Write parameters as `:invoice_no`.
3. **Preview** shows the result as JSON. **Refresh data** puts it into the document.

```sql
select name, qty, rate from invoice_items where invoice_no = :invoice_no
```

Studio saves these settings as `report.toml` and `queries/` beside the document, so give each such report its own folder.

## One file

**File → Export Report File…** packs the document, what it uses and its connection into one `name.tsreport` file. The password is left out unless you tick **Include the password or token**.
