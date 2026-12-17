-- =====================================================================
-- 일본스토리 (JapanStory) Supabase Role GRANT 설정
-- Supabase Dashboard > SQL Editor 에서 실행해 주세요.
-- =====================================================================

grant usage on schema public to anon, authenticated, service_role;
grant select on public.products, public.banners, public.reviews, public.notices, public.faqs to anon, authenticated;
grant insert on public.inquiries, public.reviews to anon, authenticated;
grant all privileges on all tables in schema public to service_role;
grant all privileges on all sequences in schema public to service_role;
