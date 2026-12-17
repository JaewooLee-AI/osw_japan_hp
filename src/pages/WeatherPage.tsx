import { CloudSun, Snowflake, Sun, Umbrella } from "lucide-react";
import { WEATHER_REGIONS } from "../data/community";

export function WeatherPage() {
  return (
    <div className="mx-auto max-w-[1200px] px-4 py-12 sm:px-6">
      <div className="border-b border-[#E7E2DA] pb-8">
        <span className="text-xs font-bold tracking-widest text-[#C84B61] uppercase">SEASONAL WEATHER GUIDE</span>
        <h1 className="mt-2 font-serif-kr text-3xl font-semibold text-[#1C1917] sm:text-4xl">
          일본 권역별 날씨 · 옷차림 안내
        </h1>
        <p className="mt-2 text-sm text-[#57534E]">
          남북으로 긴 일본은 홋카이도와 오키나와의 기온 차가 큽니다. 출발 시기별 평균 기온과 옷차림 팁을 확인하세요.
        </p>
      </div>

      <div className="mt-8 grid gap-6">
        {WEATHER_REGIONS.map((item) => (
          <section key={item.region} className="rounded-xl border border-[#E7E2DA] bg-white p-6 shadow-sm">
            <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-[#E7E2DA] pb-3">
              <h2 className="font-serif-kr text-xl font-semibold text-[#1C1917]">{item.region}</h2>
              <span className="text-xs font-medium text-[#1E4D4F]">{item.cities}</span>
            </div>

            <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {[
                { label: "봄 (3~5월)", icon: CloudSun, color: "text-[#C84B61]", data: item.spring },
                { label: "여름 (6~8월)", icon: Sun, color: "text-amber-600", data: item.summer },
                { label: "가을 (9~11월)", icon: Umbrella, color: "text-orange-700", data: item.autumn },
                { label: "겨울 (12~2월)", icon: Snowflake, color: "text-[#1E4D4F]", data: item.winter },
              ].map((s) => (
                <div key={s.label} className="rounded-lg bg-[#FAF8F5] p-4">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-[#1C1917]">{s.label}</span>
                    <s.icon className={`h-4 w-4 ${s.color}`} />
                  </div>
                  <p className="mt-1.5 text-sm font-bold text-[#1E4D4F]">{s.data.temp}</p>
                  <p className="mt-1 text-xs leading-relaxed text-[#57534E]">{s.data.tip}</p>
                </div>
              ))}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}
