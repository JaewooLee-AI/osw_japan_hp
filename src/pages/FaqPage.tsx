import { useEffect, useState } from "react";
import { ChevronDown } from "lucide-react";
import { Link } from "react-router-dom";
import { FAQS, type FaqItem } from "../data/community";
import { getFaqs } from "../services/dataService";

const FAQ_CATEGORIES = ["전체", "맞춤견적·예약", "데이투어", "스기노이·호텔", "취소·변경"] as const;

export function FaqPage() {
  const [faqs, setFaqs] = useState<FaqItem[]>(FAQS);
  const [cat, setCat] = useState<string>("전체");

  useEffect(() => {
    getFaqs().then(setFaqs).catch(() => {});
  }, []);

  const visible = cat === "전체" ? faqs : faqs.filter((f) => f.category === cat);

  return (
    <div className="mx-auto max-w-[980px] px-4 py-12 sm:px-6">
      <div className="border-b border-[#E7E2DA] pb-8">
        <span className="text-xs font-bold tracking-widest text-[#C84B61] uppercase">FAQ</span>
        <h1 className="mt-2 font-serif-kr text-3xl font-semibold text-[#1C1917]">자주묻는질문 (FAQ)</h1>
        <p className="mt-2 text-sm text-[#57534E]">
          단독 패키지, 일일투어, 스기노이 호텔 예약 및 취소 규정에 대해 자주 문의하시는 내용을 모았습니다.
        </p>
      </div>

      <div className="mt-6 flex flex-wrap gap-2">
        {FAQ_CATEGORIES.map((c) => (
          <button
            key={c}
            type="button"
            onClick={() => setCat(c)}
            className={`rounded-full px-4 py-2 text-xs font-semibold transition ${
              cat === c
                ? "bg-[#1E4D4F] text-white"
                : "border border-[#E7E2DA] bg-white text-[#57534E] hover:border-[#C84B61]"
            }`}
          >
            {c}
          </button>
        ))}
      </div>

      <div className="mt-8 space-y-3">
        {visible.map((item) => (
          <details
            key={item.id}
            className="group rounded-lg border border-[#E7E2DA] bg-white px-5 py-4 open:border-[#1E4D4F]/40"
          >
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-sm font-semibold text-[#1C1917]">
              <div className="flex items-center gap-2.5">
                <span className="shrink-0 rounded bg-[#F3EFEA] px-2 py-0.5 text-[11px] font-bold text-[#1E4D4F]">
                  {item.category}
                </span>
                <span>{item.question}</span>
              </div>
              <ChevronDown className="h-4 w-4 shrink-0 text-[#57534E] transition group-open:rotate-180" />
            </summary>
            <p className="mt-3 border-t border-[#E7E2DA] pt-3 text-sm leading-relaxed text-[#57534E]">{item.answer}</p>
          </details>
        ))}
      </div>

      <div className="mt-10 flex flex-wrap items-center justify-between gap-4 rounded-xl border border-[#E7E2DA] bg-[#F3EFEA] p-6">
        <div>
          <h2 className="text-base font-bold text-[#1C1917]">원하시는 답변을 찾지 못하셨나요?</h2>
          <p className="mt-1 text-xs text-[#57534E]">비회원 여행상담 또는 취소·변경 요청 폼을 통해 1:1 안내받으세요.</p>
        </div>
        <Link
          to="/inquiry"
          className="rounded bg-[#C84B61] px-5 py-2.5 text-xs font-semibold text-white hover:bg-[#A8374C]"
        >
          1:1 상담 접수하기
        </Link>
      </div>
    </div>
  );
}
