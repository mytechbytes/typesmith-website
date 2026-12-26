# TypeSmith website

The website of TypeSmith: introduction, downloads and guides, built with Astro and Tailwind CSS.

```sh
npm install
npm run dev
npm run build
```

## Content

The home and contact pages take their text from `src/data/`. The guides are
Markdown files in `src/pages/docs/`, listed in `src/data/docs.json`. Screenshots
are in `public/screens/` and illustrations in `public/illustrations/`.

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
