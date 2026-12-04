# Byteless website

## Before pushing any UI change
1. `npm test` and `npm run type-check`.
2. `npm run check:mobile`: builds, opens the phone menu at 390px on three pages and fails if the
   panel does not cover the screen. It writes screenshots to `shots/` (gitignored). Look at them.
3. Screenshot any page you changed at phone (390px) and desktop width, and look before pushing.

## Gotchas
- Nothing `position: fixed` goes inside an element with `backdrop-filter`, `filter` or `transform`
  (the header has `backdrop-blur`). That ancestor becomes its containing block, which is how the
  phone menu ended up zero-height and see-through.
- Pushing to GitHub does not deploy. Deploy with
  `CLOUDFLARE_ACCOUNT_ID=7d2fe410d9f26b35214d7506221300f1 npx wrangler deploy` after `npm run build`.
