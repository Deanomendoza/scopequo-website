# ScopeQuo website
Responsive static marketing website with real app captures and fictional demo identities. No app credentials or customer records are required.

## Cloudflare Pages deployment
- Production branch: `main`
- Framework preset: None
- Build command: `npm run build`
- Build output directory: `dist`
- Root directory: repository root (or the website folder if hosted inside another repo)

## Early access form
Create a Cloudflare D1 database named `scopequo-website-waitlist`. Run `migrations/0001_waitlist.sql` against that database. In Pages Settings → Bindings, add a D1 binding named `WAITLIST` selecting that database, then redeploy. This is separate from the mobile app and Supabase. Emails are stored in D1, not emailed automatically. The form honestly reports unavailability until the binding and table exist.

Query registrations with `SELECT email, created_at FROM early_access ORDER BY created_at DESC;` in D1 Studio. No advertising analytics or third-party form service is installed.

## Local preview
Run `npm run build`, then use a static server for `dist` to preview the layout. Test the form with Cloudflare Pages Functions and a D1 binding. Unconfigured storage must return 503, never false success.

## Content
Change public/index.html for copy; public/assets/styles.css for styles. Founder images currently use initials. Dean’s public LinkedIn is linked beneath his name. Demo screenshots are flattened to remove original test identities. No fake testimonials or verified live local-pricing claims.
