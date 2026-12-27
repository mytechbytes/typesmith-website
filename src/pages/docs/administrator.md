---
layout: ../../layouts/Docs.astro
title: "Administrator guide"
description: "Users, keys, approval, limits, backup and upgrades."
---

# Administrator guide

## The first admin

Admins are made only on the server's machine. The password is asked for, never typed on the command line.

```sh
typesmith-server user create admin --role admin
```

`service install --admin <name>` makes the first admin for you. To run other commands against an [installed service](/docs/infrastructure), name its settings file with `--config`. On Linux, for the whole computer, also run them as its user:

```sh
sudo -u typesmith typesmith-server user create admin --role admin --config /etc/typesmith/config.toml
```

Without a service, run commands from the folder that holds the data, or name it with `--config`. On Windows the program is `.\typesmith-server.exe`.

## Users and roles

![Users in the admin page.](/screens/admin-users.png)

| Role | Render | Publish | Approve | Manage |
| --- | --- | --- | --- | --- |
| Viewer | Yes | | | |
| Publisher | Yes | Yes | | |
| Approver | Yes | | Yes | |
| Admin | Yes | Yes | Yes | Yes |

A sign-in lasts 12 hours. Passwords have at least 8 characters, and five wrong ones make that name wait a minute.

## Keys for programs

![Keys in the admin page.](/screens/admin-keys.png)

Make a key under **Keys** with read, write and approve as needed. It is shown once. Revoking it works at once. Give each program its own key. Keys do not expire.

```sh
typesmith-server key create --read --name billing
typesmith-server key create --admin --name ops
typesmith-server key list
typesmith-server key revoke 1a2b3c4d
```

## Approval

Decide whether published versions wait to be accepted. It is on unless you turn auto-approve on, for the server under **Settings** or for one report on its page.

## Limits and restart

**Settings** changes workers, time and size limits and job retention, then restarts in place. The listen address, data folder, S3 and `config.toml` connections are changed in the file.

## Watching it

- Logs: `journalctl -u typesmith-server` on Linux, `docker logs` in Docker, and a log file for a service on [macOS or Windows](/docs/infrastructure).
- `GET /metrics` with a publish key gives Prometheus text: renders, jobs, times and busy workers.
- **Jobs** shows failures and whether deliveries were sent.

## Backup and restore

```sh
typesmith-server backup typesmith-backup.zip
typesmith-server restore typesmith-backup.zip
```

A backup can be taken while the server runs. It leaves out `config.toml`, finished PDFs and `secret.key`, the file that opens stored passwords. **Keep a copy of `secret.key` apart from your backups**, or add `--with-key` and guard the backup. Restore into an empty data folder.

## Upgrading

Take a backup first. For an installed service, run `service install` again from the new program, or use **Install version …** in [Server Manager](/docs/server-manager). Otherwise stop the server, replace the program and start it again.
