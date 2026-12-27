---
layout: ../../layouts/Docs.astro
title: "Install"
description: "Install Studio, Server Manager and the server on macOS, Windows and Linux."
---

# Install

Everything is on the [releases page](https://github.com/mytechbytes/typesmith-website/releases/latest).

![One download for each program and system.](/illustrations/platforms.svg)

| System | Studio and Server Manager | Server |
| --- | --- | --- |
| macOS (Apple Silicon) | `.dmg` | `…-macos-aarch64.tar.gz` |
| Windows (64-bit) | `.exe` installer | `…-windows-x86_64.zip` |
| Linux (x86-64) | `.deb`, `.rpm`, AppImage | `…-linux-x86_64.tar.gz` |

> **How well each has been tried:** macOS is used the most. Linux builds have been tried briefly. Windows builds have not been tried in use. No build is signed by a registered developer, so your system warns you the first time.

## macOS

1. Open the `.dmg` and drag the app to **Applications**.
2. Open it once. When macOS refuses, go to **System Settings → Privacy & Security** and choose **Open Anyway**.

There is no build for Intel Macs.

## Windows

1. Run the `.exe` installer.
2. In the SmartScreen notice choose **More info**, then **Run anyway**.

The apps use Microsoft Edge WebView2, which current Windows already has.

## Linux

The desktop apps need a distribution as new as Ubuntu 24.04 (glibc 2.39).

```sh
sudo apt install ./TypeSmith*Studio*_amd64.deb      # Debian, Ubuntu
sudo dnf install ./TypeSmith*Studio*.x86_64.rpm     # Fedora and others
chmod +x TypeSmith*Studio*.AppImage                 # or run the AppImage
```

To save database passwords, a keyring service such as GNOME Keyring or KWallet has to be running.

## The server

The server is one program with nothing else to install. Unpack it and run it.

**macOS**

```sh
tar xzf typesmith-server-1.1.0-macos-aarch64.tar.gz
cd typesmith-server-1.1.0-macos-aarch64
xattr -d com.apple.quarantine typesmith-server   # it is not signed
./typesmith-server serve
```

**Linux** (glibc 2.35 or later, such as Ubuntu 22.04)

```sh
tar xzf typesmith-server-1.1.0-linux-x86_64.tar.gz
cd typesmith-server-1.1.0-linux-x86_64
./typesmith-server serve
```

**Windows** (PowerShell)

```powershell
Expand-Archive typesmith-server-1.1.0-windows-x86_64.zip .
cd typesmith-server-1.1.0-windows-x86_64
.\typesmith-server.exe serve
```

It listens on `http://127.0.0.1:8080`, only for that computer.

## Run the server in the background

The server can install itself as a service, so that it keeps running without a terminal. Unpack it as above, then run one of these from its folder:

```sh
sudo ./typesmith-server service install --admin asha    # the whole computer
./typesmith-server service install --user --admin asha  # only while you are signed in
```

On Windows run `.\typesmith-server.exe service install` in a terminal opened as administrator, or add `--user`. Install asks for the admin's password. The service runs its own copy of the program, so you can delete the unpacked folder afterwards.

[Server Manager](/docs/server-manager) can do the same without a terminal: it comes with the server inside.

> **Tried so far:** on macOS, the service for the signed-in user; on Linux with `systemd`, both kinds. The whole-computer service on macOS and the service on Windows have not been tried.

The other commands, and where each system keeps the settings and data, are in the [Infrastructure guide](/docs/infrastructure). Docker is described there too.
