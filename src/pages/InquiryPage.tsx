import { useSearchParams } from "react-router-dom";
import { MessageCircle, Phone, ShieldCheck } from "lucide-react";
import { COMPANY_INFO } from "../data/company";
import { QuoteForm } from "../components/QuoteForm";

export function InquiryPage() {
  const [params] = useSearchParams();
  const typeParam = params.get("type");
  const defaultType =
    typeParam === "cancel" ? "cancel_change" : typeParam === "general" ? "general" : "custom_quote";
  const defaultRegion = params.get("region") || "";
  const defaultTravelers = params.get("travelers") || undefined;
  const defaultNote = params.get("note") || "";

  return (
    <div className="mx-auto max-w-[1160px] px-5 py-14 sm:px-8">
      <div className="border-b border-[#E3DDD2] pb-8">
        <span className="text-[11px] font-semibold tracking-[0.24em] text-[#C23B4E] uppercase">
          CONCIERGE & INQUIRY
        </span>
        <h1 className="mt-2 font-serif-kr text-3xl font-medium text-[#141413] sm:text-4xl">
          맞춤여행 견적 · 여행상담 · 취소요청
        </h1>
        <p className="mt-2 text-sm text-[#5C5750]">
          복잡한 회원가입 없이 성함과 연락처만으로 우리 가족·일행에 딱 맞는 일본 여행 견적을 받아보실 수 있습니다.
        </p>
      </div>

      <div className="mt-10 grid gap-8 lg:grid-cols-12">
        <div className="rounded-xs border border-[#E3DDD2] bg-white p-6 shadow-sm sm:p-8 lg:col-span-8">
          <QuoteForm
            defaultType={defaultType}
            defaultRegion={defaultRegion}
            defaultTravelers={defaultTravelers}
            defaultNote={defaultNote}
          />
        </div>

        <aside className="space-y-4 lg:col-span-4">
          <div className="rounded-xs border border-[#E3DDD2] bg-[#0F1114] p-6 text-white">
            <h2 className="font-serif-kr text-lg font-medium">실시간 빠른 상담</h2>
            <p className="mt-1.5 text-xs leading-relaxed text-white/70">
              급한 일정 확인이나 실시간 객실 잔여 여부는 카카오톡 채널 및 직통 전화로 바로 문의하세요.
            </p>
            <div className="mt-4 space-y-2.5">
              <a
                href={COMPANY_INFO.kakaoUrl}
                target="_blank"
                rel="noreferrer"
                className="flex w-full items-center justify-center gap-2 rounded-xs bg-[#FEE500] py-2.5 text-xs font-bold text-[#141413]"
              >
                <MessageCircle className="h-4 w-4" />
                카카오톡 1:1 채널 상담
              </a>
              <a
                href={`tel:${COMPANY_INFO.phone}`}
                className="flex w-full items-center justify-center gap-2 rounded-xs border border-white/25 py-2.5 text-xs font-semibold text-white hover:bg-white/10"
              >
                <Phone className="h-4 w-4 text-[#B89B6A]" />
                한국 본사 {COMPANY_INFO.phone}
              </a>
            </div>
          </div>

          <div className="rounded-xs border border-[#E3DDD2] bg-white p-6 text-xs leading-relaxed text-[#5C5750]">
            <div className="flex items-center gap-2 font-bold text-[#141413]">
              <ShieldCheck className="h-4 w-4 text-[#B89B6A]" />
              안심 상담 안내
            </div>
            <ul className="mt-3 space-y-1.5">
              <li>• 접수하신 견적 문의는 무료이며 계약 의무가 없습니다.</li>
              <li>• 노쇼핑·노옵션·노팁 기준으로 투명한 견적서를 제공합니다.</li>
              <li>• 일본 벳푸 직영 지사를 통해 현지 차량·호텔을 직접 확인합니다.</li>
            </ul>
          </div>
        </aside>
      </div>
    </div>
  );
}
