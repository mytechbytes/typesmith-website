# TypeSmith website

The introduction and download page for TypeSmith Studio, built with Astro.

```sh
npm install
npm run dev
npm run build
```

## Content

All text is in `src/data/`: `site.json`, `features.json`, `downloads.json` and
`contact.json`.

## Contact form

The form is the Pratham Desk `<pratham-form>` component. Put the form's public
key and the inquiry type's key in `src/data/contact.json`, and add the website's
address to the form's allowed websites in Pratham Desk. Without a key the page
says the form is being set up.

## Cloudflare

Deployed as a Worker with static assets. Production branch `main`, build command
`npm run build`, deploy command `npx wrangler deploy`.
