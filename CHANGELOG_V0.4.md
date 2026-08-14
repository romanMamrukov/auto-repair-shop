# D.A.R. Motors MVP v0.4

## Added
- LV / RU / EN language switch inside admin, including login, navigation, dashboard, vehicle form, parts form and lead table labels.
- Separate Parts inventory in admin.
- Parts category -> subcategory hierarchy.
- Part-specific fields: condition, part manufacturer, OEM number, part number, donor vehicle, compatible makes, compatible models, fitment year range, side/position, quantity, compatibility notes.
- Parts statuses: Draft / Available / Reserved / Sold.
- Parts image upload previews in demo mode.
- Public `/parts/` catalogue with category and make filters.
- Public `/part?id=...` detail page.
- Four realistic demo parts.
- Supabase production foundation for `parts` and `part_images`, including RLS policies and a dedicated storage bucket.
- Dashboard counts vehicles and parts separately and combines inventory status totals.

## Architecture
Vehicles and parts remain separate domain entities. This avoids nullable vehicle-only/part-only fields in one table and makes future search, compatibility and storage rules maintainable.
