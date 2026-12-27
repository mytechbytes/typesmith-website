---
layout: ../../layouts/Docs.astro
title: "Infrastructure guide"
description: "Sizing, services, Docker, HTTPS, storage and security."
---

# Infrastructure guide

![Clients reach a proxy that does HTTPS; the server uses a data folder, your database and optionally S3.](/illustrations/architecture.svg)

## What you need

| Piece | Needed | Notes |
| --- | --- | --- |
| One machine | Yes | Linux is the intended home. One server for each data folder |
| Disk for the data folder | Yes | SQLite, templates, keys, job files. Local disk |
| Reverse proxy with HTTPS | For any network use | The server speaks plain HTTP |
| Database | For database reports | Reached from the server |
| S3-compatible bucket | No | For job PDFs only |
| Mail server | For email | SMTP with TLS |

## Sizing

Measured with a release build for a one-page report with a 40-row table, on eight Apple Silicon processors in an Ubuntu container: about 700 renders a second one at a time and 2,370 a second eight at a time. A large merged batch needs memory, about 1.7 GB for 10,000 pages. Measure with your own reports.

## Run as a service

The server installs itself to run in the background:

```sh
sudo typesmith-server service install --admin asha    # the whole computer
typesmith-server service install --user --admin asha  # while you are signed in
```

On Windows run these in a terminal opened as administrator, or add `--user`. Install asks for the admin's password. `--listen` sets the address, `127.0.0.1:8080` unless you give one. Settings that are already there are never written over.

```sh
typesmith-server service status       # add --user for your own service
typesmith-server service stop
typesmith-server service start
typesmith-server service restart
typesmith-server service uninstall    # keeps the settings and data
```

`stop`, `start`, `restart` and `uninstall` need `sudo` or an administrator terminal for the whole computer.

The service runs its own copy of the program. To update it, run `install` again from the newer program.

| | Whole computer | Signed-in user |
| --- | --- | --- |
| Linux | `systemd`, as the account `typesmith`; `/etc/typesmith` and `/var/lib/typesmith` | a user unit; `~/.local/share/typesmith-server` |
| macOS | `launchd` daemon, as `_typesmith`; `/Library/Application Support/TypeSmith Server` | a launch agent; `~/Library/Application Support/TypeSmith Server` |
| Windows | a service, as `LocalService`; `%ProgramData%\TypeSmith Server` | a task at sign-in; `%LOCALAPPDATA%\TypeSmith Server` |

**What it prints:** on Linux, `journalctl -u typesmith-server` (add `--user` for your own service). On macOS it is in `Library/Logs/TypeSmith Server`, on Windows in `log` in the service's folder; those two files are not trimmed.

- A Linux user's service stops when you sign out, unless `loginctl enable-linger` is on.
- On Windows, stopping does not wait for renders in hand; jobs are queued again at the next start.

The Linux download also includes `typesmith-server.service`, with the steps to install it by hand at its head. Passwords and S3 keys go in `/etc/typesmith/environment`, readable by root only.

> **Tried so far:** on macOS, the service for the signed-in user. On Debian 12 with `systemd`, in a container, both kinds, including a reboot. The whole-computer service on macOS and the service on Windows have not been tried.

## Docker

The image is built from the source code; none is published.

```sh
git clone https://github.com/mytechbytes/typesmith
cd typesmith
docker build -t typesmith-server .
docker run -d --name typesmith -p 127.0.0.1:8080:8080 -v typesmith-data:/data typesmith-server
docker exec -it typesmith typesmith-server user create admin --role admin
```

Add `--build-arg LTO=thin` if the build runs out of memory.

## HTTPS

With [Caddy](https://caddyserver.com), which gets certificates itself:

```
reports.example.com {
    reverse_proxy 127.0.0.1:8080
}
```

With nginx, inside your TLS `server` block (allow for large uploads):

```
location / {
    client_max_body_size 50m;
    proxy_read_timeout 120s;
    proxy_pass http://127.0.0.1:8080;
}
```

Set `public_url` to the outside address so download links work. Turn the admin page off with `admin_page = false` if only the API should be reachable.

## Settings file

```toml
data_dir = "/var/lib/typesmith"
listen = "127.0.0.1:8080"
# workers = 4
# timeout_seconds = 30
# job_hours = 24

# [s3]
# bucket = "reports"
# region = "us-east-1"
# endpoint = "https://s3.example.com"
```

S3 keys come from `AWS_ACCESS_KEY_ID` and `AWS_SECRET_ACCESS_KEY`, or the machine's role. S3 has not yet been tried against a real service.

## Security checklist

- Run the server as its own user. A template is code.
- Keep it on `127.0.0.1` behind the proxy.
- Give database users read access only.
- Protect the data folder and backups: they can contain connection passwords and, with `--with-key`, everything needed to read stored secrets.
- Publish only from people you trust, and keep approval on.
