# A Garden For You

A botanical correspondence studio. Compose a letter with one of four animated specimens, preview the wax-sealed envelope, and share it through a link.

## Local preview

Requires Node.js 20.9 or later.

```sh
npm ci
npm run dev
```

Open http://localhost:3000. Run `npm run lint` and `npm run build` to verify the project.

## Vercel deployment

From the project root, run:

```sh
npx vercel --prod
```

Vercel detects Next.js automatically. The share preview uses the production hostname Vercel supplies to the build.

Letter data travels in the URL using UTF-8 and URL-safe Base64. Anyone with the link can read it. The app requires no database or credentials.
