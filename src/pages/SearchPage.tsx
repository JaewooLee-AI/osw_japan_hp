import { useEffect, useMemo, useState, type FormEvent } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { Search } from "lucide-react";
import { PRODUCTS, type Product } from "../data/catalog";
import { NOTICES, REVIEWS, type NoticeItem, type ReviewItem } from "../data/community";
import { getNotices, getProducts, getReviews } from "../services/dataService";
import { ProductCard } from "../components/ProductCard";

export function SearchPage() {
  const [params, setParams] = useSearchParams();
  const q = (params.get("q") || "").trim();
  const [input, setInput] = useState(q);
  const [products, setProducts] = useState<Product[]>(PRODUCTS);
  const [notices, setNotices] = useState<NoticeItem[]>(NOTICES);
  const [reviews, setReviews] = useState<ReviewItem[]>(REVIEWS);

  useEffect(() => {
    setInput(q);
  }, [q]);

  useEffect(() => {
    getProducts().then(setProducts).catch(() => {});
    getNotices().then(setNotices).catch(() => {});
    getReviews().then(setReviews).catch(() => {});
  }, []);

  const kw = q.toLowerCase();

  const matchedProducts = useMemo(() => {
    if (!kw) return products;
    return products.filter((p) =>
      [p.title, p.subtitle, p.region_name, p.badge, ...p.tags].join(" ").toLowerCase().includes(kw)
    );
  }, [products, kw]);

  const matchedReviews = useMemo(() => {
    if (!kw) return [];
    return reviews.filter((r) => [r.title, r.content, r.region_name].join(" ").toLowerCase().includes(kw));
  }, [reviews, kw]);

  const matchedNotices = useMemo(() => {
    if (!kw) return [];
    return notices.filter((n) => [n.title, n.summary, n.content].join(" ").toLowerCase().includes(kw));
  }, [notices, kw]);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setParams(input.trim() ? { q: input.trim() } : {});
  };

  return (
    <div className="mx-auto max-w-[1320px] px-4 py-12 sm:px-6">
      <div className="border-b border-[#E7E2DA] pb-8">
        <span className="text-xs font-bold tracking-widest text-[#C84B61] uppercase">SEARCH & SITEMAP</span>
        <h1 className="mt-2 font-serif-kr text-3xl font-semibold text-[#1C1917]">통합 검색</h1>
        <form onSubmit={handleSubmit} className="mt-5 flex max-w-xl gap-2">
          <input
            type="search"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="검색어를 입력하세요 (예: 스기노이, 비에이, 골프, 효도)"
            className="field-control"
          />
          <button
            type="submit"
            className="inline-flex shrink-0 items-center gap-1.5 rounded bg-[#1E4D4F] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#15393B]"
          >
            <Search className="h-4 w-4" />
            검색
          </button>
        </form>
      </div>

      <section className="mt-8">
        <h2 className="font-serif-kr text-xl font-semibold text-[#1C1917]">
          상품 검색 결과 ({matchedProducts.length}건)
        </h2>
        {matchedProducts.length === 0 ? (
          <p className="mt-4 text-sm text-[#57534E]">일치하는 상품이 없습니다. 다른 키워드로 검색하거나 1:1 맞춤견적을 요청해 보세요.</p>
        ) : (
          <div className="mt-5 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {matchedProducts.map((p) => (
              <ProductCard key={p.slug} product={p} />
            ))}
          </div>
        )}
      </section>

      {matchedReviews.length > 0 ? (
        <section className="mt-12">
          <h2 className="font-serif-kr text-xl font-semibold text-[#1C1917]">
            관련 여행후기 ({matchedReviews.length}건)
          </h2>
          <div className="mt-4 grid gap-4 md:grid-cols-2">
            {matchedReviews.map((r) => (
              <Link key={r.id} to="/reviews" className="rounded-lg border border-[#E7E2DA] bg-white p-4 hover:border-[#C84B61]">
                <span className="text-xs font-semibold text-[#1E4D4F]">{r.region_name}</span>
                <h3 className="mt-1 text-sm font-bold text-[#1C1917]">{r.title}</h3>
                <p className="mt-1 line-clamp-2 text-xs text-[#57534E]">{r.content}</p>
              </Link>
            ))}
          </div>
        </section>
      ) : null}

      {matchedNotices.length > 0 ? (
        <section className="mt-12">
          <h2 className="font-serif-kr text-xl font-semibold text-[#1C1917]">
            관련 공지·혜택 ({matchedNotices.length}건)
          </h2>
          <div className="mt-4 divide-y divide-[#E7E2DA] rounded-lg border border-[#E7E2DA] bg-white">
            {matchedNotices.map((n) => (
              <Link key={n.id} to="/community/notices" className="block px-5 py-3.5 text-sm font-medium hover:text-[#C84B61]">
                {n.title}
              </Link>
            ))}
          </div>
        </section>
      ) : null}
    </div>
  );
}
