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

## Linux with systemd

The Linux download includes `config.toml` and `typesmith-server.service`.

```sh
sudo install -m 755 typesmith-server /usr/local/bin/
sudo useradd --system --home /var/lib/typesmith --shell /usr/sbin/nologin typesmith
sudo install -D -m 644 config.toml /etc/typesmith/config.toml
sudo install -m 644 typesmith-server.service /etc/systemd/system/
sudo systemctl daemon-reload && sudo systemctl enable --now typesmith-server
```

Passwords and S3 keys go in `/etc/typesmith/environment`, readable by root only. The unit file has not yet been run on a real `systemd` machine.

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

## macOS and Windows

There is no installer for a service on these. Run `typesmith-server serve --config config.toml` in a terminal, or have `launchd` (macOS) or Task Scheduler (Windows, at startup) run that command. Neither has been tried.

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
