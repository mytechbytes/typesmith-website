---
layout: ../../../layouts/Docs.astro
title: "Schedules"
description: "Send reports at set times in a time zone."
---

# Schedules

![The Schedules page.](/screens/admin-schedules.png)

In the admin page choose **Schedules**, pick a report, when it runs and where it goes. **Preview** shows what it would make today without sending anything. **History** shows how the latest runs ended.

Over the API:

```json
{ "name": "Monday sales", "cron": "0 6 * * 1", "timezone": "Asia/Kolkata",
  "batch": { "template": "invoice", "output": "zip",
             "params": { "month": "$last_month" } } }
```

`cron` is minute, hour, day of month, month and day of week. `$date`, `$yesterday`, `$month` and `$last_month` are filled in for the day the run was due.

## Things to know

- Runs missed while the server was off are made up when it starts, up to 100 for each schedule.
- A schedule is paused when its maker's key is revoked or account disabled.
- Pausing does not make up missed runs.
