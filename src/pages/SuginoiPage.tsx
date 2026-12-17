import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Check, Sparkles, Utensils, Waves } from "lucide-react";
import { PRODUCTS, type Product } from "../data/catalog";
import { getProducts } from "../services/dataService";
import { ProductCard } from "../components/ProductCard";
import { QuoteForm } from "../components/QuoteForm";

export function SuginoiPage() {
  const [wings, setWings] = useState<Product[]>(PRODUCTS.filter((p) => p.category === "hotel"));

  useEffect(() => {
    getProducts({ category: "hotel" }).then(setWings).catch(() => {});
  }, []);

  return (
    <div>
      {/* Full-bleed Hero under transparent header */}
      <section className="relative flex min-h-[480px] flex-col justify-end overflow-hidden bg-[#0F1114] pt-24 text-white">
        <img
          src="/images/editorial/suginoi-pool.jpg"
          alt="벳푸만과 스기노이 호텔"
          className="animate-kenburns absolute inset-0 h-full w-full object-cover opacity-75"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0F1114] via-[#0F1114]/45 to-[#0F1114]/35" />
        <div className="relative z-10 mx-auto w-full max-w-[1380px] px-5 pb-14 sm:px-8">
          <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold tracking-[0.24em] text-[#B89B6A] uppercase">
            <Sparkles className="h-3.5 w-3.5" />
            BEPPU DIRECT PARTNER · 365 DAYS SPECIAL
          </span>
          <h1 className="mt-3 font-serif-kr text-3xl font-light sm:text-5xl">
            벳푸 스기노이 호텔 전용관
          </h1>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-white/85 sm:text-base">
            5단 계단식 노천탕 타나유, 환상적인 야외 온천 수영장 아쿠아가든과 실내 워터파크 아쿠아비트까지.
            조·석식 포함 풀보드 조건을 일본스토리 벳푸 지사 직거래 특가로 안내해 드립니다.
          </p>
        </div>
      </section>

      {/* Wing Cards */}
      <section className="mx-auto max-w-[1360px] px-5 py-16 sm:px-8">
        <div className="border-b border-[#E4DFD6] pb-4">
          <span className="text-[11px] font-semibold tracking-[0.2em] text-[#B53D52] uppercase">ACCOMMODATION WINGS</span>
          <h2 className="mt-1.5 font-serif-kr text-2xl font-medium text-[#171513] sm:text-3xl">
            관별 객실 안내 (소라관 · 니지관 · 호시관)
          </h2>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-8 md:grid-cols-3">
          {wings.map((wing) => (
            <ProductCard key={wing.slug} product={wing} />
          ))}
        </div>

        {/* Comparison Table */}
        <div className="mt-16 overflow-hidden rounded-sm border border-[#E4DFD6] bg-white">
          <div className="border-b border-[#E4DFD6] bg-[#F8F6F1] px-6 py-4">
            <h3 className="font-serif-kr text-lg font-medium text-[#171513]">한눈에 비교하는 스기노이 3개 관</h3>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[680px] text-left text-sm">
              <thead className="border-b border-[#E4DFD6] bg-[#EFECE6]/60 text-xs font-semibold text-[#171513]">
                <tr>
                  <th className="px-6 py-4">구분</th>
                  <th className="px-6 py-4">니지관 (NIJI)</th>
                  <th className="px-6 py-4">소라관 (SORA)</th>
                  <th className="px-6 py-4">호시관 (HOSHI)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E4DFD6] text-xs text-[#645E57]">
                <tr>
                  <td className="px-6 py-4 font-semibold text-[#171513]">특징 / 오픈</td>
                  <td className="px-6 py-4">가장 실속 있고 접근성이 좋은 가족형 객실</td>
                  <td className="px-6 py-4">2023년 오픈 프리미엄 윙 · 고지대 절경</td>
                  <td className="px-6 py-4">2025년 1월 오픈 최신 플래그십 동</td>
                </tr>
                <tr>
                  <td className="px-6 py-4 font-semibold text-[#171513]">식사 레스토랑</td>
                  <td className="px-6 py-4">씨다팰리스 (월드 뷔페)</td>
                  <td className="px-6 py-4">테라스 & 다이닝 소라 (전용 뷔페)</td>
                  <td className="px-6 py-4">전용 스카이 다이닝 뷔페</td>
                </tr>
                <tr>
                  <td className="px-6 py-4 font-semibold text-[#171513]">온천 · 부대시설</td>
                  <td className="px-6 py-4">타나유 · 아쿠아가든 · 아쿠아비트 무료</td>
                  <td className="px-6 py-4">전용 소라유 + 타나유 · 아쿠아가든 무료</td>
                  <td className="px-6 py-4">최상층 온천 + 전 시설 무료</td>
                </tr>
                <tr>
                  <td className="px-6 py-4 font-semibold text-[#171513]">1박 기준가 (조석식 포함)</td>
                  <td className="px-6 py-4 font-bold text-[#B53D52]">₩301,000 ~</td>
                  <td className="px-6 py-4 font-bold text-[#B53D52]">₩320,000 ~</td>
                  <td className="px-6 py-4 font-bold text-[#B53D52]">₩378,000 ~</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        {/* Facilities + Direct Inquiry */}
        <div className="mt-16 grid gap-10 lg:grid-cols-12">
          <div className="space-y-6 lg:col-span-7">
            <h3 className="font-serif-kr text-2xl font-medium text-[#171513]">스기노이 호텔 대표 시설 & 연계 투어</h3>
            <div className="grid gap-5 sm:grid-cols-2">
              <div className="rounded-sm border border-[#E4DFD6] bg-white p-6">
                <Waves className="h-6 w-6 text-[#1B4345]" />
                <h4 className="mt-3 font-serif-kr text-base font-medium text-[#171513]">타나유 & 아쿠아가든</h4>
                <p className="mt-2 text-xs leading-relaxed text-[#645E57]">
                  벳푸만 바다와 하늘이 맞닿은 5단 계단식 노천탕 타나유와 수영복 착용 야외 온천 아쿠아가든·분수쇼를 무료로 즐기실 수 있습니다.
                </p>
              </div>
              <div className="rounded-sm border border-[#E4DFD6] bg-white p-6">
                <Utensils className="h-6 w-6 text-[#B53D52]" />
                <h4 className="mt-3 font-serif-kr text-base font-medium text-[#171513]">조·석식 프리미엄 뷔페</h4>
                <p className="mt-2 text-xs leading-relaxed text-[#645E57]">
                  오이타 현지 식재료와 스테이크·스시·디저트를 무제한으로 즐기는 뷔페 식사가 기본 포함되어 부모님과 아이 모두 만족합니다.
                </p>
              </div>
            </div>
            <div className="rounded-sm border border-[#E4DFD6] bg-[#EFECE6]/70 p-6">
              <p className="text-[11px] font-semibold tracking-wider text-[#1B4345] uppercase">PRIVATE DAY TOUR TIP</p>
              <p className="mt-1.5 text-sm font-medium text-[#171513]">
                스기노이 호텔 로비 픽업으로 유후인·지옥온천·아프리칸 사파리를 도는{" "}
                <Link to="/products/daytour-beppu-private-4h8h" className="text-[#B53D52] underline">
                  벳푸+유후인 단독 데이투어(4/8시간)
                </Link>
                를 함께 예약하시면 이동이 더욱 편안합니다.
              </p>
              <ul className="mt-3 space-y-1.5 text-xs text-[#645E57]">
                <li className="flex items-center gap-1.5">
                  <Check className="h-3.5 w-3.5 text-[#1B4345]" />
                  벳푸역 ↔ 스기노이 호텔 무료 셔틀버스 상시 운행
                </li>
                <li className="flex items-center gap-1.5">
                  <Check className="h-3.5 w-3.5 text-[#1B4345]" />
                  일본 벳푸 현지 직영지사 실시간 객실 확인
                </li>
              </ul>
            </div>
          </div>

          <div className="rounded-sm border border-[#E4DFD6] bg-white p-7 lg:col-span-5">
            <h3 className="font-serif-kr text-lg font-medium text-[#171513]">스기노이 객실 가능 여부 & 요금 문의</h3>
            <p className="mt-1 mb-5 text-xs text-[#645E57]">
              희망 투숙일과 객실 타입(소라관·니지관·호시관), 인원을 남겨주시면 실시간 확인 후 안내드립니다.
            </p>
            <QuoteForm compact defaultRegion="스기노이 호텔" productTitle="벳푸 스기노이 호텔 객실 문의" />
          </div>
        </div>
      </section>
    </div>
  );
}
