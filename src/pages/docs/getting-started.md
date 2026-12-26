---
layout: ../../layouts/Docs.astro
title: "Getting started"
description: "From installing Studio to rendering a report on a server."
---

# Getting started

You will write a document, fill it with data, and, if you want, render it on a server. Studio on its own is enough for the first two parts.

## 1. Install Studio

Download it for your system and follow [Install](/docs/install).

## 2. Make your first document

1. Open Studio and choose **File → New**, or **From template** to start from a sample.
2. Type on the page. This is **Design** view.
3. Use the **Home** tab for fonts, paragraphs and styles, and **Insert** for tables and pictures.
4. Save with ⌘S on macOS, or Ctrl+S on Windows and Linux.

The file you save is an ordinary Typst `.typ` file. Switch to **Source** to see its text.

![A document open in Studio's Design view.](/screens/studio-design.jpg)

## 3. Put data into it

1. Open the **Data** panel.
2. **Load JSON file…** with a sample of your data.
3. Insert fields into the page. They show as `{{name}}`.
4. To repeat a table row for every item, select the row and set it to repeat.

More in [Data and formulas](/docs/studio/data).

## 4. Export

Choose **File → Export** for PDF, PDF/A or pictures. See [Export, print and publish](/docs/studio/publish).

## 5. Render it on a server (optional)

![A report is published, approved, then rendered for each request.](/illustrations/approval.svg)

On the server's machine:

```sh
typesmith-server user create admin --role admin
typesmith-server serve
```

Then in Studio choose **File → Publish…**, give `http://127.0.0.1:8080`, your username and password, a name and a version. Open `http://127.0.0.1:8080/admin`, accept the version under **Approvals**, and ask for a PDF with the example request that Studio showed you:

```sh
curl http://127.0.0.1:8080/api/v1/render \
  -H "Authorization: Bearer $KEY" \
  -H "Content-Type: application/json" \
  -d '{"template": "my-report", "data": {}}' \
  -o report.pdf
```

`$KEY` is a key with read permission, made under **Keys** in the admin page.
