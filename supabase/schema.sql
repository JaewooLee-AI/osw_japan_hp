-- =====================================================================
-- 일본스토리 (JapanStory) Supabase PostgreSQL Schema
-- Supabase Dashboard > SQL Editor 에서 실행해 주세요.
-- =====================================================================

create extension if not exists pgcrypto;

-- 1. 여행 상품 / 호텔 마스터 테이블
create table if not exists public.products (
  id uuid primary key default gen_random_uuid(),
  slug text unique not null,
  category text not null check (category in ('package', 'theme', 'golf', 'day_tour', 'hotel')),
  region_code text not null,
  region_name text not null,
  title text not null,
  subtitle text not null default '',
  badge text not null default '',
  duration text not null default '',
  price_krw integer,
  price_label text not null default '전화문의',
  thumbnail_url text not null,
  gallery_urls jsonb not null default '[]'::jsonb,
  highlights jsonb not null default '[]'::jsonb,
  itinerary jsonb not null default '[]'::jsonb,
  includes jsonb not null default '[]'::jsonb,
  excludes jsonb not null default '[]'::jsonb,
  tags text[] not null default '{}',
  is_featured boolean not null default false,
  sort_order integer not null default 100,
  active boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists idx_products_category_region on public.products (category, region_code) where active = true;
create index if not exists idx_products_featured on public.products (is_featured, sort_order) where active = true;

-- 2. 고객 여행후기 테이블
create table if not exists public.reviews (
  id uuid primary key default gen_random_uuid(),
  author_name text not null,
  region_name text not null,
  product_slug text,
  title text not null,
  content text not null,
  rating integer not null default 5 check (rating between 1 and 5),
  travel_date text not null default '',
  companions text not null default '가족여행',
  image_url text,
  view_count integer not null default 0,
  created_at timestamptz not null default now()
);

create index if not exists idx_reviews_created on public.reviews (created_at desc);

-- 3. 공지사항 및 프로모션 테이블
create table if not exists public.notices (
  id uuid primary key default gen_random_uuid(),
  category text not null default '공지',
  title text not null,
  summary text not null default '',
  content text not null,
  badge text not null default '',
  is_pinned boolean not null default false,
  published_at date not null default current_date,
  view_count integer not null default 0,
  created_at timestamptz not null default now()
);

-- 4. 자주묻는질문 (FAQ) 테이블
create table if not exists public.faqs (
  id uuid primary key default gen_random_uuid(),
  category text not null,
  question text not null,
  answer text not null,
  sort_order integer not null default 100,
  created_at timestamptz not null default now()
);

-- 5. 비회원 맞춤견적 / 상담 / 취소요청 테이블
create table if not exists public.inquiries (
  id uuid primary key default gen_random_uuid(),
  inquiry_type text not null check (inquiry_type in ('custom_quote', 'general', 'cancel_change')),
  product_slug text,
  product_title text,
  customer_name text not null,
  phone text not null,
  email text default '',
  preferred_date text default '',
  duration text default '',
  travelers_count text default '',
  region text default '',
  budget_range text default '',
  message text not null,
  status text not null default '접수완료',
  created_at timestamptz not null default now()
);

create index if not exists idx_inquiries_created on public.inquiries (created_at desc);

-- 6. 메인 배너 / 팝업 테이블
create table if not exists public.banners (
  id uuid primary key default gen_random_uuid(),
  slot text not null check (slot in ('hero', 'promo', 'popup')),
  title text not null,
  subtitle text not null default '',
  eyebrow text not null default '',
  image_url text not null,
  link_url text not null default '/packages',
  sort_order integer not null default 100,
  active boolean not null default true,
  created_at timestamptz not null default now()
);

-- =====================================================================
-- Row Level Security (RLS) 정책 — 로그인 없는 공개 서비스 기준
-- =====================================================================
alter table public.products enable row level security;
alter table public.reviews enable row level security;
alter table public.notices enable row level security;
alter table public.faqs enable row level security;
alter table public.inquiries enable row level security;
alter table public.banners enable row level security;

-- 공개 조회 허용
create policy "Public read active products" on public.products for select using (active = true);
create policy "Public read reviews" on public.reviews for select using (true);
create policy "Public read notices" on public.notices for select using (true);
create policy "Public read faqs" on public.faqs for select using (true);
create policy "Public read active banners" on public.banners for select using (active = true);

-- 비회원 견적/상담 접수 및 후기 작성 허용 (조회는 관리자 전용이므로 select 정책 미부여)
create policy "Public insert inquiries" on public.inquiries for insert with check (true);
create policy "Public insert reviews" on public.reviews for insert with check (true);

-- 추후 관리자(Admin) 전용 로그인 도입 시 authenticated 역할에 all 권한 추가 가능:
-- create policy "Admin manage all" on public.products for all to authenticated using (true) with check (true);

-- =====================================================================
-- Role GRANT 권한 (PostgREST / anon / service_role 접근 허용)
-- =====================================================================
grant usage on schema public to anon, authenticated, service_role;
grant select on public.products, public.banners, public.reviews, public.notices, public.faqs to anon, authenticated;
grant insert on public.inquiries, public.reviews to anon, authenticated;
grant all privileges on all tables in schema public to service_role;
grant all privileges on all sequences in schema public to service_role;
