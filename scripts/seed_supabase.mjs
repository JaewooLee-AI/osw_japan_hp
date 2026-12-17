#!/usr/bin/env node
/**
 * Server-side Supabase migration & storage upload helper for 일본스토리 (JapanStory).
 * Reads SUPABASE_URL and SUPABASE_service_role from .env (never exposed to browser).
 *
 * Usage:
 *   node scripts/seed_supabase.mjs --write-sql       # Generate supabase/seed.sql
 *   node scripts/seed_supabase.mjs --upload-storage  # Create public bucket 'japanstory-images' and upload images
 *   node scripts/seed_supabase.mjs --seed-db         # Upsert catalog, banners, reviews, notices, faqs after schema.sql is applied
 */

import fs from "node:fs";
import path from "node:path";
import { createClient } from "@supabase/supabase-js";
import { HERO_BANNERS, PRODUCTS } from "../src/data/catalog.ts";
import { FAQS, NOTICES, REVIEWS } from "../src/data/community.ts";

const ROOT = path.resolve(import.meta.dirname, "..");

function loadDotEnv() {
  const envPath = path.join(ROOT, ".env");
  if (!fs.existsSync(envPath)) return {};
  const out = {};
  for (const line of fs.readFileSync(envPath, "utf-8").split(/\r?\n/)) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith("#") || !trimmed.includes("=")) continue;
    const eq = trimmed.indexOf("=");
    const k = trimmed.slice(0, eq).trim();
    const v = trimmed.slice(eq + 1).trim().replace(/^['"]|['"]$/g, "");
    out[k] = v;
  }
  return out;
}

function sqlStr(val) {
  if (val === null || val === undefined) return "null";
  return "'" + String(val).replace(/'/g, "''") + "'";
}

function sqlJson(val) {
  return sqlStr(JSON.stringify(val)) + "::jsonb";
}

function sqlTextArray(arr) {
  if (!arr || arr.length === 0) return "'{}'::text[]";
  return "ARRAY[" + arr.map(sqlStr).join(", ") + "]::text[]";
}

function writeSeedSql() {
  const lines = [
    "-- =====================================================================",
    "-- 일본스토리 (JapanStory) 초기 데이터 시드 SQL",
    "-- supabase/schema.sql 실행 후 실행하세요. (중복 slug 시 자동 업데이트)",
    "-- =====================================================================",
    "",
  ];

  for (const p of PRODUCTS) {
    lines.push(
      `insert into public.products (slug, category, region_code, region_name, title, subtitle, badge, duration, price_krw, price_label, thumbnail_url, gallery_urls, highlights, itinerary, includes, excludes, tags, is_featured, sort_order) values (${sqlStr(p.slug)}, ${sqlStr(p.category)}, ${sqlStr(p.region_code)}, ${sqlStr(p.region_name)}, ${sqlStr(p.title)}, ${sqlStr(p.subtitle)}, ${sqlStr(p.badge)}, ${sqlStr(p.duration)}, ${p.price_krw ?? "null"}, ${sqlStr(p.price_label)}, ${sqlStr(p.thumbnail_url)}, ${sqlJson(p.gallery_urls)}, ${sqlJson(p.highlights)}, ${sqlJson(p.itinerary)}, ${sqlJson(p.includes)}, ${sqlJson(p.excludes)}, ${sqlTextArray(p.tags)}, ${p.is_featured}, ${p.sort_order}) on conflict (slug) do update set title = excluded.title, subtitle = excluded.subtitle, price_krw = excluded.price_krw, price_label = excluded.price_label, thumbnail_url = excluded.thumbnail_url, updated_at = now();`
    );
  }

  lines.push("");
  HERO_BANNERS.forEach((b, i) => {
    lines.push(
      `insert into public.banners (slot, eyebrow, title, subtitle, image_url, link_url, sort_order) values (${sqlStr(b.slot)}, ${sqlStr(b.eyebrow)}, ${sqlStr(b.title)}, ${sqlStr(b.subtitle)}, ${sqlStr(b.image_url)}, ${sqlStr(b.link_url)}, ${i + 1});`
    );
  });

  lines.push("");
  for (const r of REVIEWS) {
    lines.push(
      `insert into public.reviews (author_name, region_name, product_slug, title, content, rating, travel_date, companions, image_url, view_count) values (${sqlStr(r.author_name)}, ${sqlStr(r.region_name)}, ${sqlStr(r.product_slug)}, ${sqlStr(r.title)}, ${sqlStr(r.content)}, ${r.rating}, ${sqlStr(r.travel_date)}, ${sqlStr(r.companions)}, ${sqlStr(r.image_url)}, ${r.view_count});`
    );
  }

  lines.push("");
  for (const n of NOTICES) {
    lines.push(
      `insert into public.notices (category, title, summary, content, badge, is_pinned, published_at, view_count) values (${sqlStr(n.category)}, ${sqlStr(n.title)}, ${sqlStr(n.summary)}, ${sqlStr(n.content)}, ${sqlStr(n.badge)}, ${n.is_pinned}, ${sqlStr(n.published_at)}, ${n.view_count});`
    );
  }

  lines.push("");
  FAQS.forEach((f, i) => {
    lines.push(
      `insert into public.faqs (category, question, answer, sort_order) values (${sqlStr(f.category)}, ${sqlStr(f.question)}, ${sqlStr(f.answer)}, ${i + 1});`
    );
  });

  const outPath = path.join(ROOT, "supabase", "seed.sql");
  fs.writeFileSync(outPath, lines.join("\n") + "\n", "utf-8");
  console.log(`Generated ${outPath} (${PRODUCTS.length} products, ${HERO_BANNERS.length} banners, ${REVIEWS.length} reviews, ${NOTICES.length} notices, ${FAQS.length} faqs)`);
}

function getContentType(filePath) {
  const ext = path.extname(filePath).toLowerCase();
  if (ext === ".png") return "image/png";
  if (ext === ".jpg" || ext === ".jpeg") return "image/jpeg";
  if (ext === ".gif") return "image/gif";
  if (ext === ".webp") return "image/webp";
  return "application/octet-stream";
}

function sanitizeStorageKey(relPath) {
  // Supabase Storage keys allow ASCII alphanumeric, /, -, _, .
  // Replace parentheses like (1) with _1_ so keys are strictly valid
  return relPath.replace(/\(/g, "_").replace(/\)/g, "");
}

async function uploadStorage(supabase) {
  const bucketName = "japanstory-images";
  const { data: buckets, error: listErr } = await supabase.storage.listBuckets();
  if (listErr) throw listErr;
  if (!buckets.some((b) => b.name === bucketName)) {
    const { error: createErr } = await supabase.storage.createBucket(bucketName, { public: true });
    if (createErr) throw createErr;
    console.log(`Created public storage bucket: ${bucketName}`);
  } else {
    console.log(`Storage bucket already exists: ${bucketName}`);
  }

  const folders = ["01_html_img", "02_html_inline_bg", "03_html_meta_icon"];
  let uploaded = 0;
  for (const folder of folders) {
    const dir = path.join(ROOT, "public", "images", folder);
    if (!fs.existsSync(dir)) continue;
    for (const fname of fs.readdirSync(dir)) {
      if (fname === ".DS_Store") continue;
      const fullPath = path.join(dir, fname);
      if (!fs.statSync(fullPath).isFile()) continue;
      const key = sanitizeStorageKey(`${folder}/${fname}`);
      const buf = fs.readFileSync(fullPath);
      const { error } = await supabase.storage.from(bucketName).upload(key, buf, {
        contentType: getContentType(fullPath),
        upsert: true,
      });
      if (error) {
        console.warn(`Failed upload ${key}: ${error.message}`);
      } else {
        uploaded += 1;
      }
    }
  }
  console.log(`Uploaded ${uploaded} active brand/content images to bucket '${bucketName}'.`);
}

async function seedDb(supabase) {
  const { error: pErr } = await supabase.from("products").upsert(
    PRODUCTS.map((p) => ({
      slug: p.slug,
      category: p.category,
      region_code: p.region_code,
      region_name: p.region_name,
      title: p.title,
      subtitle: p.subtitle,
      badge: p.badge,
      duration: p.duration,
      price_krw: p.price_krw,
      price_label: p.price_label,
      thumbnail_url: p.thumbnail_url,
      gallery_urls: p.gallery_urls,
      highlights: p.highlights,
      itinerary: p.itinerary,
      includes: p.includes,
      excludes: p.excludes,
      tags: p.tags,
      is_featured: p.is_featured,
      sort_order: p.sort_order,
    })),
    { onConflict: "slug" }
  );
  if (pErr) throw new Error(`products upsert failed: ${pErr.message}`);

  const { count: bCount } = await supabase.from("banners").select("*", { count: "exact", head: true });
  if (!bCount) {
    await supabase.from("banners").insert(
      HERO_BANNERS.map((b, i) => ({
        slot: b.slot,
        eyebrow: b.eyebrow,
        title: b.title,
        subtitle: b.subtitle,
        image_url: b.image_url,
        link_url: b.link_url,
        sort_order: i + 1,
      }))
    );
  }

  const { count: rCount } = await supabase.from("reviews").select("*", { count: "exact", head: true });
  if (!rCount) {
    await supabase.from("reviews").insert(
      REVIEWS.map((r) => ({
        author_name: r.author_name,
        region_name: r.region_name,
        product_slug: r.product_slug,
        title: r.title,
        content: r.content,
        rating: r.rating,
        travel_date: r.travel_date,
        companions: r.companions,
        image_url: r.image_url,
        view_count: r.view_count,
      }))
    );
  }

  const { count: nCount } = await supabase.from("notices").select("*", { count: "exact", head: true });
  if (!nCount) {
    await supabase.from("notices").insert(
      NOTICES.map((n) => ({
        category: n.category,
        title: n.title,
        summary: n.summary,
        content: n.content,
        badge: n.badge,
        is_pinned: n.is_pinned,
        published_at: n.published_at,
        view_count: n.view_count,
      }))
    );
  }

  const { count: fCount } = await supabase.from("faqs").select("*", { count: "exact", head: true });
  if (!fCount) {
    await supabase.from("faqs").insert(
      FAQS.map((f, i) => ({
        category: f.category,
        question: f.question,
        answer: f.answer,
        sort_order: i + 1,
      }))
    );
  }

  console.log("Supabase DB seeding completed.");
}

async function main() {
  const args = new Set(process.argv.slice(2));
  if (args.has("--write-sql") || args.size === 0) {
    writeSeedSql();
  }

  if (args.has("--upload-storage") || args.has("--seed-db")) {
    const env = loadDotEnv();
    const url = env.SUPABASE_URL || env.VITE_SUPABASE_URL;
    const serviceKey = env.SUPABASE_service_role;
    if (!url || !serviceKey) {
      throw new Error("Missing SUPABASE_URL or SUPABASE_service_role in .env");
    }
    const supabase = createClient(url, serviceKey);
    if (args.has("--upload-storage")) {
      await uploadStorage(supabase);
    }
    if (args.has("--seed-db")) {
      await seedDb(supabase);
    }
  }
}

main().catch((err) => {
  console.error(err.message || err);
  process.exit(1);
});
