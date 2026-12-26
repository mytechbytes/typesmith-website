---
layout: ../../../layouts/Docs.astro
title: "Charts, subreports and shared blocks"
description: "Charts from data, master and detail blocks, and reusable pieces."
---

# Charts, subreports and shared blocks

All three are under **Insert → Report**. They are plain Typst that you can edit in Source view. Add the data first.

![The Insert chart window.](/screens/studio-chart.jpg)

## Charts

Bar, line and pie charts read a list from your data: choose the list, the column for labels and the column for values. Charts show one series, and many or long labels get crowded.

## Subreports

A subreport repeats a block for each row of one list, with the matching rows of another: for example each customer with their invoices.

## Shared blocks

A shared block is a piece you use in many documents, such as a letterhead or terms. Change it in the library and documents take the new copy when they are next opened, exported or published. A published version keeps its own copy. The library belongs to one computer.
