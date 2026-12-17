import { useEffect, useState, type FormEvent, type ReactNode } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import {
  ArrowUp,
  ChevronDown,
  History,
  Menu,
  MessageCircle,
  Phone,
  Search,
  Sparkles,
  Tag,
} from "lucide-react";
import { COMPANY_INFO } from "../data/company";
import { DAY_TOUR_REGIONS, GOLF_REGIONS, PACKAGE_REGIONS, type Product } from "../data/catalog";
import { isSupabaseConfigured } from "../lib/supabase";
import { checkSupabaseStatus, getRecentProducts, type SupabaseStatus } from "../services/dataService";
import { ModalDialog } from "./ModalDialog";
import { MobileDrawer } from "./MobileDrawer";
import { QuoteForm } from "./QuoteForm";

interface LayoutProps {
  children: ReactNode;
}

export function BrandMark({ inverted = false }: { inverted?: boolean }) {
  return (
    <span className="inline-flex items-center gap-2.5">
      <svg width="30" height="30" viewBox="0 0 36 36" fill="none" aria-hidden="true" className="shrink-0">
        <circle
          cx="18"
          cy="18"
          r="16.5"
          stroke={inverted ? "rgba(184,155,106,0.8)" : "#C23B4E"}
          strokeWidth="1.2"
        />
        <path
          d="M18 7.5C19.8 11.2 22.8 13.6 26.5 14.5C23.5 17.2 22.4 20.6 23.2 24.5C19.9 22.7 16.1 22.7 12.8 24.5C13.6 20.6 12.5 17.2 9.5 14.5C13.2 13.6 16.2 11.2 18 7.5Z"
          fill={inverted ? "#F5F2EC" : "#C23B4E"}
          fillOpacity={inverted ? "0.92" : "0.14"}
          stroke={inverted ? "#F5F2EC" : "#C23B4E"}
          strokeWidth="1.2"
          strokeLinejoin="round"
        />
        <circle cx="18" cy="17.5" r="2.1" fill="#C23B4E" />
      </svg>
      <span className="flex flex-col leading-none">
        <span
          className={`font-serif-kr text-lg font-semibold tracking-tight ${
            inverted ? "text-[#F5F2EC]" : "text-[#0F1114]"
          }`}
        >
          일본스토리
        </span>
        <span
          className={`mt-0.5 text-[9px] font-medium tracking-[0.28em] uppercase ${
            inverted ? "text-[#B89B6A]" : "text-[#5C5750]"
          }`}
        >
          JAPAN STORY
        </span>
      </span>
    </span>
  );
}

export function Layout({ children }: LayoutProps) {
  const location = useLocation();
  const navigate = useNavigate();

  const [drawerOpen, setDrawerOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [quoteOpen, setQuoteOpen] = useState(false);
  const [recentOpen, setRecentOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [recentProducts, setRecentProducts] = useState<Product[]>([]);
  const [dbStatus, setDbStatus] = useState<SupabaseStatus>(isSupabaseConfigured ? "connected" : "preview");
  const [scrolled, setScrolled] = useState(false);
  const [hoveredRegion, setHoveredRegion] = useState(PACKAGE_REGIONS[0]);

  const isDarkHeroRoute =
    location.pathname === "/" ||
    location.pathname === "/suginoi" ||
    location.pathname === "/about" ||
    location.pathname.startsWith("/products/");
  const transparentHeader = isDarkHeroRoute && !scrolled;

  useEffect(() => {
    if (!location.hash) {
      window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
    }
    setDrawerOpen(false);
  }, [location.pathname, location.search, location.hash]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 48);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    checkSupabaseStatus().then(setDbStatus).catch(() => {});
  }, []);

  useEffect(() => {
    const refresh = () => setRecentProducts(getRecentProducts());
    refresh();
    window.addEventListener("japanstory:recent-updated", refresh);
    return () => window.removeEventListener("japanstory:recent-updated", refresh);
  }, []);

  const handleSearchSubmit = (e: FormEvent) => {
    e.preventDefault();
    const q = searchQuery.trim();
    setSearchOpen(false);
    navigate(q ? `/search?q=${encodeURIComponent(q)}` : "/search");
  };

  return (
    <div className="flex min-h-screen flex-col overflow-x-clip bg-[#F5F2EC] pb-16 text-[#141413] lg:pb-0">
      {/* Stitch v2 Intent-Driven Floating Concierge Header (NO login/signup/cart) */}
      <header
        className={`fixed inset-x-0 top-0 z-40 transition-all duration-300 ${
          transparentHeader
            ? "border-b border-white/10 bg-[#0F1114]/70 backdrop-blur-md"
            : "border-b border-[#E3DDD2] bg-[#F5F2EC]/95 backdrop-blur-xl"
        }`}
      >
        <div className="mx-auto flex h-20 max-w-[1380px] items-center justify-between gap-4 px-5 sm:px-8">
          <Link to="/" aria-label="일본스토리 홈">
            <BrandMark inverted={transparentHeader} />
          </Link>

          {/* 5 Intent-Driven Top Links */}
          <nav aria-label="주요 메뉴" className="hidden items-center gap-1 lg:flex">
            {/* 1. 여정 찾기 Mega Menu (Covers all Package Regions + Theme + Golf + Day Tour) */}
            <div className="group relative">
              <Link
                to="/packages"
                className={`inline-flex items-center gap-1 px-3.5 py-2 text-[13px] font-medium tracking-wide transition ${
                  transparentHeader ? "text-[#F5F2EC] hover:text-[#B89B6A]" : "text-[#141413] hover:text-[#C23B4E]"
                }`}
              >
                여정 찾기
                <ChevronDown className="h-3.5 w-3.5 opacity-65" />
              </Link>
              <div className="invisible absolute left-0 top-full w-[680px] translate-y-2 rounded-xs border border-[#E3DDD2] bg-[#F5F2EC] p-6 opacity-0 shadow-2xl transition duration-200 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100">
                <div className="grid grid-cols-12 gap-6">
                  <div className="col-span-7 space-y-4">
                    <div>
                      <p className="mb-2 text-[10px] font-semibold tracking-[0.22em] text-[#B89B6A] uppercase">
                        PRIVATE JAPAN 10 REGIONS
                      </p>
                      <div className="grid grid-cols-2 gap-x-3 gap-y-1">
                        {PACKAGE_REGIONS.map((r) => (
                          <Link
                            key={r.code}
                            to={`/packages/${r.code}`}
                            onMouseEnter={() => setHoveredRegion(r)}
                            className="rounded-xs px-2 py-1.5 text-[13px] text-[#141413] transition hover:bg-white hover:text-[#C23B4E]"
                          >
                            {r.name}
                          </Link>
                        ))}
                      </div>
                    </div>

                    <div className="grid grid-cols-3 gap-2 border-t border-[#E3DDD2] pt-3">
                      <Link
                        to="/theme"
                        className="rounded-xs bg-white px-2.5 py-2 text-center text-xs font-medium text-[#141413] hover:text-[#C23B4E]"
                      >
                        테마여행
                      </Link>
                      <Link
                        to="/golf"
                        className="rounded-xs bg-white px-2.5 py-2 text-center text-xs font-medium text-[#141413] hover:text-[#C23B4E]"
                      >
                        골프 ({GOLF_REGIONS.length}개)
                      </Link>
                      <Link
                        to="/day-tours"
                        className="rounded-xs bg-white px-2.5 py-2 text-center text-xs font-medium text-[#141413] hover:text-[#C23B4E]"
                      >
                        일일투어 ({DAY_TOUR_REGIONS.length}개)
                      </Link>
                    </div>
                  </div>

                  <div className="col-span-5 border-l border-[#E3DDD2] pl-5">
                    <div className="aspect-[4/3] overflow-hidden rounded-xs bg-[#EBE6DC]">
                      <img
                        src={hoveredRegion.image_url}
                        alt={hoveredRegion.name}
                        className="h-full w-full object-cover"
                      />
                    </div>
                    <p className="mt-2.5 font-serif-kr text-sm font-medium text-[#141413]">
                      {hoveredRegion.name}
                    </p>
                    <p className="mt-0.5 text-xs text-[#5C5750]">{hoveredRegion.tagline}</p>
                  </div>
                </div>
              </div>
            </div>

            {/* 2. 감각 큐레이션 */}
            <Link
              to="/#curation"
              className={`px-3.5 py-2 text-[13px] font-medium tracking-wide transition ${
                transparentHeader ? "text-[#F5F2EC] hover:text-[#B89B6A]" : "text-[#141413] hover:text-[#C23B4E]"
              }`}
            >
              감각 큐레이션
            </Link>

            {/* 3. 스기노이 */}
            <Link
              to="/suginoi"
              className={`px-3.5 py-2 text-[13px] font-medium tracking-wide transition ${
                transparentHeader ? "text-[#F5F2EC] hover:text-[#B89B6A]" : "text-[#141413] hover:text-[#C23B4E]"
              }`}
            >
              스기노이
            </Link>

            {/* 4. 전세차량 계산기 */}
            <Link
              to="/#calculator"
              className={`px-3.5 py-2 text-[13px] font-medium tracking-wide transition ${
                transparentHeader ? "text-[#F5F2EC] hover:text-[#B89B6A]" : "text-[#141413] hover:text-[#C23B4E]"
              }`}
            >
              전세차량 계산기
            </Link>

            {/* 5. 벳푸 리포트 & 안내 Dropdown */}
            <div className="group relative">
              <Link
                to="/reviews"
                className={`inline-flex items-center gap-1 px-3.5 py-2 text-[13px] font-medium tracking-wide transition ${
                  transparentHeader ? "text-[#F5F2EC] hover:text-[#B89B6A]" : "text-[#141413] hover:text-[#C23B4E]"
                }`}
              >
                벳푸 리포트 · 후기
                <ChevronDown className="h-3.5 w-3.5 opacity-65" />
              </Link>
              <div className="invisible absolute right-0 top-full w-52 translate-y-2 rounded-xs border border-[#E3DDD2] bg-[#F5F2EC] p-2.5 opacity-0 shadow-xl transition duration-200 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100">
                <Link to="/#beppu-report" className="block rounded-xs px-3 py-2 text-[13px] text-[#141413] hover:bg-white hover:text-[#C23B4E]">
                  벳푸 직영지사 리포트
                </Link>
                <Link to="/reviews" className="block rounded-xs px-3 py-2 text-[13px] text-[#141413] hover:bg-white hover:text-[#C23B4E]">
                  고객 여행후기
                </Link>
                <Link to="/about" className="block rounded-xs px-3 py-2 text-[13px] text-[#141413] hover:bg-white hover:text-[#C23B4E]">
                  일본스토리 철학
                </Link>
                <Link to="/community/notices" className="block rounded-xs px-3 py-2 text-[13px] text-[#141413] hover:bg-white hover:text-[#C23B4E]">
                  공지 · 돈키호테 쿠폰
                </Link>
                <Link to="/community/faq" className="block rounded-xs px-3 py-2 text-[13px] text-[#141413] hover:bg-white hover:text-[#C23B4E]">
                  자주묻는질문 (FAQ)
                </Link>
                <Link to="/weather" className="block rounded-xs px-3 py-2 text-[13px] text-[#141413] hover:bg-white hover:text-[#C23B4E]">
                  일본 계절·날씨 가이드
                </Link>
                <Link to="/inquiry?type=cancel" className="block rounded-xs px-3 py-2 text-[13px] text-[#141413] hover:bg-white hover:text-[#C23B4E]">
                  취소 · 변경 요청
                </Link>
              </div>
            </div>
          </nav>

          {/* Right Concierge Controls */}
          <div className="flex items-center gap-2.5">
            <span
              title={
                dbStatus === "connected"
                  ? "Supabase 실시간 연동"
                  : dbStatus === "permission_error"
                  ? "Supabase GRANT 권한 실행 필요"
                  : "시안 프리뷰 모드"
              }
              className={`hidden items-center gap-1.5 rounded-full px-2.5 py-1 text-[10px] font-medium xl:inline-flex ${
                transparentHeader
                  ? "border border-white/15 bg-white/5 text-[#F5F2EC]/85"
                  : "border border-[#E3DDD2] bg-white text-[#5C5750]"
              }`}
            >
              <span
                className={`h-1.5 w-1.5 rounded-full ${
                  dbStatus === "connected"
                    ? "bg-emerald-400"
                    : dbStatus === "permission_error"
                    ? "bg-amber-400"
                    : "bg-stone-400"
                }`}
              />
              {dbStatus === "connected"
                ? "Live DB"
                : dbStatus === "permission_error"
                ? "DB 권한 필요"
                : "Preview"}
            </span>

            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              aria-label="통합 검색 열기"
              className={`inline-flex h-9 w-9 items-center justify-center rounded-full transition ${
                transparentHeader
                  ? "border border-white/20 bg-white/10 text-white hover:bg-white/20"
                  : "border border-[#E3DDD2] bg-white text-[#141413] hover:border-[#0F1114]"
              }`}
            >
              <Search className="h-4 w-4" />
            </button>

            <button
              type="button"
              onClick={() => setQuoteOpen(true)}
              className="hidden items-center gap-1.5 rounded-xs bg-[#C23B4E] px-4 py-2 text-xs font-semibold tracking-wide text-white transition hover:bg-[#A32E3F] sm:inline-flex"
            >
              <Sparkles className="h-3.5 w-3.5" />
              1:1 맞춤 의뢰
            </button>

            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              aria-label="전체 메뉴 열기"
              aria-expanded={drawerOpen}
              className={`inline-flex h-9 w-9 items-center justify-center rounded-full lg:hidden ${
                transparentHeader
                  ? "border border-white/20 bg-white/10 text-white"
                  : "border border-[#E3DDD2] bg-white text-[#141413]"
              }`}
            >
              <Menu className="h-5 w-5" />
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className={`flex-1 ${isDarkHeroRoute ? "" : "pt-20"}`}>{children}</main>

      {/* Minimalist Obsidian Concierge Footer */}
      <footer className="border-t border-white/10 bg-[#0F1114] text-[#E3DDD2]">
        <div className="mx-auto max-w-[1380px] px-5 py-16 sm:px-8">
          <div className="grid gap-12 border-b border-white/10 pb-12 lg:grid-cols-12">
            <div className="space-y-4 lg:col-span-5">
              <BrandMark inverted />
              <p className="max-w-sm text-xs leading-relaxed text-white/65">
                여행사가 정한 일정이 아닌, 우리 가족의 이름으로 쓰는 일본. 노쇼핑·노옵션·노팁을 기본으로
                한국 본사와 일본 벳푸 직영 지사가 함께합니다.
              </p>
              <div className="flex flex-wrap items-center gap-3 pt-2">
                <img
                  src="/images/01_html_img/006_top_icon0.png"
                  alt="사회적기업 장관상수상 서울시 우수기업"
                  className="h-10 w-auto rounded-xs bg-white/95 p-1"
                />
                <img
                  src="/images/01_html_img/040_sgi_ci.png"
                  alt="SGI서울보증"
                  className="h-6 w-auto opacity-85"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-8 text-xs sm:grid-cols-3 lg:col-span-7">
              <div className="space-y-2.5">
                <p className="text-[10px] font-semibold tracking-[0.22em] text-[#B89B6A] uppercase">
                  JOURNEYS
                </p>
                <ul className="space-y-2 text-white/80">
                  <li><Link to="/packages" className="hover:text-white">일본 10개 권역 패키지</Link></li>
                  <li><Link to="/suginoi" className="hover:text-white">스기노이 호텔 전용관</Link></li>
                  <li><Link to="/day-tours" className="hover:text-white">전세차량 · 일일투어</Link></li>
                  <li><Link to="/golf" className="hover:text-white">일본 골프여행</Link></li>
                  <li><Link to="/packages/value" className="hover:text-white">무장애 · 가치여행</Link></li>
                </ul>
              </div>

              <div className="space-y-2.5">
                <p className="text-[10px] font-semibold tracking-[0.22em] text-[#B89B6A] uppercase">
                  CONCIERGE
                </p>
                <ul className="space-y-2 text-white/80">
                  <li><Link to="/inquiry" className="hover:text-white">1:1 맞춤견적 신청</Link></li>
                  <li><Link to="/reviews" className="hover:text-white">고객 여행후기</Link></li>
                  <li><Link to="/community/notices" className="hover:text-white">공지 · 할인쿠폰</Link></li>
                  <li><Link to="/community/faq" className="hover:text-white">자주묻는질문</Link></li>
                  <li><Link to="/weather" className="hover:text-white">일본 날씨 가이드</Link></li>
                </ul>
              </div>

              <div className="col-span-2 space-y-2.5 sm:col-span-1">
                <p className="text-[10px] font-semibold tracking-[0.22em] text-[#B89B6A] uppercase">
                  CHANNELS
                </p>
                <ul className="space-y-2 text-white/80">
                  <li>
                    <a href={COMPANY_INFO.kakaoUrl} target="_blank" rel="noreferrer" className="hover:text-[#FEE500]">
                      카카오톡 1:1 상담
                    </a>
                  </li>
                  <li>
                    <a href={`tel:${COMPANY_INFO.phone}`} className="inline-flex items-center gap-1.5 hover:text-white">
                      <Phone className="h-3 w-3 text-[#C23B4E]" />
                      {COMPANY_INFO.phone}
                    </a>
                  </li>
                  <li><a href={COMPANY_INFO.instagramUrl} target="_blank" rel="noreferrer" className="hover:text-white">인스타그램</a></li>
                  <li><a href={COMPANY_INFO.blogUrl} target="_blank" rel="noreferrer" className="hover:text-white">네이버 블로그</a></li>
                  <li><a href={COMPANY_INFO.donkiCouponUrl} target="_blank" rel="noreferrer" className="hover:text-white">돈키호테 할인쿠폰</a></li>
                </ul>
              </div>
            </div>
          </div>

          <div className="mt-8 flex flex-col justify-between gap-6 text-[11px] leading-relaxed text-white/55 lg:flex-row lg:items-end">
            <div className="space-y-1">
              <p className="text-xs font-medium text-white/85">
                {COMPANY_INFO.legalName} | 대표자 {COMPANY_INFO.ceo} | 사업자등록번호 {COMPANY_INFO.businessNo}
              </p>
              <p>
                관광사업자등록번호 {COMPANY_INFO.tourismNo} | 통신판매업신고번호 {COMPANY_INFO.ecommerceNo} | 개인정보보호관리자 {COMPANY_INFO.privacyOfficer}
              </p>
              <p>한국본사: {COMPANY_INFO.koreaAddress} · 일본지사: {COMPANY_INFO.japanBranchAddress} (TEL {COMPANY_INFO.japanBranchPhone})</p>
            </div>
            <div className="flex flex-wrap gap-x-5 gap-y-1.5 text-white/70">
              <Link to="/about" className="hover:text-white">회사소개</Link>
              <Link to="/legal/standard-terms" className="hover:text-white">국외여행 표준약관</Link>
              <Link to="/legal/privacy" className="font-semibold text-white">개인정보처리방침</Link>
              <Link to="/legal/service-terms" className="hover:text-white">이용약관</Link>
            </div>
          </div>
        </div>
      </footer>

      {/* Desktop Floating Utility Dock (appears after scrolling past hero; compact ↑ only on product detail to keep sticky quote clear) */}
      <aside
        aria-label="빠른 도구"
        className={`fixed bottom-5 right-3 z-30 hidden flex-col items-end gap-2 transition-all duration-300 lg:flex ${
          scrolled ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-4 opacity-0"
        }`}
      >
        {!location.pathname.startsWith("/products/") ? (
          <>
            <a
              href={COMPANY_INFO.donkiCouponUrl}
              target="_blank"
              rel="noreferrer"
              title="돈키호테 면세 10% + 최대 7% 할인쿠폰"
              aria-label="돈키호테 10+7% 할인쿠폰"
              className="flex items-center gap-1.5 rounded-full border border-[#B89B6A] bg-[#0F1114]/95 px-3 py-2 text-[11px] font-semibold text-[#F5F2EC] shadow-lg backdrop-blur-sm transition hover:border-[#C23B4E] hover:bg-[#C23B4E]"
            >
              <Tag className="h-3.5 w-3.5 text-[#B89B6A]" />
              <span>돈키 10+7%</span>
            </a>

            <button
              type="button"
              onClick={() => setRecentOpen(true)}
              title="최근 본 상품"
              aria-label={`최근 본 상품 (${recentProducts.length}건)`}
              className="flex items-center gap-1.5 rounded-full border border-[#E3DDD2] bg-white/95 px-2.5 py-2 text-xs font-medium text-[#141413] shadow-lg backdrop-blur-sm transition hover:border-[#C23B4E]"
            >
              <History className="h-4 w-4 text-[#B89B6A]" />
              <span className="rounded-full bg-[#EBE6DC] px-1.5 py-0.5 text-[10px] font-bold">
                {recentProducts.length}
              </span>
            </button>

            <a
              href={COMPANY_INFO.kakaoUrl}
              target="_blank"
              rel="noreferrer"
              title="카카오톡 1:1 상담"
              aria-label="카카오톡 1:1 상담"
              className="flex h-10 w-10 items-center justify-center rounded-full bg-[#FEE500] text-[#141413] shadow-lg transition hover:brightness-95"
            >
              <MessageCircle className="h-4 w-4" />
            </a>
          </>
        ) : null}

        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          title="맨 위로"
          aria-label="페이지 최상단으로 이동"
          className="flex h-10 w-10 items-center justify-center rounded-full bg-[#0F1114] text-white shadow-lg transition hover:bg-[#C23B4E]"
        >
          <ArrowUp className="h-4 w-4" />
        </button>
      </aside>

      {/* Stitch Screen 3: Mobile Sticky Frosted Concierge Bottom Dock */}
      <div className="fixed inset-x-0 bottom-0 z-30 border-t border-white/15 bg-[#0F1114]/92 px-3 py-2.5 backdrop-blur-xl lg:hidden">
        <div className="mx-auto flex max-w-md items-center gap-2">
          <a
            href={COMPANY_INFO.donkiCouponUrl}
            target="_blank"
            rel="noreferrer"
            className="flex items-center justify-center gap-1 rounded-xs border border-[#B89B6A]/65 bg-[#171A20] px-3 py-2.5 text-[11px] font-semibold text-[#F5F2EC]"
          >
            <Tag className="h-3.5 w-3.5 text-[#B89B6A]" />
            돈키쿠폰
          </a>
          <a
            href={COMPANY_INFO.kakaoUrl}
            target="_blank"
            rel="noreferrer"
            className="flex flex-1 items-center justify-center gap-1.5 rounded-xs bg-[#FEE500] py-2.5 text-xs font-bold text-[#141413]"
          >
            <MessageCircle className="h-4 w-4" />
            카카오톡 1:1
          </a>
          <button
            type="button"
            onClick={() => setQuoteOpen(true)}
            className="flex flex-[1.2] items-center justify-center gap-1 rounded-xs bg-[#C23B4E] py-2.5 text-xs font-semibold text-white"
          >
            <Sparkles className="h-3.5 w-3.5" />
            맞춤견적
          </button>
        </div>
      </div>

      <MobileDrawer open={drawerOpen} onClose={() => setDrawerOpen(false)} onOpenQuote={() => setQuoteOpen(true)} />

      <ModalDialog
        open={searchOpen}
        onClose={() => setSearchOpen(false)}
        title="일본스토리 통합 검색"
        subtitle="지역, 상품명, 스기노이, 전세차량, 후기를 한 번에 검색하세요."
      >
        <form onSubmit={handleSearchSubmit} className="space-y-4">
          <div className="flex gap-2">
            <input
              type="search"
              autoFocus
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="예: 스기노이, 홋카이도, 배리어프리, 교토 일일투어"
              className="field-control"
            />
            <button
              type="submit"
              className="shrink-0 rounded-xs bg-[#0F1114] px-5 py-2.5 text-sm font-medium text-white hover:bg-[#C23B4E]"
            >
              검색
            </button>
          </div>
          <div className="flex flex-wrap gap-2">
            {["스기노이", "벳푸", "홋카이도", "오키나와", "배리어프리", "일일투어", "골프"].map((tag) => (
              <button
                key={tag}
                type="button"
                onClick={() => {
                  setSearchOpen(false);
                  navigate(`/search?q=${encodeURIComponent(tag)}`);
                }}
                className="rounded-full border border-[#E3DDD2] bg-[#F5F2EC] px-3 py-1 text-xs text-[#5C5750] hover:border-[#C23B4E] hover:text-[#C23B4E]"
              >
                #{tag}
              </button>
            ))}
          </div>
        </form>
      </ModalDialog>

      <ModalDialog
        open={quoteOpen}
        onClose={() => setQuoteOpen(false)}
        title="1:1 맞춤여행 의뢰 (비회원)"
        subtitle="회원가입 없이 성함과 연락처만 남기시면 전담 디렉터가 맞춤 일정을 제안해 드립니다."
      >
        <QuoteForm compact />
      </ModalDialog>

      <ModalDialog
        open={recentOpen}
        onClose={() => setRecentOpen(false)}
        title="최근 살펴본 여정"
        subtitle="로그인 없이 현재 브라우저에 저장된 최근 조회 상품입니다."
      >
        {recentProducts.length === 0 ? (
          <div className="py-10 text-center text-sm text-[#5C5750]">
            아직 살펴보신 상품이 없습니다.
          </div>
        ) : (
          <div className="space-y-3">
            {recentProducts.map((p) => (
              <Link
                key={p.slug}
                to={`/products/${p.slug}`}
                onClick={() => setRecentOpen(false)}
                className="flex items-center gap-4 rounded-xs border border-[#E3DDD2] p-3 transition hover:border-[#C23B4E]"
              >
                <img src={p.thumbnail_url} alt={p.title} className="h-16 w-24 rounded-xs object-cover" />
                <div className="min-w-0 flex-1">
                  <span className="text-[10px] font-semibold tracking-wider text-[#B89B6A] uppercase">
                    {p.region_name}
                  </span>
                  <h4 className="truncate font-serif-kr text-sm font-medium text-[#141413]">{p.title}</h4>
                  <p className="text-xs font-semibold text-[#C23B4E]">{p.price_label}</p>
                </div>
              </Link>
            ))}
          </div>
        )}
      </ModalDialog>
    </div>
  );
}
