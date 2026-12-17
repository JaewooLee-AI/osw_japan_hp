import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Car, Minus, Plus, ShieldCheck, Users } from "lucide-react";

interface VehicleOption {
  id: "beppu" | "osaka" | "sapporo";
  region: string;
  sub: string;
  slug: string;
  image: string;
  durations: { label: string; teamPrice: number; detail: string }[];
}

const VEHICLE_OPTIONS: VehicleOption[] = [
  {
    id: "beppu",
    region: "벳푸 · 유후인",
    sub: "스기노이 호텔 로비 픽업 · 아프리칸 사파리 · 지옥온천",
    slug: "daytour-beppu-private-4h8h",
    image: "/images/editorial/yufuin-lake.jpg",
    durations: [
      { label: "4시간 핵심투어", teamPrice: 600000, detail: "벳푸 지옥온천 + 유후인 또는 사파리 핵심 코스" },
      { label: "8시간 종일투어", teamPrice: 750000, detail: "스기노이·유후인·벳푸·후쿠오카 공항 연계 가능" },
    ],
  },
  {
    id: "osaka",
    region: "오사카 · 교토",
    sub: "교토 기요미즈데라 · 아라시야마 · 나라 · 고베 자유 구성",
    slug: "daytour-osaka-private",
    image: "/images/editorial/hero-kyoto.jpg",
    durations: [
      { label: "9시간 프라이빗 종일", teamPrice: 820000, detail: "오사카 숙소 앞 픽업/샌딩 · 전담 차량+가이드" },
    ],
  },
  {
    id: "sapporo",
    region: "삿포로 · 비에이",
    sub: "청의 호수 · 패치워크 로드 · 오타루 운하 단독 드라이브",
    slug: "daytour-sapporo-private",
    image: "/images/editorial/hero-hokkaido.jpg",
    durations: [
      { label: "9시간 설경·대자연 종일", teamPrice: 940000, detail: "눈길 베테랑 기사 동행 · 삿포로 호텔 픽업/샌딩" },
    ],
  },
];

export function VehicleCalculator() {
  const [regionId, setRegionId] = useState<VehicleOption["id"]>("beppu");
  const [durIdx, setDurIdx] = useState(1);
  const [people, setPeople] = useState(6);

  const selected = VEHICLE_OPTIONS.find((v) => v.id === regionId) || VEHICLE_OPTIONS[0];
  const safeDurIdx = durIdx < selected.durations.length ? durIdx : 0;
  const dur = selected.durations[safeDurIdx];
  const perPerson = Math.round(dur.teamPrice / people);

  const inquiryHref = `/inquiry?region=${encodeURIComponent(selected.region)}&travelers=${encodeURIComponent(
    `총 ${people}명`
  )}&note=${encodeURIComponent(
    `[전세차량 계산기 문의] ${selected.region} · ${dur.label} · ${people}명 기준 (팀당 ₩${dur.teamPrice.toLocaleString()} / 1인 약 ₩${perPerson.toLocaleString()})`
  )}`;

  return (
    <section id="calculator" className="bg-[#0F1114] py-24 text-[#F5F2EC]">
      <div className="mx-auto max-w-[1380px] px-5 sm:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          <div className="space-y-6 lg:col-span-5">
            <div className="flex items-center gap-3">
              <span className="h-[1px] w-8 bg-[#B89B6A]" />
              <span className="text-[11px] font-semibold tracking-[0.24em] text-[#B89B6A] uppercase">
                TRANSPARENT VEHICLE PRICING
              </span>
            </div>
            <h2 className="font-serif-kr text-3xl font-light leading-snug text-white sm:text-4xl">
              인원이 늘어날수록 가벼워지는
              <br />
              단독 전세차량 투명 계산기
            </h2>
            <p className="text-sm leading-relaxed text-white/70">
              일본스토리 프라이빗 데이투어는 1인당 과금이 아닌 <strong className="text-white">팀당 전용차량·가이드 정액제</strong>입니다.
              3대 가족이나 부모님과 함께할수록 합리적인 비용을 직접 계산해 보세요.
            </p>

            <div className="overflow-hidden rounded-xs border border-white/15">
              <img
                src={selected.image}
                alt={selected.region}
                className="h-52 w-full object-cover transition duration-500"
              />
              <div className="bg-[#171A20] px-5 py-3.5 text-xs text-white/75">
                <span className="font-semibold text-[#B89B6A]">{selected.region}</span> — {selected.sub}
              </div>
            </div>
          </div>

          <div className="rounded-xs border border-white/15 bg-[#171A20] p-6 sm:p-10 lg:col-span-7">
            {/* Step 1: Region */}
            <div>
              <span className="text-[11px] font-semibold tracking-[0.18em] text-[#B89B6A] uppercase">
                01. 출발 권역 선택
              </span>
              <div className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-3">
                {VEHICLE_OPTIONS.map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => {
                      setRegionId(opt.id);
                      setDurIdx(opt.id === "beppu" ? 1 : 0);
                    }}
                    className={`rounded-xs border px-4 py-3 text-left transition ${
                      regionId === opt.id
                        ? "border-[#C23B4E] bg-[#C23B4E] text-white"
                        : "border-white/15 bg-[#0F1114] text-white/75 hover:border-[#B89B6A]"
                    }`}
                  >
                    <span className="block text-sm font-semibold">{opt.region}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Step 2: Duration */}
            <div className="mt-7">
              <span className="text-[11px] font-semibold tracking-[0.18em] text-[#B89B6A] uppercase">
                02. 투어 시간 선택
              </span>
              <div className="mt-3 flex flex-wrap gap-2.5">
                {selected.durations.map((d, i) => (
                  <button
                    key={d.label}
                    type="button"
                    onClick={() => setDurIdx(i)}
                    className={`rounded-xs border px-4 py-2.5 text-xs font-medium transition ${
                      safeDurIdx === i
                        ? "border-[#B89B6A] bg-[#B89B6A] text-[#0F1114]"
                        : "border-white/15 bg-[#0F1114] text-white/80 hover:border-white/40"
                    }`}
                  >
                    {d.label}
                  </button>
                ))}
              </div>
              <p className="mt-2 text-xs text-white/60">{dur.detail}</p>
            </div>

            {/* Step 3: Travelers Slider & Stepper */}
            <div className="mt-7">
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-semibold tracking-[0.18em] text-[#B89B6A] uppercase">
                  03. 우리 일행 인원수
                </span>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setPeople((p) => Math.max(2, p - 1))}
                    aria-label="인원 감소"
                    className="flex h-7 w-7 items-center justify-center rounded-xs border border-white/20 bg-[#0F1114] text-white hover:border-[#B89B6A]"
                  >
                    <Minus className="h-3.5 w-3.5" />
                  </button>
                  <span className="inline-flex min-w-[64px] items-center justify-center gap-1 font-mono text-sm font-bold text-white">
                    <Users className="h-3.5 w-3.5 text-[#B89B6A]" />
                    {people}명
                  </span>
                  <button
                    type="button"
                    onClick={() => setPeople((p) => Math.min(8, p + 1))}
                    aria-label="인원 증가"
                    className="flex h-7 w-7 items-center justify-center rounded-xs border border-white/20 bg-[#0F1114] text-white hover:border-[#B89B6A]"
                  >
                    <Plus className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
              <input
                type="range"
                min={2}
                max={8}
                value={people}
                aria-label="동행 인원수 조절"
                onChange={(e) => setPeople(Number(e.target.value))}
                className="mt-3 w-full accent-[#C23B4E]"
              />
              <div className="mt-1 flex justify-between font-mono text-[10px] text-white/45">
                <span>2인</span>
                <span>4인 가족</span>
                <span>6인 (3대)</span>
                <span>8인 대가족</span>
              </div>
            </div>

            {/* Live Calculation Output */}
            <div className="mt-8 grid gap-4 border-t border-white/15 pt-6 sm:grid-cols-2">
              <div className="rounded-xs border border-white/10 bg-[#0F1114] p-4">
                <span className="flex items-center gap-1.5 text-[11px] text-white/60">
                  <Car className="h-3.5 w-3.5 text-[#B89B6A]" />
                  전용차량 + 한국어 가이드 팀 총액
                </span>
                <p className="tabular-nums mt-1.5 text-2xl font-semibold text-white">
                  ₩{dur.teamPrice.toLocaleString()}
                </p>
              </div>
              <div className="rounded-xs border border-[#B89B6A]/40 bg-[#C23B4E]/15 p-4">
                <span className="text-[11px] text-[#F5F2EC]/80">{people}인 기준 1인당 환산 요금</span>
                <p className="tabular-nums mt-1.5 text-2xl font-bold text-[#F5F2EC]">
                  ₩{perPerson.toLocaleString()}
                  <span className="ml-1 text-xs font-normal text-white/70">/ 1인</span>
                </p>
              </div>
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
              <span className="inline-flex items-center gap-1.5 text-[11px] text-white/60">
                <ShieldCheck className="h-3.5 w-3.5 text-[#B89B6A]" />
                유류비·고속도로비·주차비 포함 (입장료·식사 별도)
              </span>
              <div className="flex gap-2.5">
                <Link
                  to={`/products/${selected.slug}`}
                  className="rounded-xs border border-white/25 px-4 py-2.5 text-xs font-medium text-white hover:bg-white/10"
                >
                  투어 상세 보기
                </Link>
                <Link
                  to={inquiryHref}
                  className="inline-flex items-center gap-1.5 rounded-xs bg-[#C23B4E] px-5 py-2.5 text-xs font-semibold text-white transition hover:bg-[#A32E3F]"
                >
                  이 조건으로 견적 의뢰
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
