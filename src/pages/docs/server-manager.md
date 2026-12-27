---
layout: ../../layouts/Docs.astro
title: "Server Manager"
description: "A desktop app for looking after servers, and for running one on this computer."
---

# Server Manager

The admin page as a desktop app, for people who look after several servers. It also carries the server, and can run it in the background on your own computer.

![Server Manager on Linux, signed in to a server.](/screens/manager.jpg)

## Use it

1. [Install](/docs/install) it on your own computer. To manage a server elsewhere, it does not need to be on that machine.
2. Give the server's address, then a username and password, or a key.
3. The same pages as the [admin page](/docs/administrator) appear.

It remembers the last 20 addresses, never the password or key. It warns when an address on another computer is not `https`. To change servers, sign out.

## Run a server on this computer

Above the sign-in form, the **This computer** panel sets up the server that came with the app. You need no separate download.

1. Under **Runs**, choose **For the whole computer, from start-up** or **Only while I am signed in**.
2. Give the port (8080 unless you change it), and a username and a password of at least 8 characters for the admin.
3. Press **Install**. For the whole computer, your system asks for an administrator's password.

The server listens on `127.0.0.1`, only for this computer. Once it is installed, the panel shows whether it is running, its version and address, and has:

- **Use this server**, to put its address in the sign-in form
- **Start**, **Stop** and **Restart**
- **Install version …**, when the app carries a different version from the one installed
- **Uninstall**, which keeps the templates, users and settings

Closing Server Manager leaves the server running. On Linux, a whole-computer service needs `pkexec` to ask for the administrator's password, and any service needs `systemd`.

> **Tried so far:** the panel's **Install** button has not been tried by hand. The service commands it uses have been tried on macOS for the signed-in user and on Linux for both kinds, not on macOS for the whole computer and not on Windows.

## macOS, Windows and Linux

The app is the same on all three. On Windows it has not been tried in use.
