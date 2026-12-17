import { useEffect, useMemo, useState } from "react";
import { Link, useParams } from "react-router-dom";
import {
  ArrowLeft,
  CheckCircle2,
  Clock,
  MapPin,
  MessageCircle,
  Minus,
  Plus,
  ShieldCheck,
  Sliders,
  Sparkles,
  Users,
  XCircle,
} from "lucide-react";
import type { Product } from "../data/catalog";
import type { ReviewItem } from "../data/community";
import { COMPANY_INFO } from "../data/company";
import { getProductBySlug, getReviews, recordRecentProduct } from "../services/dataService";
import { QuoteForm } from "../components/QuoteForm";

const CUSTOM_OPTIONS = [
  "오전 10시 느긋한 출발",
  "온천·자유시간 1시간 추가",
  "아프리칸 사파리·체험 일정으로 교체",
  "스기노이·료칸 석식 업그레이드",
  "어르신·유모차 배리어프리 동선 우선",
] as const;

export function ProductDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);
  const [activeImg, setActiveImg] = useState("");
  const [relatedReviews, setRelatedReviews] = useState<ReviewItem[]>([]);

  // Live Customizer state (Stitch Screen 2)
  const [partySize, setPartySize] = useState(4);
  const [selectedOptions, setSelectedOptions] = useState<string[]>(["오전 10시 느긋한 출발"]);

  useEffect(() => {
    if (!slug) return;
    setLoading(true);
    getProductBySlug(slug)
      .then((item) => {
        setProduct(item);
        if (item) {
          setActiveImg(item.gallery_urls[0] || item.thumbnail_url);
          recordRecentProduct(item.slug);
          getReviews().then((revs) => {
            setRelatedReviews(
              revs.filter((r) => r.product_slug === item.slug || r.region_name === item.region_name).slice(0, 3)
            );
          });
        }
      })
      .finally(() => setLoading(false));
  }, [slug]);

  const toggleOption = (opt: string) => {
    setSelectedOptions((prev) =>
      prev.includes(opt) ? prev.filter((item) => item !== opt) : [...prev, opt]
    );
  };

  const customSummaryNote = useMemo(() => {
    if (!product) return "";
    const opts = selectedOptions.length > 0 ? selectedOptions.join(", ") : "기본 추천 일정";
    return `[${product.title}] ${partySize}인 기준 맞춤 일정 의뢰\n- 희망 조율 옵션: ${opts}`;
  }, [product, partySize, selectedOptions]);

  if (loading) {
    return (
      <div className="bg-[#0F1114] px-5 pb-20 pt-36 text-center text-sm text-white/70">
        여정 정보를 불러오는 중입니다...
      </div>
    );
  }

  if (!product) {
    return (
      <div className="mx-auto max-w-[1380px] px-5 pb-20 pt-36 text-center">
        <h1 className="font-serif-kr text-2xl font-medium text-[#141413]">상품을 찾을 수 없습니다</h1>
        <Link to="/packages" className="mt-4 inline-block rounded-xs bg-[#C23B4E] px-5 py-2.5 text-sm font-semibold text-white">
          전체 패키지 보러가기
        </Link>
      </div>
    );
  }

  const gallery = product.gallery_urls.length > 0 ? product.gallery_urls : [product.thumbnail_url];
  const isPerTeam = product.price_label.includes("팀당");
  const estimatedPerPerson =
    product.price_krw && isPerTeam ? Math.round(product.price_krw / partySize) : product.price_krw;

  return (
    <div>
      {/* Stitch Screen 2: Full-Bleed Split Editorial Hero (#0F1114) */}
      <section className="bg-[#0F1114] pt-20 text-[#F5F2EC]">
        <div className="mx-auto grid max-w-[1440px] lg:grid-cols-12">
          {/* Left Panel */}
          <div className="relative flex flex-col justify-between px-6 py-10 sm:px-10 lg:col-span-6 lg:py-14">
            <span
              aria-hidden="true"
              className="writing-vertical-rl pointer-events-none absolute right-6 top-10 hidden select-none font-serif-kr text-4xl font-light tracking-[0.3em] text-white/[0.05] xl:block"
            >
              別府物語
            </span>

            <div>
              <Link
                to={
                  product.category === "hotel"
                    ? "/suginoi"
                    : product.category === "day_tour"
                    ? "/day-tours"
                    : product.category === "golf"
                    ? "/golf"
                    : "/packages"
                }
                className="inline-flex items-center gap-1.5 text-xs font-medium text-white/65 hover:text-[#B89B6A]"
              >
                <ArrowLeft className="h-3.5 w-3.5" />
                전체 여정으로 돌아가기
              </Link>

              <div className="mt-5 flex flex-wrap items-center gap-2 text-[11px]">
                <span className="inline-flex items-center gap-1 rounded-xs border border-[#B89B6A]/45 px-2.5 py-1 font-semibold text-[#B89B6A]">
                  <MapPin className="h-3 w-3" />
                  {product.region_name}
                </span>
                {product.duration ? (
                  <span className="inline-flex items-center gap-1 rounded-xs bg-white/10 px-2.5 py-1 text-white/90">
                    <Clock className="h-3 w-3" />
                    {product.duration}
                  </span>
                ) : null}
                <span className="inline-flex items-center gap-1 text-white/75">
                  <ShieldCheck className="h-3.5 w-3.5 text-[#B89B6A]" />
                  벳푸 직영지사 검증 · 노쇼핑·노옵션·노팁
                </span>
              </div>

              <h1 className="mt-4 font-serif-kr text-2xl font-light leading-snug text-white sm:text-4xl">
                {product.title}
              </h1>
              <p className="mt-3 max-w-xl text-sm leading-relaxed text-white/75">{product.subtitle}</p>
            </div>

            {/* Transparent Per-Person / Team Pricing Estimator */}
            <div className="mt-8 rounded-xs border border-white/15 bg-[#171A20] p-5">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div>
                  <span className="text-[11px] font-semibold tracking-wider text-[#B89B6A] uppercase">
                    {isPerTeam ? `${partySize}인 가족 기준 1인 예상 요금` : "출발 기준 요금"}
                  </span>
                  <p className="tabular-nums mt-1 text-2xl font-semibold text-white">
                    {estimatedPerPerson ? `₩${estimatedPerPerson.toLocaleString()} ~` : product.price_label}
                    <span className="ml-2 text-xs font-normal text-white/60">
                      ({isPerTeam ? `팀 총액 ${product.price_label}` : "전용차량·가이드 포함 기준"})
                    </span>
                  </p>
                </div>

                <div className="flex items-center gap-2 rounded-xs border border-white/15 bg-[#0F1114] px-2.5 py-1.5">
                  <button
                    type="button"
                    onClick={() => setPartySize((n) => Math.max(2, n - 1))}
                    aria-label="인원 감소"
                    className="p-1 text-white/75 hover:text-white"
                  >
                    <Minus className="h-3.5 w-3.5" />
                  </button>
                  <span className="inline-flex min-w-[54px] items-center justify-center gap-1 font-mono text-xs font-bold text-white">
                    <Users className="h-3.5 w-3.5 text-[#B89B6A]" />
                    {partySize}명
                  </span>
                  <button
                    type="button"
                    onClick={() => setPartySize((n) => Math.min(10, n + 1))}
                    aria-label="인원 증가"
                    className="p-1 text-white/75 hover:text-white"
                  >
                    <Plus className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Right Gallery */}
          <div className="flex flex-col justify-between bg-[#171A20] p-4 sm:p-6 lg:col-span-6">
            <div className="aspect-[16/10] overflow-hidden rounded-xs bg-[#0F1114]">
              <img
                src={activeImg || product.thumbnail_url}
                alt={product.title}
                className="h-full w-full object-cover"
              />
            </div>
            {gallery.length > 1 ? (
              <div className="mt-3 flex gap-3 overflow-x-auto">
                {gallery.map((g, idx) => (
                  <button
                    key={`${g}-${idx}`}
                    type="button"
                    onClick={() => setActiveImg(g)}
                    className={`h-16 w-24 shrink-0 overflow-hidden rounded-xs border-2 transition ${
                      activeImg === g ? "border-[#C23B4E]" : "border-transparent opacity-60 hover:opacity-100"
                    }`}
                  >
                    <img src={g} alt="" className="h-full w-full object-cover" />
                  </button>
                ))}
              </div>
            ) : null}
          </div>
        </div>
      </section>

      {/* Main Content + Live Route Customizer */}
      <div className="mx-auto max-w-[1380px] px-5 py-14 sm:px-8">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="space-y-12 lg:col-span-8">
            {/* Highlights */}
            <section>
              <span className="text-[11px] font-semibold tracking-[0.22em] text-[#B89B6A] uppercase">
                KEY HIGHLIGHTS
              </span>
              <h2 className="mt-1.5 font-serif-kr text-2xl font-medium text-[#141413]">이 여정만의 핵심 매력</h2>
              <ul className="mt-5 grid gap-3 sm:grid-cols-2">
                {product.highlights.map((h) => (
                  <li key={h} className="flex items-start gap-2.5 rounded-xs border border-[#E3DDD2] bg-white p-4 text-sm">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#C23B4E]" />
                    <span>{h}</span>
                  </li>
                ))}
              </ul>
            </section>

            {/* Interactive Day-by-Day Route Customizer (Stitch Screen 2) */}
            <section>
              <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[#E3DDD2] pb-4">
                <div>
                  <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold tracking-[0.22em] text-[#C23B4E] uppercase">
                    <Sliders className="h-3.5 w-3.5" />
                    LIVE ITINERARY CUSTOMIZER
                  </span>
                  <h2 className="mt-1.5 font-serif-kr text-2xl font-medium text-[#141413]">
                    우리 가족에 맞게 일정을 조율해 보세요
                  </h2>
                </div>
                <span className="text-xs text-[#5C5750]">원하는 옵션을 클릭하면 우측 견적서에 자동 반영됩니다</span>
              </div>

              {/* Clickable Customization Chips */}
              <div className="mt-5 flex flex-wrap gap-2">
                {CUSTOM_OPTIONS.map((opt) => {
                  const active = selectedOptions.includes(opt);
                  return (
                    <button
                      key={opt}
                      type="button"
                      onClick={() => toggleOption(opt)}
                      className={`rounded-xs border px-3.5 py-2 text-xs font-medium transition ${
                        active
                          ? "border-[#C23B4E] bg-[#C23B4E] text-white"
                          : "border-[#E3DDD2] bg-white text-[#5C5750] hover:border-[#0F1114]"
                      }`}
                    >
                      {active ? "✓ " : "+ "}
                      {opt}
                    </button>
                  );
                })}
              </div>

              <div className="mt-6 space-y-4">
                {product.itinerary.map((day) => (
                  <div key={day.day} className="rounded-xs border border-[#E3DDD2] bg-white p-6">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="font-mono text-xs font-bold tracking-wider text-[#C23B4E]">
                        DAY {String(day.day).padStart(2, "0")}
                      </span>
                      {day.stay ? (
                        <span className="rounded-xs bg-[#F5F2EC] px-2.5 py-1 text-[11px] font-medium text-[#141413]">
                          숙박: {day.stay}
                        </span>
                      ) : null}
                    </div>
                    <h3 className="mt-2 font-serif-kr text-lg font-medium text-[#141413]">{day.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#5C5750]">{day.summary}</p>
                    {day.meals ? <p className="mt-3 text-xs font-medium text-[#B89B6A]">식사: {day.meals}</p> : null}
                  </div>
                ))}
              </div>
            </section>

            {/* Kaze-Style Local Director Recommendation Box */}
            <section className="rounded-xs border border-[#B89B6A]/45 bg-white p-7">
              <div className="flex items-center gap-2 text-xs font-semibold tracking-wider text-[#B89B6A] uppercase">
                <Sparkles className="h-4 w-4" />
                벳푸 직영지사 로컬 디렉터 추천 노트
              </div>
              <p className="mt-3 font-serif-kr text-base leading-relaxed text-[#141413]">
                “{product.region_name} 일정은 어르신이나 아이 컨디션에 따라 아침 출발 시간을 10시로 늦추고,
                숙소 체크인을 15시에 맞춰 노천온천과 저녁 식사 시간을 넉넉히 확보하는 것이 가장 만족도가 높았습니다.”
              </p>
              <p className="mt-2 text-xs text-[#5C5750]">— 일본스토리 벳푸 지사 전담 플래너 팀</p>
            </section>

            {/* Includes / Excludes */}
            <section className="grid gap-4 sm:grid-cols-2">
              <div className="rounded-xs border border-[#E3DDD2] bg-white p-6">
                <h3 className="flex items-center gap-1.5 text-sm font-bold text-[#0F1114]">
                  <CheckCircle2 className="h-4 w-4 text-[#B89B6A]" />
                  포함 사항
                </h3>
                <ul className="mt-3 space-y-1.5 text-xs leading-relaxed text-[#5C5750]">
                  {product.includes.map((inc) => (
                    <li key={inc}>• {inc}</li>
                  ))}
                </ul>
              </div>
              <div className="rounded-xs border border-[#E3DDD2] bg-white p-6">
                <h3 className="flex items-center gap-1.5 text-sm font-bold text-[#C23B4E]">
                  <XCircle className="h-4 w-4" />
                  불포함 사항
                </h3>
                <ul className="mt-3 space-y-1.5 text-xs leading-relaxed text-[#5C5750]">
                  {product.excludes.map((exc) => (
                    <li key={exc}>• {exc}</li>
                  ))}
                </ul>
              </div>
            </section>

            {/* Related Reviews */}
            {relatedReviews.length > 0 ? (
              <section>
                <h2 className="font-serif-kr text-xl font-medium text-[#141413]">다녀오신 가족의 실제 이야기</h2>
                <div className="mt-4 grid gap-4 sm:grid-cols-2">
                  {relatedReviews.map((rev) => (
                    <Link
                      key={rev.id}
                      to="/reviews"
                      className="rounded-xs border border-[#E3DDD2] bg-white p-5 hover:border-[#C23B4E]"
                    >
                      <span className="text-[11px] font-semibold text-[#B89B6A]">
                        {rev.region_name} · {rev.companions}
                      </span>
                      <h4 className="mt-1 font-serif-kr text-sm font-medium text-[#141413]">{rev.title}</h4>
                      <p className="mt-1.5 line-clamp-2 text-xs text-[#5C5750]">{rev.content}</p>
                    </Link>
                  ))}
                </div>
              </section>
            ) : null}
          </div>

          {/* Sticky Right Concierge Quote Card */}
          <aside className="lg:col-span-4">
            <div className="sticky top-24 space-y-4 rounded-xs border border-[#E3DDD2] bg-white p-6 shadow-sm">
              <div className="border-b border-[#E3DDD2] pb-4">
                <span className="text-[10px] font-semibold tracking-[0.2em] text-[#B89B6A] uppercase">
                  1-MINUTE BESPOKE QUOTE
                </span>
                <p className="tabular-nums mt-1 text-2xl font-semibold text-[#0F1114]">{product.price_label}</p>
                <p className="mt-1 text-xs text-[#5C5750]">
                  선택 옵션 {selectedOptions.length}건 · {partySize}인 기준으로 견적서에 반영됩니다.
                </p>
              </div>

              <QuoteForm
                compact
                productSlug={product.slug}
                productTitle={product.title}
                defaultRegion={product.region_name}
                defaultTravelers={`총 ${partySize}명 (가족/일행)`}
                defaultNote={customSummaryNote}
              />

              <a
                href={COMPANY_INFO.kakaoUrl}
                target="_blank"
                rel="noreferrer"
                className="flex w-full items-center justify-center gap-2 rounded-xs bg-[#FEE500] py-2.5 text-xs font-bold text-[#141413] transition hover:brightness-95"
              >
                <MessageCircle className="h-4 w-4" />
                카카오톡으로 바로 일정 상담하기
              </a>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
