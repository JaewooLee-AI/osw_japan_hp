import { useEffect, useRef, useState, type FormEvent } from "react";
import { CheckCircle2, Send } from "lucide-react";
import { PACKAGE_REGIONS } from "../data/catalog";
import { submitInquiry, type InquiryPayload, type InquiryResult } from "../services/dataService";

interface QuoteFormProps {
  defaultType?: "custom_quote" | "general" | "cancel_change";
  productSlug?: string;
  productTitle?: string;
  defaultRegion?: string;
  defaultTravelers?: string;
  defaultNote?: string;
  compact?: boolean;
  onSubmitted?: (result: InquiryResult) => void;
}

export function QuoteForm({
  defaultType = "custom_quote",
  productSlug,
  productTitle,
  defaultRegion = "",
  defaultTravelers = "성인 4명 (가족)",
  defaultNote = "",
  compact = false,
  onSubmitted,
}: QuoteFormProps) {
  const formRef = useRef<HTMLFormElement>(null);
  const announcerRef = useRef<HTMLDivElement>(null);

  const [inquiryType, setInquiryType] = useState<"custom_quote" | "general" | "cancel_change">(defaultType);
  const [customerName, setCustomerName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [region, setRegion] = useState(defaultRegion);
  const [preferredDate, setPreferredDate] = useState("");
  const [duration, setDuration] = useState("2박 3일");
  const [travelersCount, setTravelersCount] = useState(defaultTravelers);
  const [budgetRange, setBudgetRange] = useState("100만원 ~ 150만원 / 1인");
  const [message, setMessage] = useState(
    defaultNote || (productTitle ? `[${productTitle}] 상품 일정 및 견적 문의드립니다.` : "")
  );

  const [submitting, setSubmitting] = useState(false);
  const [result, setResult] = useState<InquiryResult | null>(null);
  const [submitError, setSubmitError] = useState("");

  useEffect(() => {
    setInquiryType(defaultType);
  }, [defaultType]);

  useEffect(() => {
    if (defaultRegion) setRegion(defaultRegion);
  }, [defaultRegion]);

  useEffect(() => {
    if (defaultTravelers) setTravelersCount(defaultTravelers);
  }, [defaultTravelers]);

  useEffect(() => {
    if (defaultNote) setMessage(defaultNote);
  }, [defaultNote]);

  // Modern Web Guidance: sync aria-invalid and fallback class only after blur/change/invalid
  useEffect(() => {
    const form = formRef.current;
    if (!form) return;

    const flagged = new WeakSet<Element>();

    const syncField = (el: EventTarget | null, announce = false) => {
      if (!(el instanceof HTMLInputElement || el instanceof HTMLSelectElement || el instanceof HTMLTextAreaElement)) {
        return;
      }
      const isValid = el.validity.valid;
      const errId = el.dataset.error;
      if (!isValid) {
        el.classList.add("user-invalid-fallback");
        el.setAttribute("aria-invalid", "true");
        if (errId) el.setAttribute("aria-describedby", errId);
        flagged.add(el);
        if (announce && announcerRef.current && errId) {
          const errNode = document.getElementById(errId);
          if (errNode) announcerRef.current.textContent = errNode.textContent || "";
        }
      } else if (flagged.has(el) || el.getAttribute("aria-invalid") !== "true") {
        el.classList.remove("user-invalid-fallback");
        el.setAttribute("aria-invalid", "false");
        el.removeAttribute("aria-describedby");
        flagged.delete(el);
      }
    };

    form.querySelectorAll("input, select, textarea").forEach((el) => {
      if (!el.hasAttribute("aria-invalid")) el.setAttribute("aria-invalid", "false");
    });

    const onBlur = (e: FocusEvent) => syncField(e.target, true);
    const onInput = (e: Event) => {
      const t = e.target;
      if (t instanceof HTMLElement && t.getAttribute("aria-invalid") === "true") {
        syncField(t, false);
      }
    };
    const onChange = (e: Event) => syncField(e.target, true);
    const onInvalid = (e: Event) => syncField(e.target, false);

    form.addEventListener("blur", onBlur, true);
    form.addEventListener("input", onInput);
    form.addEventListener("change", onChange, true);
    form.addEventListener("invalid", onInvalid, true);

    return () => {
      form.removeEventListener("blur", onBlur, true);
      form.removeEventListener("input", onInput);
      form.removeEventListener("change", onChange, true);
      form.removeEventListener("invalid", onInvalid, true);
    };
  }, []);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setSubmitError("");
    const form = formRef.current;
    if (form && !form.checkValidity()) {
      const firstInvalid = form.querySelector<HTMLElement>(":invalid");
      firstInvalid?.focus();
      return;
    }

    setSubmitting(true);
    try {
      const payload: InquiryPayload = {
        inquiry_type: inquiryType,
        product_slug: productSlug,
        product_title: productTitle,
        customer_name: customerName.trim(),
        phone: phone.trim(),
        email: email.trim(),
        preferred_date: preferredDate,
        duration,
        travelers_count: travelersCount,
        region,
        budget_range: budgetRange,
        message: message.trim(),
      };
      const res = await submitInquiry(payload);
      setResult(res);
      onSubmitted?.(res);
    } catch {
      setSubmitError("접수 중 오류가 발생했습니다. 잠시 후 다시 시도하거나 카카오톡 상담을 이용해 주세요.");
    } finally {
      setSubmitting(false);
    }
  };

  if (result) {
    return (
      <div className="rounded-sm border border-[#B89B6A]/45 bg-[#F5F2EC] p-6 text-center">
        <CheckCircle2 className="mx-auto h-10 w-10 text-[#C23B4E]" />
        <h3 className="mt-3 font-serif-kr text-lg font-semibold text-[#141413]">
          비회원 맞춤 의뢰가 접수되었습니다
        </h3>
        <p className="mt-1.5 text-sm text-[#5C5750]">
          담당 일본 전담 디렉터가 확인 후 영업일 기준 빠르게 연락드리겠습니다.
        </p>
        <div className="mx-auto mt-4 max-w-xs rounded-sm border border-[#E3DDD2] bg-white px-4 py-3 text-left text-xs">
          <div className="flex justify-between py-1">
            <span className="text-[#5C5750]">접수번호</span>
            <span className="font-mono font-bold text-[#0F1114]">{result.referenceNo}</span>
          </div>
          <div className="flex justify-between py-1">
            <span className="text-[#5C5750]">성함 / 연락처</span>
            <span className="font-medium text-[#141413]">
              {customerName} ({phone})
            </span>
          </div>
          <div className="flex justify-between py-1">
            <span className="text-[#5C5750]">연동 상태</span>
            <span className="font-medium text-[#C23B4E]">
              {result.source === "supabase" ? "Supabase DB 저장 완료" : "시안 프리뷰 저장"}
            </span>
          </div>
        </div>
        <button
          type="button"
          onClick={() => {
            setResult(null);
            setMessage("");
          }}
          className="mt-5 rounded-xs border border-[#0F1114] px-4 py-2 text-xs font-semibold text-[#0F1114] transition hover:bg-[#0F1114] hover:text-white"
        >
          추가 의뢰 작성하기
        </button>
      </div>
    );
  }

  return (
    <form ref={formRef} onSubmit={handleSubmit} noValidate className="space-y-4">
      <div ref={announcerRef} aria-live="polite" className="visually-hidden" />

      {!compact ? (
        <div className="grid grid-cols-3 gap-1.5 rounded-xs bg-[#EFECE6] p-1">
          {[
            { id: "custom_quote", label: "맞춤여행 견적" },
            { id: "general", label: "일반 여행상담" },
            { id: "cancel_change", label: "취소·변경 요청" },
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setInquiryType(tab.id as typeof inquiryType)}
              className={`rounded-xs py-2 text-xs font-semibold transition ${
                inquiryType === tab.id
                  ? "bg-[#0F1114] text-white"
                  : "text-[#5C5750] hover:text-[#141413]"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      ) : null}

      <div className={`grid gap-4 ${compact ? "grid-cols-1 sm:grid-cols-2" : "grid-cols-1 md:grid-cols-2"}`}>
        <div>
          <label htmlFor="qf-name" className="mb-1 block text-xs font-semibold text-[#141413]">
            성함 <span className="text-[#C23B4E]">*</span>
          </label>
          <input
            id="qf-name"
            type="text"
            required
            minLength={2}
            value={customerName}
            onChange={(e) => setCustomerName(e.target.value)}
            placeholder="예: 홍길동"
            data-error="qf-name-err"
            className="field-control"
          />
          <p id="qf-name-err" className="field-error">
            성함을 2자 이상 입력해 주세요.
          </p>
        </div>

        <div>
          <label htmlFor="qf-phone" className="mb-1 block text-xs font-semibold text-[#141413]">
            연락처 (휴대폰) <span className="text-[#C23B4E]">*</span>
          </label>
          <input
            id="qf-phone"
            type="tel"
            required
            pattern="[0-9\-\s]{9,15}"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="예: 010-1234-5678"
            data-error="qf-phone-err"
            className="field-control"
          />
          <p id="qf-phone-err" className="field-error">
            올바른 전화번호(숫자·하이픈 9~15자리)를 입력해 주세요.
          </p>
        </div>
      </div>

      {inquiryType !== "cancel_change" ? (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor="qf-region" className="mb-1 block text-xs font-semibold text-[#141413]">
              희망 일본 권역
            </label>
            <select
              id="qf-region"
              value={region}
              onChange={(e) => setRegion(e.target.value)}
              className="field-control"
            >
              <option value="">권역 선택 (미정/추천 희망)</option>
              {PACKAGE_REGIONS.map((r) => (
                <option key={r.code} value={r.name}>
                  {r.name}
                </option>
              ))}
              <option value="스기노이 호텔">스기노이 호텔 단독 숙박</option>
              <option value="일본 골프여행">일본 골프여행</option>
              <option value="전세차량·일일투어">전세차량 · 일일투어</option>
            </select>
          </div>

          <div>
            <label htmlFor="qf-date" className="mb-1 block text-xs font-semibold text-[#141413]">
              희망 출발일 / 시기
            </label>
            <input
              id="qf-date"
              type="text"
              value={preferredDate}
              onChange={(e) => setPreferredDate(e.target.value)}
              placeholder="예: 2027년 2월 중순 또는 미정"
              className="field-control"
            />
          </div>

          <div>
            <label htmlFor="qf-travelers" className="mb-1 block text-xs font-semibold text-[#141413]">
              예상 인원 및 구성
            </label>
            <input
              id="qf-travelers"
              type="text"
              value={travelersCount}
              onChange={(e) => setTravelersCount(e.target.value)}
              placeholder="예: 성인 4, 부모님 2, 아동 1"
              className="field-control"
            />
          </div>

          <div>
            <label htmlFor="qf-duration" className="mb-1 block text-xs font-semibold text-[#141413]">
              희망 일정 / 기간
            </label>
            <select
              id="qf-duration"
              value={duration}
              onChange={(e) => setDuration(e.target.value)}
              className="field-control"
            >
              <option value="당일 일일투어">당일 일일투어</option>
              <option value="2박 3일">2박 3일</option>
              <option value="3박 4일">3박 4일</option>
              <option value="4박 5일 이상">4박 5일 이상</option>
              <option value="기타 / 조율 필요">기타 / 조율 필요</option>
            </select>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor="qf-email-c" className="mb-1 block text-xs font-semibold text-[#141413]">
              이메일
            </label>
            <input
              id="qf-email-c"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="회신받으실 이메일"
              data-error="qf-email-err"
              className="field-control"
            />
            <p id="qf-email-err" className="field-error">
              이메일 형식을 확인해 주세요.
            </p>
          </div>
          <div>
            <label htmlFor="qf-date-c" className="mb-1 block text-xs font-semibold text-[#141413]">
              예약 출발일
            </label>
            <input
              id="qf-date-c"
              type="text"
              value={preferredDate}
              onChange={(e) => setPreferredDate(e.target.value)}
              placeholder="예: 2027-01-15"
              className="field-control"
            />
          </div>
        </div>
      )}

      {!compact && inquiryType === "custom_quote" ? (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor="qf-budget" className="mb-1 block text-xs font-semibold text-[#141413]">
              1인 예상 예산
            </label>
            <select
              id="qf-budget"
              value={budgetRange}
              onChange={(e) => setBudgetRange(e.target.value)}
              className="field-control"
            >
              <option value="100만원 이하 / 1인">100만원 이하 / 1인</option>
              <option value="100만원 ~ 150만원 / 1인">100만원 ~ 150만원 / 1인</option>
              <option value="150만원 ~ 250만원 / 1인">150만원 ~ 250만원 / 1인</option>
              <option value="250만원 이상 프리미엄">250만원 이상 (프리미엄 료칸)</option>
              <option value="상담 후 결정">상담 후 결정</option>
            </select>
          </div>
          <div>
            <label htmlFor="qf-email" className="mb-1 block text-xs font-semibold text-[#141413]">
              이메일 (견적서 수령용)
            </label>
            <input
              id="qf-email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="example@email.com"
              data-error="qf-email2-err"
              className="field-control"
            />
            <p id="qf-email2-err" className="field-error">
              이메일 형식을 확인해 주세요.
            </p>
          </div>
        </div>
      ) : null}

      <div>
        <label htmlFor="qf-message" className="mb-1 block text-xs font-semibold text-[#141413]">
          {inquiryType === "cancel_change" ? "취소/변경 요청 상세 내용" : "희망 일정 및 맞춤 요청사항"}{" "}
          <span className="text-[#C23B4E]">*</span>
        </label>
        <textarea
          id="qf-message"
          rows={compact ? 3 : 4}
          required
          minLength={5}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder={
            inquiryType === "cancel_change"
              ? "예약자명, 상품명, 변경 또는 취소 사유를 입력해 주세요."
              : "어르신 동반 여부, 선호 숙소(스기노이 등), 꼭 가고 싶은 장소를 자유롭게 적어주세요."
          }
          data-error="qf-msg-err"
          className="field-control"
        />
        <p id="qf-msg-err" className="field-error">
          요청사항을 5자 이상 입력해 주세요.
        </p>
      </div>

      {submitError ? <p className="text-xs font-medium text-[#C23B4E]">{submitError}</p> : null}

      <button
        type="submit"
        disabled={submitting}
        className="flex w-full items-center justify-center gap-2 rounded-xs bg-[#C23B4E] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#A32E3F] disabled:opacity-60"
      >
        <Send className="h-4 w-4" />
        {submitting ? "접수 중..." : "로그인 없이 무료 견적 의뢰하기"}
      </button>
    </form>
  );
}
