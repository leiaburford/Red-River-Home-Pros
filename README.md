# Red River Home Pros

Independent Northwest Louisiana home-services matching and quote network for construction and remodeling, HVAC, electrical, plumbing, roofing, water and mold restoration, tree removal, pest control, and fencing or concrete.

Covered cities: Shreveport, Bossier City, Benton, Haughton, Greenwood, Keithville, and Stonewall.

## Local development

```bash
npm install
npm run dev
```

The app uses Postgres when `DATABASE_URL` is set and a local PGlite database otherwise.

Brand and canonical URLs come from `SITE_NAME`, `NEXT_PUBLIC_SITE_URL`, and `SITE_URL`. If those URL variables are unset, the current request host is used, with `https://redriverhomepros.com` as the last fallback.

## Checks

```bash
npm run typecheck
npm test
npm run build
```
