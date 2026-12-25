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

The form is the Pratham Desk `<pratham-form>` component. In
`src/data/contact.json` set the form's public key and the inquiry type's key, and
in Pratham Desk add the website's address to the form's allowed websites. The
inquiry type needs a `message` field and a subtype for each topic (`change`,
`feedback`, `problem`, `other`). Without a key the form is shown with sending
switched off. Set `email` to also offer an address to write to.

## Cloudflare

Deployed as a Worker with static assets. Production branch `main`, build command
`npm run build`, deploy command `npx wrangler deploy`.
