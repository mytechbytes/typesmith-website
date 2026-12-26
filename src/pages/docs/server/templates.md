---
layout: ../../../layouts/Docs.astro
title: "Templates and approval"
description: "Publishing, versions, approval and roll back."
---

# Templates and approval

![Published, waiting, accepted, in use.](/illustrations/approval.svg)

## Publish

Publish from Studio ([how](/docs/studio/publish)), upload a `.tsreport` file under **Templates → Upload a report file**, or on the server's machine:

```sh
typesmith-server template publish ./gst-invoice --version 1.0.0
typesmith-server template publish ./gst-invoice --version 1.1.0 --draft
```

A published version never changes and its number is not used again. A draft can be published over and renders only when asked for by number.

## Approval

A version published over HTTP waits until someone with the approve permission accepts it. Until then the version in use goes on rendering. Publishing from the server's own command line is approved at once. Auto-approve can be turned on for the server, or per report.

![Versions waiting to be approved.](/screens/admin-approvals.png)

Open the waiting version, **preview** it with data, then **Accept** or **Reject** with a reason.

## Versions and roll back

![A report's versions and history.](/screens/admin-templates.png)

**Make active** goes back to any approved version. The history shows who published, accepted and activated each one.

```sh
typesmith-server template list
typesmith-server template history gst-invoice
typesmith-server template rollback gst-invoice
typesmith-server template tag gst-invoice 1.0.0 approved
```
