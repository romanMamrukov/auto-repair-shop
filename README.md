# Motorbase

Reusable vehicle, parts, and enquiry management platform for independent automotive businesses.

Motorbase is designed to replace one-off dealership websites with a configurable product core: a public inventory, a staff-oriented admin workflow, and a production path based on Supabase. The current repository is a **customer-validation build**, not a production system.

[View the D.A.R. Motors configuration](https://romanmamrukov.github.io/dar-motors/) · [Read the white-label guide](./WHITE_LABEL_GUIDE.md) · [Review the production checklist](./PRODUCTION_CHECKLIST.md)

## Product problem

Small workshops and vehicle sellers often publish stock through social posts, calls, and manually maintained listings. Updates depend on one person, enquiries are difficult to track, and each new website becomes another custom codebase.

Motorbase tests a repeatable alternative:

- staff can create and update inventory without editing source code;
- customers can browse vehicles and parts in LV, RU, or EN;
- enquiries move through explicit lead states;
- branding and business data can be configured for another operator;
- the validation build can later move to authenticated cloud storage without redesigning the product flow.

## Current capability

| Area | Implemented |
|---|---|
| Public experience | Home, vehicle inventory, parts inventory, details, filtering, enquiry flow |
| Staff workflow | Demo login, dashboard, create/edit/delete, image preview, stock and lead statuses |
| Inventory | Vehicles and parts with fitment, OEM/part data, condition, quantity, and compatibility notes |
| Localisation | LV / RU / EN public and admin interfaces |
| Production foundation | Supabase schema, RLS policies, Storage bucket migration, Zod validation |
| Delivery | Static GitHub Pages demo, Vercel-oriented production path, customer test and handover documents |

## Status and boundary

**Status:** validation MVP / white-label product foundation.

The demo intentionally stores changes in `localStorage`. Data is device-local, unauthenticated, and unsuitable for real customer or business records. Supabase assets are included as the production foundation but are not yet wired to the application repository layer.

The current Pages configuration still carries the D.A.R. Motors base path and branded demo assumptions. Separating generic Motorbase defaults from client configuration is an open productisation task.

## Architecture

- Next.js 15, React 19, TypeScript
- Tailwind CSS
- React Hook Form and Zod
- Vitest validation tests
- Supabase PostgreSQL, Auth, RLS, and Storage migration assets
- static export for the validation demo

```text
src/app/                 routes and page composition
src/components/          reusable public and admin UI
src/lib/                 copy, validation, and demo repository logic
supabase/migrations/     production database and access policies
public/                  static assets and Pages compatibility files
```

## Run locally

```bash
cp .env.example .env.local
npm install
npm run dev
```

Open the public application and `/admin`. Demo credentials are for browser-local validation only and must never be reused in production.

## Quality gates

```bash
npm run typecheck
npm run lint
npm test
npm run build
```

## Production gates

Before using Motorbase for real inventory or enquiries:

1. connect Supabase Auth, PostgreSQL, and Storage;
2. enforce RLS for every staff write and public read path;
3. move enquiry submission behind server-side validation, spam protection, and rate limiting;
4. compress and validate mobile image uploads;
5. remove public demo credentials and demo-mode fallbacks;
6. verify privacy, retention, and consent requirements;
7. add CI for type checking, linting, tests, and the production build;
8. separate reusable product configuration from each client deployment.

## Documentation

- [`CUSTOMER_TEST_PLAN.md`](./CUSTOMER_TEST_PLAN.md)
- [`CUSTOMER_FEEDBACK.md`](./CUSTOMER_FEEDBACK.md)
- [`PRODUCTION_CHECKLIST.md`](./PRODUCTION_CHECKLIST.md)
- [`WHITE_LABEL_GUIDE.md`](./WHITE_LABEL_GUIDE.md)
- [`GITHUB_PAGES.md`](./GITHUB_PAGES.md)
- [`BUSINESS_DATA.md`](./BUSINESS_DATA.md)
- [`CHANGELOG_V0.4.md`](./CHANGELOG_V0.4.md)

## Security

Do not submit real personal data through the validation build. See [`SECURITY.md`](./SECURITY.md) for reporting guidance and the supported-use boundary.

## Licence

No open-source licence is currently declared. The source is public for evaluation; reuse or redistribution requires explicit permission until a licence is added.
