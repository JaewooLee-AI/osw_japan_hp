import { isSupabaseConfigured, supabase } from "../lib/supabase";
import { HERO_BANNERS, PRODUCTS, type BannerItem, type Product, type ProductCategory } from "../data/catalog";
import { FAQS, NOTICES, REVIEWS, type FaqItem, type NoticeItem, type ReviewItem } from "../data/community";

const RECENT_KEY = "japanstory_recent_slugs";
const LOCAL_REVIEWS_KEY = "japanstory_local_reviews";
const LOCAL_INQUIRIES_KEY = "japanstory_local_inquiries";

export interface InquiryPayload {
  inquiry_type: "custom_quote" | "general" | "cancel_change";
  product_slug?: string;
  product_title?: string;
  customer_name: string;
  phone: string;
  email?: string;
  preferred_date?: string;
  duration?: string;
  travelers_count?: string;
  region?: string;
  budget_range?: string;
  message: string;
}

export interface InquiryResult {
  referenceNo: string;
  source: "supabase" | "local_preview";
  createdAt: string;
}

export type SupabaseStatus = "connected" | "permission_error" | "preview";

export async function checkSupabaseStatus(): Promise<SupabaseStatus> {
  if (!isSupabaseConfigured || !supabase) return "preview";
  try {
    const { error } = await supabase.from("products").select("id", { count: "exact", head: true });
    if (error) return "permission_error";
    return "connected";
  } catch {
    return "permission_error";
  }
}

export async function getBanners(slot: "hero" | "promo" | "popup" = "hero"): Promise<BannerItem[]> {
  if (isSupabaseConfigured && supabase) {
    try {
      const { data, error } = await supabase
        .from("banners")
        .select("*")
        .eq("slot", slot)
        .eq("active", true)
        .order("sort_order", { ascending: true });
      if (!error && data && data.length > 0) {
        return data.map((b) => ({
          id: String(b.id),
          slot: b.slot,
          eyebrow: b.eyebrow || "",
          title: b.title,
          subtitle: b.subtitle || "",
          image_url: b.image_url,
          link_url: b.link_url || "/packages",
          cta_label: "자세히 보기",
        }));
      }
    } catch {
      // Fallback to local seed
    }
  }
  return HERO_BANNERS.filter((b) => b.slot === slot);
}

export async function getProducts(filter?: {
  category?: ProductCategory;
  regionCode?: string;
  featuredOnly?: boolean;
}): Promise<Product[]> {
  let list: Product[] = PRODUCTS;

  if (isSupabaseConfigured && supabase) {
    try {
      let query = supabase
        .from("products")
        .select("*")
        .eq("active", true)
        .order("sort_order", { ascending: true });
      if (filter?.category) query = query.eq("category", filter.category);
      if (filter?.regionCode) query = query.eq("region_code", filter.regionCode);
      if (filter?.featuredOnly) query = query.eq("is_featured", true);
      const { data, error } = await query;
      if (!error && data && data.length > 0) {
        list = data as Product[];
        return list;
      }
    } catch {
      // Fallback to local seed
    }
  }

  return list.filter((item) => {
    if (filter?.category && item.category !== filter.category) return false;
    if (filter?.regionCode && item.region_code !== filter.regionCode) return false;
    if (filter?.featuredOnly && !item.is_featured) return false;
    return true;
  });
}

export async function getProductBySlug(slug: string): Promise<Product | null> {
  if (isSupabaseConfigured && supabase) {
    try {
      const { data, error } = await supabase
        .from("products")
        .select("*")
        .eq("slug", slug)
        .eq("active", true)
        .maybeSingle();
      if (!error && data) {
        return data as Product;
      }
    } catch {
      // Fallback
    }
  }
  return PRODUCTS.find((p) => p.slug === slug) || null;
}

export async function getReviews(regionName?: string): Promise<ReviewItem[]> {
  let localExtra: ReviewItem[] = [];
  try {
    const raw = localStorage.getItem(LOCAL_REVIEWS_KEY);
    if (raw) localExtra = JSON.parse(raw);
  } catch {
    localExtra = [];
  }

  if (isSupabaseConfigured && supabase) {
    try {
      let query = supabase.from("reviews").select("*").order("created_at", { ascending: false });
      if (regionName && regionName !== "전체") {
        query = query.eq("region_name", regionName);
      }
      const { data, error } = await query;
      if (!error && data && data.length > 0) {
        return data as ReviewItem[];
      }
    } catch {
      // Fallback
    }
  }

  const merged = [...localExtra, ...REVIEWS];
  if (regionName && regionName !== "전체") {
    return merged.filter((r) => r.region_name === regionName);
  }
  return merged;
}

export async function createReview(payload: {
  author_name: string;
  region_name: string;
  title: string;
  content: string;
  rating: number;
  companions: string;
  product_slug?: string;
}): Promise<{ item: ReviewItem; source: "supabase" | "local_preview" }> {
  const newItem: ReviewItem = {
    id: `rev-${Date.now()}`,
    author_name: payload.author_name,
    region_name: payload.region_name,
    product_slug: payload.product_slug,
    title: payload.title,
    content: payload.content,
    rating: payload.rating,
    travel_date: new Date().toISOString().slice(0, 10),
    companions: payload.companions || "가족여행",
    view_count: 1,
  };

  if (isSupabaseConfigured && supabase) {
    try {
      const { data, error } = await supabase
        .from("reviews")
        .insert({
          author_name: newItem.author_name,
          region_name: newItem.region_name,
          product_slug: newItem.product_slug || null,
          title: newItem.title,
          content: newItem.content,
          rating: newItem.rating,
          travel_date: newItem.travel_date,
          companions: newItem.companions,
        })
        .select()
        .single();
      if (!error && data) {
        return { item: data as ReviewItem, source: "supabase" };
      }
    } catch {
      // Fallback to localStorage
    }
  }

  try {
    const raw = localStorage.getItem(LOCAL_REVIEWS_KEY);
    const list: ReviewItem[] = raw ? JSON.parse(raw) : [];
    list.unshift(newItem);
    localStorage.setItem(LOCAL_REVIEWS_KEY, JSON.stringify(list));
  } catch {
    // ignore storage quota errors
  }
  return { item: newItem, source: "local_preview" };
}

export async function getNotices(): Promise<NoticeItem[]> {
  if (isSupabaseConfigured && supabase) {
    try {
      const { data, error } = await supabase
        .from("notices")
        .select("*")
        .order("is_pinned", { ascending: false })
        .order("published_at", { ascending: false });
      if (!error && data && data.length > 0) {
        return (data as NoticeItem[]).map((row) => {
          const t = row.title || "";
          const match = NOTICES.find(
            (loc) =>
              loc.title === t ||
              (t.includes("돈키호테") && loc.title.includes("돈키호테")) ||
              (t.includes("현수막") && loc.title.includes("현수막")) ||
              (t.includes("소도시") && loc.title.includes("소도시"))
          );
          return {
            ...row,
            image_url: row.image_url || match?.image_url,
            external_link: row.external_link || match?.external_link,
          };
        });
      }
    } catch {
      // Fallback
    }
  }
  return NOTICES;
}

export async function getFaqs(): Promise<FaqItem[]> {
  if (isSupabaseConfigured && supabase) {
    try {
      const { data, error } = await supabase.from("faqs").select("*").order("sort_order", { ascending: true });
      if (!error && data && data.length > 0) {
        return data as FaqItem[];
      }
    } catch {
      // Fallback
    }
  }
  return FAQS;
}

export async function submitInquiry(payload: InquiryPayload): Promise<InquiryResult> {
  const createdAt = new Date().toISOString();
  const refPrefix = payload.inquiry_type === "cancel_change" ? "CX" : "JS";
  const fallbackRef = `${refPrefix}-${createdAt.slice(2, 10).replace(/-/g, "")}-${Math.floor(1000 + Math.random() * 9000)}`;

  if (isSupabaseConfigured && supabase) {
    try {
      const { data, error } = await supabase
        .from("inquiries")
        .insert({
          inquiry_type: payload.inquiry_type,
          product_slug: payload.product_slug || null,
          product_title: payload.product_title || null,
          customer_name: payload.customer_name,
          phone: payload.phone,
          email: payload.email || "",
          preferred_date: payload.preferred_date || "",
          duration: payload.duration || "",
          travelers_count: payload.travelers_count || "",
          region: payload.region || "",
          budget_range: payload.budget_range || "",
          message: payload.message,
        })
        .select("id, created_at")
        .single();
      if (!error && data) {
        return {
          referenceNo: String(data.id).slice(0, 8).toUpperCase(),
          source: "supabase",
          createdAt: data.created_at || createdAt,
        };
      }
    } catch {
      // Fallback
    }
  }

  try {
    const raw = localStorage.getItem(LOCAL_INQUIRIES_KEY);
    const arr = raw ? JSON.parse(raw) : [];
    arr.unshift({ ...payload, referenceNo: fallbackRef, createdAt });
    localStorage.setItem(LOCAL_INQUIRIES_KEY, JSON.stringify(arr.slice(0, 20)));
  } catch {
    // ignore
  }
  return { referenceNo: fallbackRef, source: "local_preview", createdAt };
}

export function recordRecentProduct(slug: string): void {
  try {
    const raw = localStorage.getItem(RECENT_KEY);
    const list: string[] = raw ? JSON.parse(raw) : [];
    const next = [slug, ...list.filter((s) => s !== slug)].slice(0, 8);
    localStorage.setItem(RECENT_KEY, JSON.stringify(next));
    window.dispatchEvent(new CustomEvent("japanstory:recent-updated"));
  } catch {
    // ignore
  }
}

export function getRecentProducts(): Product[] {
  try {
    const raw = localStorage.getItem(RECENT_KEY);
    const slugs: string[] = raw ? JSON.parse(raw) : [];
    return slugs
      .map((s) => PRODUCTS.find((p) => p.slug === s))
      .filter((p): p is Product => Boolean(p));
  } catch {
    return [];
  }
}
