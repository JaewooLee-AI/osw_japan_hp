import { useEffect, useMemo, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { ArrowRight, Award, ChevronLeft, ChevronRight, Compass, ExternalLink, Quote, ShieldCheck, Sparkles, Tag } from "lucide-react";
import { HERO_BANNERS, PRODUCTS, type Product, type ProductCategory } from "../data/catalog";
import { NOTICES, REVIEWS, type NoticeItem, type ReviewItem } from "../data/community";
import { COMPANY_INFO } from "../data/company";
import { getNotices, getProducts, getReviews } from "../services/dataService";
import { ProductCard } from "../components/ProductCard";
import { JapanRegionExplorer } from "../components/JapanRegionExplorer";
import { VehicleCalculator } from "../components/VehicleCalculator";

const COMPANIONS = ["3대 가족", "부모님 효도", "아이 동반", "프리미엄 골프"] as const;
const MOODS = ["노천온천", "숨은 소도시", "미식·료칸", "무장애 배리어프리"] as const;
const DURATIONS = ["2박 3일", "3박 4일", "일일투어"] as const;

const SEASONS = [
  {
    num: "01",
    season: "봄 · SPRING",
    title: "벚꽃과 후지산 녹차밭",
    desc: "가와구치호 벚꽃과 시즈오카 오부치 사사바의 청량한 봄 풍경",
    image: "/images/editorial/fuji-kawaguchi.jpg",
    to: "/packages/tokyo",
  },
  {
    num: "02",
    season: "여름 · SUMMER",
    title: "비에이와 미야코 블루",
    desc: "시원한 홋카이도 대자연과 산호빛 오키나와·미야코지마 휴양",
    image: "/images/editorial/miyakojima-bridge.jpg",
    to: "/packages/miyako",
  },
  {
    num: "03",
    season: "가을 · AUTUMN",
    title: "교토 단풍과 사케 양조장",
    desc: "붉게 물든 기요미즈데라·아라시야마와 깊은 교토 정원 산책",
    image: "/images/editorial/hero-kyoto.jpg",
    to: "/packages/osaka",
  },
  {
    num: "04",
    season: "겨울 · WINTER",
    title: "설경과 벳푸 노천온천",
    desc: "하얀 눈을 맞으며 즐기는 벳푸 스기노이와 오타루 설등 여정",
    image: "/images/editorial/sapporo-otaru.jpg",
    to: "/packages/kyushu",
  },
];

const SENSORY_CURATIONS = [
  {
    eyebrow: "OCEAN ONSEN",
    title: "바다와 맞닿은 노천온천",
    sub: "벳푸 스기노이 · 유후인 프라이빗 온천 료칸",
    image: "/images/editorial/yufuin-lake.jpg",
    to: "/suginoi",
    span: "lg:col-span-7",
  },
  {
    eyebrow: "THE BLACK 1%",
    title: "하이엔드 럭셔리 스테이",
    sub: "객실 내 전용 노천탕 · 가이세키 다이닝",
    image: "/images/editorial/hero-hokkaido.jpg",
    to: "/products/hokkaido-the-black-3n4d",
    span: "lg:col-span-5",
  },
  {
    eyebrow: "BARRIER-FREE",
    title: "계단 없는 배리어프리",
    sub: "휠체어·실버 세대도 편안한 무장애 여행",
    image: "/images/editorial/kagoshima-sakurajima.jpg",
    to: "/packages/value",
    span: "lg:col-span-5",
  },
  {
    eyebrow: "HIDDEN TOWNS",
    title: "우리끼리 숨은 소도시",
    sub: "시즈오카 · 나고야 시라카와고 · 다카마쓰",
    image: "/images/editorial/shirakawago.jpg",
    to: "/packages/nagoya",
    span: "lg:col-span-7",
  },
];

const SUGINOI_WINGS = [
  {
    key: "sora",
    name: "소라관",
    eng: "SORA WING",
    badge: "2023 NEW · 프리미엄",
    price: "₩320,000 ~",
    slug: "suginoi-sora",
    image: "/images/editorial/suginoi-pool.jpg",
    desc: "고지대에서 벳부만과 유후다케를 동시에 조망하는 프리미엄 동. 투숙객 전용 '테라스 & 다이닝 소라'와 최상층 소라유 온천을 누릴 수 있습니다.",
    highlights: ["전용 테라스 다이닝 소라 조·석식", "최상층 노천탕 소라유 무료", "아쿠아가든·타나유 전 시설 무료"],
  },
  {
    key: "niji",
    name: "니지관",
    eng: "NIJI WING",
    badge: "가족 실속 추천",
    price: "₩301,000 ~",
    slug: "suginoi-niji",
    image: "/images/editorial/yufuin-lake.jpg",
    desc: "온천 워터파크 아쿠아비트·아쿠아가든과 월드 뷔페 씨다팰리스 접근성이 가장 뛰어난 실속형 가족 객실입니다.",
    highlights: ["월드 뷔페 씨다팰리스 조·석식", "가족 다인실·유아 동반 최적 동선", "아쿠아비트·타나유 온천 무료"],
  },
  {
    key: "hoshi",
    name: "호시관",
    eng: "HOSHI WING",
    badge: "2025 최신 플래그십",
    price: "₩378,000 ~",
    slug: "suginoi-hoshi",
    image: "/images/editorial/hero-onsen.jpg",
    desc: "2025년 오픈한 스기노이 최신 플래그십 동. 여유로운 라운지와 스카이 온천, 세련된 최신 인테리어로 특별한 효도·기념일 여행에 추천합니다.",
    highlights: ["2025년 최신 오픈 럭셔리 객실", "벳부역 무료 왕복 셔틀 연계", "최상급 뷔페 및 전 온천 시설 포함"],
  },
];

export function HomePage() {
  const location = useLocation();
  const [slideIdx, setSlideIdx] = useState(0);
  const [activeTab, setActiveTab] = useState<ProductCategory>("package");
  const [wingIdx, setWingIdx] = useState(0);
  const [products, setProducts] = useState<Product[]>(PRODUCTS);
  const [reviews, setReviews] = useState<ReviewItem[]>(REVIEWS);
  const [notices, setNotices] = useState<NoticeItem[]>(NOTICES);

  // 3-Step Journey Matcher state
  const [companion, setCompanion] = useState<(typeof COMPANIONS)[number]>("3대 가족");
  const [mood, setMood] = useState<(typeof MOODS)[number]>("노천온천");
  const [duration, setDuration] = useState<(typeof DURATIONS)[number]>("2박 3일");
  const [showMatchBanner, setShowMatchBanner] = useState(false);

  useEffect(() => {
    getProducts().then(setProducts).catch(() => {});
    getReviews().then(setReviews).catch(() => {});
    getNotices().then(setNotices).catch(() => {});
  }, []);

  useEffect(() => {
    if (location.hash) {
      const target = document.querySelector(location.hash);
      if (target) target.scrollIntoView({ behavior: "smooth" });
    }
  }, [location.hash]);

  useEffect(() => {
    const timer = setInterval(() => {
      setSlideIdx((prev) => (prev + 1) % HERO_BANNERS.length);
    }, 7500);
    return () => clearInterval(timer);
  }, []);

  // Compute recommended curation matches based on the 3-step matcher
  const matchedRecommendation = useMemo(() => {
    if (duration === "일일투어") {
      return {
        label: `${companion} · ${mood} · 일일투어 추천`,
        slug: companion === "부모님 효도" || mood === "노천온천" ? "daytour-beppu-private-4h8h" : "daytour-osaka-private",
        route: "/day-tours",
      };
    }
    if (companion === "프리미엄 골프") {
      return {
        label: `프리미엄 골프 · ${duration} 맞춤`,
        slug: "golf-oita-suginoi-3n4d",
        route: "/golf",
      };
    }
    if (mood === "무장애 배리어프리") {
      return {
        label: `${companion} · 무장애 배리어프리 여정`,
        slug: "kagoshima-barrier-free-3n4d",
        route: "/packages/value",
      };
    }
    if (mood === "숨은 소도시") {
      return {
        label: `${companion} · 숨은 소도시 추천`,
        slug: duration === "3박 4일" ? "nagoya-shirakawago-3n4d" : "shizuoka-fuji-3n4d",
        route: "/packages/nagoya",
      };
    }
    if (mood === "미식·료칸") {
      return {
        label: `${companion} · 미식 · 료칸 큐레이션`,
        slug: "hokkaido-the-black-3n4d",
        route: "/packages/hokkaido",
      };
    }
    return {
      label: `${companion} · ${mood} · ${duration} 베스트`,
      slug: duration === "3박 4일" ? "kyushu-filial-3n4d" : "beppu-onsen-suginoi-2n3d",
      route: "/packages/kyushu",
    };
  }, [companion, mood, duration]);

  const matchedProduct = products.find((p) => p.slug === matchedRecommendation.slug) || products[0];
  const activeWing = SUGINOI_WINGS[wingIdx];
  const tabProducts = products.filter((p) => p.category === activeTab).slice(0, 5);

  return (
    <div>
      {/* CH 1: Stitch v2 — 55:45 Asymmetric Split-Screen Obsidian Hero */}
      <section className="relative bg-[#0F1114] pt-20 text-[#F5F2EC]">
        <div className="mx-auto grid min-h-[calc(100svh-5rem)] max-w-[1440px] lg:grid-cols-12">
          {/* Left 55% (7 cols): Editorial Headline + 3-Step Interactive Journey Matcher */}
          <div className="relative flex flex-col justify-between px-6 py-8 sm:px-12 lg:col-span-7 lg:py-10">
            {/* Vertical Japanese Watermark */}
            <span
              aria-hidden="true"
              className="writing-vertical-rl pointer-events-none absolute right-6 top-12 hidden select-none font-serif-kr text-5xl font-light tracking-[0.35em] text-white/[0.045] xl:block"
            >
              日本物語
            </span>

            <div>
              <div className="flex items-center gap-3">
                <span className="h-[1px] w-8 bg-[#B89B6A]" />
                <span className="text-[11px] font-semibold tracking-[0.26em] text-[#B89B6A] uppercase">
                  PRIVATE CONCIERGE · NO SHOPPING · NO OPTION
                </span>
              </div>

              <h1 className="mt-5 font-serif-kr text-3xl font-semibold leading-[1.24] tracking-tight text-white sm:text-5xl xl:text-[52px]">
                여행사가 정한 일정이 아닌,
                <br />
                <span className="text-[#F5F2EC]">우리 가족의 이름으로 쓰는 일본</span>
              </h1>

              <p className="mt-4 max-w-xl text-sm leading-relaxed text-white/70 sm:text-[15px]">
                타인과 섞이지 않는 전용 차량과 베테랑 가이드, 벳푸 직영 지사의 세심한 케어로
                원하는 계절과 속도에 맞춘 100% 프라이빗 일본 여정을 설계합니다.
              </p>
            </div>

            {/* Embedded 3-Step Interactive Journey Matcher (HIS × Relux) */}
            <div className="mt-10 rounded-xs border border-white/15 bg-[#171A20] p-5 sm:p-7">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-3">
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#B89B6A]">
                  <Compass className="h-4 w-4" />
                  3-STEP 맞춤 여정 매처
                </span>
                <span className="text-[11px] text-white/50">로그인 없이 즉시 추천</span>
              </div>

              <div className="mt-4 space-y-4">
                <div>
                  <span className="block text-[10px] font-semibold tracking-[0.18em] text-white/55 uppercase">
                    01. 누구와 떠나시나요?
                  </span>
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    {COMPANIONS.map((c) => (
                      <button
                        key={c}
                        type="button"
                        onClick={() => {
                          setCompanion(c);
                          setShowMatchBanner(true);
                        }}
                        className={`rounded-xs px-3 py-1.5 text-xs font-medium transition ${
                          companion === c
                            ? "bg-[#C23B4E] text-white"
                            : "border border-white/15 bg-[#0F1114] text-white/75 hover:border-[#B89B6A]"
                        }`}
                      >
                        {c}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <span className="block text-[10px] font-semibold tracking-[0.18em] text-white/55 uppercase">
                    02. 어떤 무드를 원하시나요?
                  </span>
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    {MOODS.map((m) => (
                      <button
                        key={m}
                        type="button"
                        onClick={() => {
                          setMood(m);
                          setShowMatchBanner(true);
                        }}
                        className={`rounded-xs px-3 py-1.5 text-xs font-medium transition ${
                          mood === m
                            ? "bg-[#B89B6A] text-[#0F1114] font-semibold"
                            : "border border-white/15 bg-[#0F1114] text-white/75 hover:border-[#B89B6A]"
                        }`}
                      >
                        {m}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <span className="block text-[10px] font-semibold tracking-[0.18em] text-white/55 uppercase">
                    03. 희망 기간
                  </span>
                  <div className="mt-2 flex flex-wrap items-center justify-between gap-3">
                    <div className="flex flex-wrap gap-1.5">
                      {DURATIONS.map((d) => (
                        <button
                          key={d}
                          type="button"
                          onClick={() => {
                            setDuration(d);
                            setShowMatchBanner(true);
                          }}
                          className={`rounded-xs px-3 py-1.5 text-xs font-medium transition ${
                            duration === d
                              ? "border border-white bg-white text-[#0F1114] font-semibold"
                              : "border border-white/15 bg-[#0F1114] text-white/75 hover:border-white/50"
                          }`}
                        >
                          {d}
                        </button>
                      ))}
                    </div>

                    <Link
                      to={`/products/${matchedProduct.slug}`}
                      className="inline-flex items-center gap-2 rounded-xs bg-[#C23B4E] px-5 py-2.5 text-xs font-semibold text-white transition hover:bg-[#A32E3F]"
                    >
                      맞춤 여정 큐레이션 보기
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                </div>
              </div>

              {/* Instant Live Match Preview */}
              <div
                className={`mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-3.5 text-xs transition ${
                  showMatchBanner ? "opacity-100" : "opacity-90"
                }`}
              >
                <div className="min-w-0">
                  <span className="text-[10px] font-semibold text-[#B89B6A]">{matchedRecommendation.label}</span>
                  <p className="truncate font-serif-kr text-sm font-medium text-white">{matchedProduct.title}</p>
                </div>
                <div className="flex items-center gap-3">
                  <span className="tabular-nums font-semibold text-[#F5F2EC]">{matchedProduct.price_label}</span>
                  <Link to={matchedRecommendation.route} className="text-[11px] text-[#B89B6A] hover:underline">
                    권역 전체 →
                  </Link>
                </div>
              </div>
            </div>
          </div>

          {/* Right 45% (5 cols): Full-Height Edge-to-Edge Editorial Photography */}
          <div className="relative min-h-[380px] overflow-hidden bg-[#171A20] lg:col-span-5 lg:min-h-full">
            {HERO_BANNERS.map((b, idx) => (
              <img
                key={b.id}
                src={b.image_url}
                alt={b.title}
                className={`animate-kenburns absolute inset-0 h-full w-full object-cover transition-opacity duration-1000 ${
                  idx === slideIdx ? "opacity-100" : "pointer-events-none opacity-0"
                }`}
              />
            ))}
            <div className="absolute inset-0 bg-gradient-to-t from-[#0F1114]/85 via-transparent to-[#0F1114]/25" />

            <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-6">
              <div>
                <span className="text-[10px] font-semibold tracking-[0.2em] text-[#B89B6A] uppercase">
                  {HERO_BANNERS[slideIdx].eyebrow}
                </span>
                <p className="mt-1 font-serif-kr text-base font-medium text-white">
                  {HERO_BANNERS[slideIdx].title.replace(/\n/g, " ")}
                </p>
              </div>
              <div className="flex items-center gap-2">
                <span className="font-mono text-xs text-white/75">
                  {String(slideIdx + 1).padStart(2, "0")}/{String(HERO_BANNERS.length).padStart(2, "0")}
                </span>
                <button
                  type="button"
                  onClick={() => setSlideIdx((prev) => (prev - 1 + HERO_BANNERS.length) % HERO_BANNERS.length)}
                  aria-label="이전 사진"
                  className="flex h-8 w-8 items-center justify-center rounded-full border border-white/25 bg-black/40 text-white hover:bg-black/70"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => setSlideIdx((prev) => (prev + 1) % HERO_BANNERS.length)}
                  aria-label="다음 사진"
                  className="flex h-8 w-8 items-center justify-center rounded-full border border-white/25 bg-black/40 text-white hover:bg-black/70"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CH 2: JTB-Inspired 4-Season Visual Discovery Timeline */}
      <section className="border-b border-[#E3DDD2] bg-[#F5F2EC] py-20">
        <div className="mx-auto max-w-[1380px] px-5 sm:px-8">
          <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[#E3DDD2] pb-6">
            <div>
              <span className="text-[11px] font-semibold tracking-[0.24em] text-[#C23B4E] uppercase">
                SEASONAL DISCOVERY
              </span>
              <h2 className="mt-2 font-serif-kr text-2xl font-medium text-[#141413] sm:text-3xl">
                지금 가장 빛나는 일본의 계절
              </h2>
            </div>
            <Link to="/weather" className="text-xs font-semibold text-[#5C5750] hover:text-[#C23B4E]">
              권역별 날씨 · 옷차림 가이드 →
            </Link>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {SEASONS.map((s) => (
              <Link
                key={s.num}
                to={s.to}
                className="group flex flex-col border-t border-[#141413]/20 pt-5 transition hover:border-[#C23B4E]"
              >
                <div className="flex items-baseline justify-between">
                  <span className="font-serif-kr text-3xl font-light text-[#B89B6A] transition group-hover:text-[#C23B4E]">
                    {s.num}
                  </span>
                  <span className="text-[10px] font-semibold tracking-[0.2em] text-[#5C5750] uppercase">
                    {s.season}
                  </span>
                </div>
                <div className="mt-4 aspect-[16/10] overflow-hidden rounded-xs bg-[#EBE6DC]">
                  <img
                    src={s.image}
                    alt={s.title}
                    loading="lazy"
                    className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                  />
                </div>
                <h3 className="mt-4 font-serif-kr text-lg font-medium text-[#141413] group-hover:text-[#C23B4E]">
                  {s.title}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-[#5C5750]">{s.desc}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CH 2.5: Official Partner Benefit Strip — Don Quijote 10% + 7% Mobile Coupon */}
      <section className="border-b border-[#E3DDD2] bg-[#F5F2EC] py-10">
        <div className="mx-auto max-w-[1380px] px-5 sm:px-8">
          <div className="flex flex-col items-start justify-between gap-6 rounded-xs border border-[#B89B6A]/45 bg-[#0F1114] p-6 text-[#F5F2EC] sm:flex-row sm:items-center sm:p-8">
            <div className="flex flex-col gap-5 sm:flex-row sm:items-center">
              <div className="shrink-0 overflow-hidden rounded-xs border border-white/15 bg-white p-1.5">
                <img
                  src="/images/01_html_img/010_quick_coupon.jpg"
                  alt="일본스토리 X 돈키호테 할인쿠폰"
                  className="h-14 w-auto object-contain"
                />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <Tag className="h-3.5 w-3.5 text-[#B89B6A]" />
                  <span className="text-[10px] font-semibold tracking-[0.22em] text-[#B89B6A] uppercase">
                    OFFICIAL PARTNER · DON QUIJOTE COUPON
                  </span>
                </div>
                <h3 className="mt-1.5 font-serif-kr text-lg font-semibold text-white sm:text-xl">
                  일본스토리 고객 전용 · 돈키호테 면세 10% + 최대 7% 추가 할인쿠폰
                </h3>
                <p className="mt-1 text-xs text-white/70">
                  1만엔 이상 구매 시 5% · 3만엔 이상 구매 시 7% 추가 할인 (일본 전역 매장 계산대에서 모바일 화면 제시)
                </p>
              </div>
            </div>

            <a
              href={COMPANY_INFO.donkiCouponUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex shrink-0 items-center gap-2 rounded-xs bg-[#C23B4E] px-5 py-3 text-xs font-semibold text-white transition hover:bg-[#A32E3F]"
            >
              모바일 쿠폰 즉시 받기
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>
      </section>

      {/* CH 3: Relux-Inspired Sensory Curation Bento Grid */}
      <section id="curation" className="bg-[#F5F2EC] py-24">
        <div className="mx-auto max-w-[1380px] px-5 sm:px-8">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <span className="text-[11px] font-semibold tracking-[0.24em] text-[#B89B6A] uppercase">
                SENSORY CURATION
              </span>
              <h2 className="mt-2 font-serif-kr text-3xl font-medium text-[#141413] sm:text-4xl">
                감각으로 고르는 일본의 4가지 장면
              </h2>
            </div>
            <div className="inline-flex items-center gap-2 rounded-xs border border-[#B89B6A]/50 bg-white px-4 py-2 text-xs font-medium text-[#141413]">
              <ShieldCheck className="h-4 w-4 text-[#B89B6A]" />
              노쇼핑 · 노옵션 · 노팁 · 벳푸 직영지사 검증
            </div>
          </div>

          <div className="mt-10 grid gap-6 lg:grid-cols-12">
            {SENSORY_CURATIONS.map((card) => (
              <Link
                key={card.title}
                to={card.to}
                className={`group relative min-h-[300px] overflow-hidden rounded-xs bg-[#0F1114] ${card.span}`}
              >
                <img
                  src={card.image}
                  alt={card.title}
                  loading="lazy"
                  className="h-full w-full object-cover opacity-85 transition duration-700 group-hover:scale-105 group-hover:opacity-75"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0F1114]/90 via-[#0F1114]/25 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-7 text-white">
                  <div>
                    <span className="text-[10px] font-semibold tracking-[0.24em] text-[#B89B6A] uppercase">
                      {card.eyebrow}
                    </span>
                    <h3 className="mt-1.5 font-serif-kr text-2xl font-medium">{card.title}</h3>
                    <p className="mt-1 text-xs text-white/80">{card.sub}</p>
                  </div>
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/30 text-white transition group-hover:border-[#C23B4E] group-hover:bg-[#C23B4E]">
                    <ArrowRight className="h-4 w-4" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CH 4: HIS-Inspired Transparent Private Vehicle Cost Calculator */}
      <VehicleCalculator />

      {/* CH 5: Dark Onsen Sanctuary — Suginoi Hotel Wing Switcher */}
      <section className="border-t border-white/10 bg-[#171A20] py-24 text-white">
        <div className="mx-auto max-w-[1380px] px-5 sm:px-8">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <span className="text-[11px] font-semibold tracking-[0.24em] text-[#B89B6A] uppercase">
                SUGINOI SANCTUARY · BEPPU
              </span>
              <h2 className="mt-3 font-serif-kr text-3xl font-light leading-snug sm:text-4xl">
                벳부만 수평선과 맞닿은
                <br />
                스기노이 호텔 직거래 스테이
              </h2>

              <div className="mt-8 flex gap-2 border-b border-white/15 pb-4">
                {SUGINOI_WINGS.map((w, idx) => (
                  <button
                    key={w.key}
                    type="button"
                    onClick={() => setWingIdx(idx)}
                    className={`rounded-xs px-4 py-2 text-xs font-medium transition ${
                      wingIdx === idx
                        ? "bg-[#C23B4E] text-white"
                        : "bg-white/5 text-white/70 hover:bg-white/15 hover:text-white"
                    }`}
                  >
                    {w.name}
                  </button>
                ))}
              </div>

              <div className="mt-6 space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-medium tracking-widest text-[#B89B6A]">{activeWing.eng}</span>
                  <span className="rounded-xs border border-[#B89B6A]/40 px-2.5 py-1 text-[11px] text-[#F5F2EC]">
                    {activeWing.badge}
                  </span>
                </div>
                <p className="text-sm leading-relaxed text-white/80">{activeWing.desc}</p>
                <ul className="space-y-1.5 text-xs text-white/70">
                  {activeWing.highlights.map((h) => (
                    <li key={h}>— {h}</li>
                  ))}
                </ul>
                <div className="flex flex-wrap items-center justify-between gap-4 border-t border-white/15 pt-5">
                  <div>
                    <span className="block text-[11px] text-white/55">1박 조·석식 포함 기준</span>
                    <span className="tabular-nums text-2xl font-semibold text-white">{activeWing.price}</span>
                  </div>
                  <div className="flex gap-2.5">
                    <Link
                      to={`/products/${activeWing.slug}`}
                      className="rounded-xs bg-white px-5 py-2.5 text-xs font-semibold text-[#0F1114] transition hover:bg-[#C23B4E] hover:text-white"
                    >
                      객실 커스터마이즈
                    </Link>
                    <Link
                      to="/suginoi"
                      className="rounded-xs border border-white/30 px-4 py-2.5 text-xs font-medium text-white hover:bg-white/10"
                    >
                      3개 관 비교
                    </Link>
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="relative aspect-[16/10] overflow-hidden rounded-xs bg-[#0F1114]">
                <img
                  key={activeWing.key}
                  src={activeWing.image}
                  alt={activeWing.name}
                  className="h-full w-full object-cover transition duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0F1114]/45 via-transparent to-transparent" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CH 6: Interactive Japan Region Map + Curated Collection */}
      <JapanRegionExplorer products={products} />

      <section className="border-t border-[#E3DDD2] bg-white py-24">
        <div className="mx-auto max-w-[1380px] px-5 sm:px-8">
          <div className="flex flex-wrap items-end justify-between gap-6 border-b border-[#E3DDD2] pb-6">
            <div>
              <span className="text-[11px] font-semibold tracking-[0.24em] text-[#C23B4E] uppercase">
                CURATED COLLECTION
              </span>
              <h2 className="mt-2 font-serif-kr text-3xl font-medium text-[#141413]">
                카테고리별 시그니처 여정
              </h2>
            </div>

            <div className="flex flex-wrap gap-6">
              {[
                { key: "package", label: "단독 패키지" },
                { key: "day_tour", label: "일일투어" },
                { key: "golf", label: "골프여행" },
                { key: "theme", label: "테마여행" },
              ].map((t) => (
                <button
                  key={t.key}
                  type="button"
                  onClick={() => setActiveTab(t.key as ProductCategory)}
                  className={`border-b-2 pb-2 text-sm font-medium transition ${
                    activeTab === t.key
                      ? "border-[#C23B4E] text-[#0F1114]"
                      : "border-transparent text-[#5C5750] hover:text-[#0F1114]"
                  }`}
                >
                  {t.label}
                </button>
              ))}
            </div>
          </div>

          {tabProducts.length > 0 ? (
            <div className="mt-10 space-y-12">
              <div className="grid gap-8 lg:grid-cols-12">
                <div className="lg:col-span-7">
                  <ProductCard product={tabProducts[0]} featured />
                </div>
                {tabProducts[1] ? (
                  <div className="lg:col-span-5">
                    <ProductCard product={tabProducts[1]} featured />
                  </div>
                ) : null}
              </div>

              {tabProducts.length > 2 ? (
                <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
                  {tabProducts.slice(2, 5).map((p) => (
                    <ProductCard key={p.slug} product={p} />
                  ))}
                </div>
              ) : null}
            </div>
          ) : null}
        </div>
      </section>

      {/* CH 7: Kaze Travel-Inspired Beppu Local Dispatch & Traveler Journal */}
      <section id="beppu-report" className="border-t border-[#E3DDD2] bg-[#F5F2EC] py-24">
        <div className="mx-auto max-w-[1380px] px-5 sm:px-8">
          <div className="grid gap-12 lg:grid-cols-12">
            {/* Beppu Branch Live Field Dispatch */}
            <div className="rounded-xs border border-[#E3DDD2] bg-white p-8 lg:col-span-5">
              <div className="flex items-center justify-between border-b border-[#E3DDD2] pb-4">
                <span className="text-[11px] font-semibold tracking-[0.22em] text-[#B89B6A] uppercase">
                  BEPPU BRANCH DISPATCH
                </span>
                <span className="rounded-full bg-[#F5F2EC] px-2.5 py-0.5 text-[10px] font-semibold text-[#C23B4E]">
                  일본 벳푸 직영지사
                </span>
              </div>
              <h2 className="mt-4 font-serif-kr text-2xl font-medium text-[#141413]">
                현지에 직영 지사가 있기에 가능한
                <br />
                살아있는 일정 조율
              </h2>
              <p className="mt-3 text-xs leading-relaxed text-[#5C5750]">
                오이타현 벳푸시 기타쥬에 상주하는 일본스토리 현지 지사가 스기노이 객실·온천 혼잡도·계절별
                도로 컨디션을 직접 점검합니다.
              </p>

              <div className="mt-6 space-y-4 border-t border-[#E3DDD2] pt-5 text-xs">
                <div className="rounded-xs bg-[#F5F2EC] p-4">
                  <p className="font-semibold text-[#141413]">“겨울 벳푸·유후인 효도여행 팁”</p>
                  <p className="mt-1.5 leading-relaxed text-[#5C5750]">
                    소라관 체크인 후 오후 4시 반경 다나유 노천탕에 오르시면 벳부만 노을과 온천 수증기가
                    어우러지는 최고의 장면을 만날 수 있습니다.
                  </p>
                  <p className="mt-2 font-medium text-[#B89B6A]">— 큐슈 전담 디렉터 노트</p>
                </div>
                <div className="flex items-center justify-between text-[#5C5750]">
                  <span className="inline-flex items-center gap-1.5">
                    <Award className="h-4 w-4 text-[#C23B4E]" />
                    사회적기업 장관상 · SGI서울보증
                  </span>
                  <Link to="/about" className="font-semibold text-[#141413] hover:text-[#C23B4E]">
                    지사 안내 →
                  </Link>
                </div>
              </div>
            </div>

            {/* Real Customer Journal */}
            <div className="lg:col-span-7">
              <div className="flex items-end justify-between border-b border-[#E3DDD2] pb-4">
                <div>
                  <span className="text-[11px] font-semibold tracking-[0.22em] text-[#C23B4E] uppercase">
                    TRAVELER JOURNAL
                  </span>
                  <h2 className="mt-1 font-serif-kr text-2xl font-medium text-[#141413]">
                    여행은 끝나도, 이야기는 남으니까
                  </h2>
                </div>
                <Link to="/reviews" className="text-xs font-semibold text-[#141413] hover:text-[#C23B4E]">
                  후기 전체보기 →
                </Link>
              </div>

              <div className="mt-6 grid gap-6 sm:grid-cols-2">
                {reviews.slice(0, 4).map((rev) => (
                  <Link
                    key={rev.id}
                    to="/reviews"
                    className="group flex flex-col justify-between rounded-xs border border-[#E3DDD2] bg-white p-5 transition hover:border-[#C23B4E]"
                  >
                    <div>
                      <Quote className="h-5 w-5 text-[#B89B6A]" />
                      <h3 className="mt-2.5 line-clamp-2 font-serif-kr text-base font-medium text-[#141413] group-hover:text-[#C23B4E]">
                        {rev.title}
                      </h3>
                      <p className="mt-2 line-clamp-3 text-xs leading-relaxed text-[#5C5750]">{rev.content}</p>
                    </div>
                    <div className="mt-4 flex items-center justify-between border-t border-[#E3DDD2] pt-3 text-[11px] text-[#5C5750]">
                      <span className="font-semibold text-[#141413]">{rev.author_name} 님</span>
                      <span>
                        {rev.region_name} · {rev.companions}
                      </span>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CH 8: Minimal Notices & Obsidian Concierge Invitation */}
      <section className="bg-white py-20">
        <div className="mx-auto grid max-w-[1380px] gap-10 px-5 sm:px-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <div className="flex items-center justify-between border-b border-[#0F1114] pb-3">
              <h2 className="font-serif-kr text-lg font-medium text-[#141413]">공지 · 제휴 혜택</h2>
              <Link to="/community/notices" className="text-xs font-medium text-[#5C5750] hover:text-[#C23B4E]">
                전체보기 →
              </Link>
            </div>
            <ul className="divide-y divide-[#E3DDD2]">
              {notices.slice(0, 4).map((n) => (
                <li key={n.id}>
                  <Link
                    to="/community/notices"
                    className="flex items-center justify-between gap-4 py-4 text-sm transition hover:text-[#C23B4E]"
                  >
                    <div className="flex min-w-0 items-center gap-3">
                      <span className="shrink-0 text-[11px] font-semibold tracking-wider text-[#C23B4E]">
                        {n.badge || n.category}
                      </span>
                      <span className="truncate font-medium text-[#141413]">{n.title}</span>
                    </div>
                    <span className="shrink-0 font-mono text-xs text-[#5C5750]">{n.published_at}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-col justify-between rounded-xs bg-[#0F1114] p-8 text-white lg:col-span-5">
            <div>
              <span className="inline-flex items-center gap-1.5 text-[10px] font-semibold tracking-[0.24em] text-[#B89B6A] uppercase">
                <Sparkles className="h-3.5 w-3.5" />
                BESPOKE CONCIERGE
              </span>
              <h2 className="mt-3 font-serif-kr text-2xl font-light leading-snug">
                원하는 날짜와 가족 구성만 알려주시면,
                <br />
                일정을 새로 그려드립니다.
              </h2>
              <p className="mt-3 text-xs leading-relaxed text-white/70">
                회원가입이나 로그인 없이 성함과 연락처만으로 1:1 맞춤 견적을 무료로 받아보실 수 있습니다.
              </p>
            </div>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                to="/inquiry"
                className="rounded-xs bg-[#C23B4E] px-5 py-2.5 text-xs font-semibold text-white hover:bg-[#A32E3F]"
              >
                비회원 맞춤견적 신청
              </Link>
              <Link
                to="/community/faq"
                className="rounded-xs border border-white/25 px-4 py-2.5 text-xs font-medium text-white hover:bg-white/10"
              >
                자주묻는질문
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
