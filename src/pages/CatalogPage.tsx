import { useEffect, useMemo, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { SlidersHorizontal } from "lucide-react";
import {
  DAY_TOUR_REGIONS,
  GOLF_REGIONS,
  PACKAGE_REGIONS,
  PRODUCTS,
  type Product,
  type ProductCategory,
} from "../data/catalog";
import { getProducts } from "../services/dataService";
import { ProductCard } from "../components/ProductCard";

interface CatalogPageProps {
  category: ProductCategory;
}

const CATEGORY_META: Record<ProductCategory, { title: string; eyebrow: string; desc: string }> = {
  package: {
    eyebrow: "PRIVATE PACKAGES",
    title: "일본 단독 패키지 여행",
    desc: "노쇼핑·노옵션·노팁! 우리 가족·일행만을 위한 전용 차량과 가이드가 동행하는 권역별 맞춤 패키지입니다.",
  },
  theme: {
    eyebrow: "CURATED THEMES",
    title: "일본 테마여행 컬렉션",
    desc: "사케 양조장, 교토 정통 다도, 오키나와 푸른동굴 스노클링 등 취향이 담긴 특별한 일본 여행을 만나보세요.",
  },
  golf: {
    eyebrow: "JAPAN GOLF TOURS",
    title: "일본 프리미엄 골프여행",
    desc: "후쿠오카·오이타 스기노이 연계 3색 골프부터 나가사키, 동계 오키나와, 후지산 뷰 시즈오카 골프까지.",
  },
  day_tour: {
    eyebrow: "PRIVATE & SMALL GROUP",
    title: "일본 일일투어 (데이투어)",
    desc: "오사카·교토, 삿포로·비에이, 후쿠오카·벳푸에서 출발하는 100% 단독 프라이빗 또는 최대 8인 소그룹 투어입니다.",
  },
  hotel: {
    eyebrow: "RESORT & RYOKAN",
    title: "스기노이 호텔",
    desc: "벳푸 최대 5성급 온천 리조트 스기노이 호텔 직거래 예약.",
  },
};

export function CatalogPage({ category }: CatalogPageProps) {
  const { region } = useParams<{ region?: string }>();
  const [products, setProducts] = useState<Product[]>(PRODUCTS);
  const [sortBy, setSortBy] = useState<"default" | "price_asc" | "price_desc">("default");
  const [tourStyle, setTourStyle] = useState<"all" | "단독" | "모객">("all");

  useEffect(() => {
    getProducts({ category }).then(setProducts).catch(() => {});
    setTourStyle("all");
  }, [category]);

  const regionTabs = useMemo(() => {
    if (category === "package") return PACKAGE_REGIONS.map((r) => ({ code: r.code, name: r.name }));
    if (category === "golf") return GOLF_REGIONS;
    if (category === "day_tour") return DAY_TOUR_REGIONS;
    return [];
  }, [category]);

  const basePath =
    category === "package"
      ? "/packages"
      : category === "golf"
      ? "/golf"
      : category === "day_tour"
      ? "/day-tours"
      : "/theme";

  const filtered = useMemo(() => {
    let list = products.filter((p) => p.category === category);
    if (region) {
      list = list.filter((p) => p.region_code === region);
    }
    if (category === "day_tour" && tourStyle !== "all") {
      list = list.filter((p) => p.title.includes(tourStyle) || p.badge.includes(tourStyle));
    }
    if (sortBy === "price_asc") {
      list = [...list].sort((a, b) => (a.price_krw ?? 99999999) - (b.price_krw ?? 99999999));
    } else if (sortBy === "price_desc") {
      list = [...list].sort((a, b) => (b.price_krw ?? 0) - (a.price_krw ?? 0));
    }
    return list;
  }, [products, category, region, tourStyle, sortBy]);

  const meta = CATEGORY_META[category];

  return (
    <div className="mx-auto max-w-[1360px] px-5 py-14 sm:px-8">
      <div className="border-b border-[#E4DFD6] pb-8">
        <span className="text-[11px] font-semibold tracking-[0.22em] text-[#C23B4E] uppercase">{meta.eyebrow}</span>
        <h1 className="mt-2 font-serif-kr text-3xl font-medium text-[#141413] sm:text-4xl">{meta.title}</h1>
        <p className="mt-2.5 max-w-2xl text-sm leading-relaxed text-[#5C5750]">{meta.desc}</p>
      </div>

      {/* Region Tabs */}
      {regionTabs.length > 0 ? (
        <div className="mt-7 flex flex-wrap gap-2">
          <Link
            to={basePath}
            className={`rounded-xs px-4 py-2 text-xs font-semibold transition ${
              !region
                ? "bg-[#0F1114] text-white"
                : "border border-[#E3DDD2] bg-white text-[#5C5750] hover:border-[#C23B4E]"
            }`}
          >
            전체 권역
          </Link>
          {regionTabs.map((tab) => (
            <Link
              key={tab.code}
              to={`${basePath}/${tab.code}`}
              className={`rounded-xs px-4 py-2 text-xs font-semibold transition ${
                region === tab.code
                  ? "bg-[#C23B4E] text-white"
                  : "border border-[#E3DDD2] bg-white text-[#5C5750] hover:border-[#C23B4E]"
              }`}
            >
              {tab.name}
            </Link>
          ))}
        </div>
      ) : null}

      {/* Filter & Sort Toolbar */}
      <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-y border-[#E4DFD6] py-3.5">
        <div className="flex flex-wrap items-center gap-3">
          <span className="text-xs font-semibold text-[#57534E]">
            총 <strong className="text-[#1C1917]">{filtered.length}</strong>개 상품
          </span>
          {category === "day_tour" ? (
            <div className="flex items-center gap-1.5 border-l border-[#E7E2DA] pl-3">
              {[
                { v: "all", l: "전체" },
                { v: "단독", l: "단독 프라이빗" },
                { v: "모객", l: "소그룹 모객" },
              ].map((opt) => (
                <button
                  key={opt.v}
                  type="button"
                  onClick={() => setTourStyle(opt.v as typeof tourStyle)}
                  className={`rounded px-2.5 py-1 text-xs font-semibold ${
                    tourStyle === opt.v
                      ? "bg-[#1E4D4F] text-white"
                      : "bg-[#F3EFEA] text-[#57534E] hover:text-[#1C1917]"
                  }`}
                >
                  {opt.l}
                </button>
              ))}
            </div>
          ) : null}
        </div>

        <div className="flex items-center gap-2">
          <SlidersHorizontal className="h-3.5 w-3.5 text-[#57534E]" />
          <select
            aria-label="상품 정렬"
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as typeof sortBy)}
            className="rounded border border-[#E7E2DA] bg-[#FAF8F5] px-2.5 py-1.5 text-xs font-medium text-[#1C1917]"
          >
            <option value="default">추천순</option>
            <option value="price_asc">낮은 가격순</option>
            <option value="price_desc">높은 가격순</option>
          </select>
        </div>
      </div>

      {/* Product Grid */}
      {filtered.length === 0 ? (
        <div className="mt-10 rounded-xl border border-[#E7E2DA] bg-white p-12 text-center">
          <p className="text-sm text-[#57534E]">선택하신 조건의 등록 상품이 아직 없습니다. 맞춤 일정으로 바로 견적을 받아보세요.</p>
          <Link
            to="/inquiry"
            className="mt-4 inline-block rounded bg-[#C84B61] px-5 py-2.5 text-xs font-semibold text-white"
          >
            1:1 맞춤견적 요청하기
          </Link>
        </div>
      ) : (
        <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((product) => (
            <ProductCard key={product.slug} product={product} />
          ))}
        </div>
      )}
    </div>
  );
}
