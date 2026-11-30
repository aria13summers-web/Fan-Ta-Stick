# Fan Ta Stick

The Fan Ta Stick website is a Vite application.

## Local development

Install dependencies and start the development server:

```sh
npm install
npm run dev
```

Create a production build with:

```sh
npm run build
```

The generated site is written to `dist/`.

## Cloudflare Pages

Host this project on Cloudflare Pages. Connect the GitHub repository and use these project settings:

- Production branch: `main`
- Build command: `npm run build`
- Build output directory: `dist`

The Pages output directory is also set in [`wrangler.jsonc`](./wrangler.jsonc).
