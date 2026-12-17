import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, MapPin } from "lucide-react";
import { PACKAGE_REGIONS, PRODUCTS, type Product } from "../data/catalog";

interface MapPinCoord {
  code: string;
  x: number;
  y: number;
}

const REGION_COORDS: Record<string, MapPinCoord> = {
  hokkaido: { code: "hokkaido", x: 242, y: 66 },
  tokyo: { code: "tokyo", x: 215, y: 196 },
  nagoya: { code: "nagoya", x: 181, y: 212 },
  osaka: { code: "osaka", x: 155, y: 222 },
  shikoku: { code: "shikoku", x: 129, y: 243 },
  fukuoka: { code: "fukuoka", x: 89, y: 245 },
  kyushu: { code: "kyushu", x: 96, y: 263 },
  value: { code: "value", x: 88, y: 292 },
  okinawa: { code: "okinawa", x: 52, y: 334 },
  miyako: { code: "miyako", x: 28, y: 355 },
};

interface JapanRegionExplorerProps {
  products?: Product[];
}

export function JapanRegionExplorer({ products = PRODUCTS }: JapanRegionExplorerProps) {
  const [activeCode, setActiveCode] = useState<string>("kyushu");
  const activeRegion = PACKAGE_REGIONS.find((r) => r.code === activeCode) || PACKAGE_REGIONS[0];
  const regionProducts = products
    .filter((p) => p.category === "package" && p.region_code === activeCode)
    .slice(0, 2);

  return (
    <section className="mx-auto max-w-[1380px] px-5 py-24 sm:px-8">
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[#E3DDD2] pb-6">
        <div>
          <span className="text-[11px] font-semibold tracking-[0.24em] text-[#B89B6A] uppercase">
            EXPLORE JAPAN BY REGION
          </span>
          <h2 className="mt-2 font-serif-kr text-3xl font-medium tracking-tight text-[#141413] sm:text-4xl">
            일본 전역 10개 권역, 우리만의 지도
          </h2>
        </div>
        <Link
          to="/packages"
          className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-wider text-[#C23B4E] uppercase hover:underline"
        >
          전체 권역 보기
          <ArrowRight className="h-3.5 w-3.5" />
        </Link>
      </div>

      <div className="mt-10 grid items-start gap-10 lg:grid-cols-12">
        <div className="grid gap-6 rounded-xs border border-[#E3DDD2] bg-white p-6 sm:grid-cols-12 lg:col-span-5">
          <div className="relative flex items-center justify-center rounded-xs bg-[#F5F2EC] p-3 sm:col-span-6">
            <svg viewBox="0 0 320 380" className="h-[320px] w-full max-w-[260px]" aria-label="일본 권역 선택 지도">
              <line x1="20" y1="190" x2="300" y2="190" stroke="#E3DDD2" strokeDasharray="3 3" />
              <line x1="160" y1="20" x2="160" y2="360" stroke="#E3DDD2" strokeDasharray="3 3" />

              <path
                d="M210,48 L244,32 L286,52 L276,84 L245,98 L216,92 L205,74 Z"
                fill={activeCode === "hokkaido" ? "#0F1114" : "#E3DDD2"}
                className="cursor-pointer transition-colors duration-300 hover:fill-[#0F1114]/65"
                onClick={() => setActiveCode("hokkaido")}
              />
              <path
                d="M208,112 L226,115 L236,162 L234,198 L214,214 L190,218 L170,225 L146,232 L114,235 L106,222 L134,205 L162,195 L186,174 L198,142 Z"
                fill={["tokyo", "nagoya", "osaka"].includes(activeCode) ? "#0F1114" : "#E3DDD2"}
                className="cursor-pointer transition-colors duration-300 hover:fill-[#0F1114]/65"
                onClick={() => setActiveCode("tokyo")}
              />
              <path
                d="M114,242 L145,235 L148,252 L118,256 Z"
                fill={activeCode === "shikoku" ? "#0F1114" : "#E3DDD2"}
                className="cursor-pointer transition-colors duration-300 hover:fill-[#0F1114]/65"
                onClick={() => setActiveCode("shikoku")}
              />
              <path
                d="M78,242 L106,240 L108,274 L92,302 L75,288 L74,258 Z"
                fill={["fukuoka", "kyushu", "value"].includes(activeCode) ? "#0F1114" : "#E3DDD2"}
                className="cursor-pointer transition-colors duration-300 hover:fill-[#0F1114]/65"
                onClick={() => setActiveCode("kyushu")}
              />
              <path
                d="M44,328 L62,324 L56,342 L40,342 Z"
                fill={activeCode === "okinawa" ? "#0F1114" : "#E3DDD2"}
                className="cursor-pointer transition-colors duration-300 hover:fill-[#0F1114]/65"
                onClick={() => setActiveCode("okinawa")}
              />
              <path
                d="M22,352 L36,349 L34,361 L20,360 Z"
                fill={activeCode === "miyako" ? "#0F1114" : "#E3DDD2"}
                className="cursor-pointer transition-colors duration-300 hover:fill-[#0F1114]/65"
                onClick={() => setActiveCode("miyako")}
              />

              {Object.values(REGION_COORDS).map((pt) => {
                const isActive = pt.code === activeCode;
                return (
                  <g key={pt.code} className="cursor-pointer" onClick={() => setActiveCode(pt.code)}>
                    {isActive ? <circle cx={pt.x} cy={pt.y} r="11" fill="#C23B4E" fillOpacity="0.25" /> : null}
                    <circle
                      cx={pt.x}
                      cy={pt.y}
                      r={isActive ? 5.5 : 3.5}
                      fill={isActive ? "#C23B4E" : "#0F1114"}
                      stroke="#FFFFFF"
                      strokeWidth="1.5"
                    />
                  </g>
                );
              })}
            </svg>
            <span className="absolute bottom-2.5 left-3 text-[10px] font-medium tracking-wider text-[#5C5750]">
              지도를 클릭해 권역을 선택하세요
            </span>
          </div>

          <div className="flex flex-col justify-between space-y-1 sm:col-span-6">
            {PACKAGE_REGIONS.map((reg, idx) => {
              const isActive = reg.code === activeCode;
              return (
                <button
                  key={reg.code}
                  type="button"
                  onClick={() => setActiveCode(reg.code)}
                  className={`flex items-center justify-between border-b border-[#E3DDD2]/70 px-2 py-2 text-left text-xs transition last:border-b-0 ${
                    isActive ? "font-semibold text-[#C23B4E]" : "text-[#5C5750] hover:text-[#0F1114]"
                  }`}
                >
                  <span className="flex items-center gap-2.5">
                    <span className="font-mono text-[10px] text-[#B89B6A]">{String(idx + 1).padStart(2, "0")}</span>
                    <span>{reg.name}</span>
                  </span>
                  <span className={`h-1.5 w-1.5 rounded-full ${isActive ? "bg-[#C23B4E]" : "bg-transparent"}`} />
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid gap-6 lg:col-span-7">
          <div className="relative aspect-[16/9] overflow-hidden rounded-xs bg-[#EBE6DC]">
            <img
              key={activeRegion.code}
              src={activeRegion.image_url}
              alt={activeRegion.name}
              className="h-full w-full object-cover transition duration-700"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0F1114]/88 via-[#0F1114]/25 to-transparent" />
            <div className="absolute inset-x-0 bottom-0 flex flex-wrap items-end justify-between gap-4 p-6 text-white sm:p-8">
              <div>
                <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold tracking-[0.22em] text-[#B89B6A] uppercase">
                  <MapPin className="h-3.5 w-3.5" />
                  {activeRegion.english}
                </span>
                <h3 className="mt-1 font-serif-kr text-2xl font-medium sm:text-3xl">{activeRegion.name}</h3>
                <p className="mt-1 text-xs text-white/85 sm:text-sm">{activeRegion.tagline}</p>
              </div>
              <Link
                to={`/packages/${activeRegion.code}`}
                className="inline-flex items-center gap-2 rounded-xs bg-white px-4 py-2.5 text-xs font-semibold text-[#0F1114] transition hover:bg-[#C23B4E] hover:text-white"
              >
                {activeRegion.name} 일정 보기
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>

          {regionProducts.length > 0 ? (
            <div className="grid gap-4 sm:grid-cols-2">
              {regionProducts.map((item) => (
                <Link
                  key={item.slug}
                  to={`/products/${item.slug}`}
                  className="group flex items-center gap-4 rounded-xs border border-[#E3DDD2] bg-white p-3.5 transition hover:border-[#C23B4E]"
                >
                  <img
                    src={item.thumbnail_url}
                    alt={item.title}
                    className="h-20 w-28 shrink-0 rounded-xs object-cover"
                  />
                  <div className="min-w-0 flex-1">
                    <span className="text-[10px] font-semibold tracking-wider text-[#B89B6A] uppercase">
                      {item.duration}
                    </span>
                    <h4 className="mt-0.5 line-clamp-1 font-serif-kr text-sm font-medium text-[#141413] group-hover:text-[#C23B4E]">
                      {item.title}
                    </h4>
                    <p className="tabular-nums mt-1 text-xs font-semibold text-[#0F1114]">{item.price_label}</p>
                  </div>
                </Link>
              ))}
            </div>
          ) : null}
        </div>
      </div>
    </section>
  );
}
