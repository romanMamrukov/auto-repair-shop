# White-label customization guide

This edition preserves the v0.4 functional scope and replaces the client-specific visual identity with a reusable neutral design.

## Rebrand for a new client

1. Replace `MOTORBASE` in `src/components/Brand.tsx`.
2. Replace public business copy and contact values in `src/app/page.tsx`.
3. Replace client name mentions in `src/lib/i18n.ts` and `src/lib/admin-i18n.ts`.
4. Replace demo assets under `public/cars` with client photography if required.
5. Keep the functional routes, stores, forms, validation and Supabase migration unchanged.

## Preserved functionality
- LV / RU / EN public and admin UI
- Vehicles inventory and vehicle detail
- Parts inventory, categories/subcategories and compatibility fields
- Admin create/edit/status workflows
- Leads
- Demo local persistence
- Supabase production foundation
- Desktop/tablet/mobile layouts
