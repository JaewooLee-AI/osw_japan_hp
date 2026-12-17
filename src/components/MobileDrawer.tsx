import { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { ChevronRight, MessageCircle, Phone, X } from "lucide-react";
import { COMPANY_INFO } from "../data/company";
import { BrandMark } from "./Layout";

interface MobileDrawerProps {
  open: boolean;
  onClose: () => void;
  onOpenQuote: () => void;
}

const NAV_GROUPS = [
  {
    title: "일본 단독 패키지",
    to: "/packages",
    children: [
      { label: "큐슈 (벳푸·유후인)", to: "/packages/kyushu" },
      { label: "홋카이도 (삿포로·비에이)", to: "/packages/hokkaido" },
      { label: "오키나와", to: "/packages/okinawa" },
      { label: "도쿄 / 시즈오카(후지산)", to: "/packages/tokyo" },
      { label: "오사카 · 교토", to: "/packages/osaka" },
      { label: "후쿠오카 / 나고야 / 시코쿠", to: "/packages/fukuoka" },
      { label: "미야코지마 / 가치여행(무장애)", to: "/packages/value" },
    ],
  },
  {
    title: "테마 · 골프 · 일일투어",
    to: "/day-tours",
    children: [
      { label: "테마여행 (사케·다도·액티비티)", to: "/theme" },
      { label: "일본 골프여행 (4개 권역)", to: "/golf" },
      { label: "프라이빗 & 소그룹 일일투어", to: "/day-tours" },
      { label: "스기노이 호텔 전용관", to: "/suginoi" },
    ],
  },
  {
    title: "고객지원 · 브랜드",
    to: "/reviews",
    children: [
      { label: "실제 고객 여행후기", to: "/reviews" },
      { label: "공지사항 / 할인쿠폰", to: "/community/notices" },
      { label: "자주묻는질문 (FAQ)", to: "/community/faq" },
      { label: "일본 날씨 · 옷차림 안내", to: "/weather" },
      { label: "일본스토리 소개 · 오시는 길", to: "/about" },
    ],
  },
];

export function MobileDrawer({ open, onClose, onOpenQuote }: MobileDrawerProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (open && !dialog.open) dialog.showModal();
    else if (!open && dialog.open) dialog.close();
  }, [open]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    const handleClose = () => onClose();
    dialog.addEventListener("close", handleClose);
    return () => dialog.removeEventListener("close", handleClose);
  }, [onClose]);

  return (
    <dialog
      ref={dialogRef}
      aria-label="전체 메뉴"
      className="js-drawer"
      {...({ closedby: "any" } as Record<string, string>)}
    >
      <div className="flex h-[100svh] w-[min(86vw,340px)] flex-col bg-[#FAF8F5] shadow-2xl">
        <div className="flex items-center justify-between border-b border-[#E4DFD6] bg-white px-5 py-4">
          <BrandMark />
          <button
            type="button"
            onClick={() => dialogRef.current?.close()}
            aria-label="메뉴 닫기"
            autoFocus
            className="rounded-md p-1.5 text-[#57534E] hover:bg-[#F3EFEA]"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <nav className="flex-1 space-y-6 overflow-y-auto px-5 py-6">
          {NAV_GROUPS.map((group) => (
            <div key={group.title}>
              <Link
                to={group.to}
                onClick={() => dialogRef.current?.close()}
                className="flex items-center justify-between text-sm font-bold text-[#1C1917]"
              >
                <span>{group.title}</span>
                <ChevronRight className="h-4 w-4 text-[#C84B61]" />
              </Link>
              <ul className="mt-2.5 space-y-1 border-l border-[#E7E2DA] pl-3">
                {group.children.map((item) => (
                  <li key={item.to}>
                    <Link
                      to={item.to}
                      onClick={() => dialogRef.current?.close()}
                      className="block py-1.5 text-sm text-[#57534E] hover:text-[#C84B61]"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </nav>

        <div className="space-y-2.5 border-t border-[#E7E2DA] bg-white p-5">
          <button
            type="button"
            onClick={() => {
              dialogRef.current?.close();
              onOpenQuote();
            }}
            className="w-full rounded bg-[#C84B61] py-2.5 text-sm font-semibold text-white transition hover:bg-[#A8374C]"
          >
            비회원 1:1 맞춤견적 신청
          </button>
          <div className="grid grid-cols-2 gap-2">
            <a
              href={COMPANY_INFO.kakaoUrl}
              target="_blank"
              rel="noreferrer"
              className="flex items-center justify-center gap-1.5 rounded border border-[#E7E2DA] bg-[#FEE500]/25 py-2 text-xs font-semibold text-[#1C1917]"
            >
              <MessageCircle className="h-3.5 w-3.5" />
              카카오톡 상담
            </a>
            <a
              href={`tel:${COMPANY_INFO.phone}`}
              className="flex items-center justify-center gap-1.5 rounded border border-[#E7E2DA] py-2 text-xs font-semibold text-[#1C1917]"
            >
              <Phone className="h-3.5 w-3.5" />
              {COMPANY_INFO.phone}
            </a>
          </div>
        </div>
      </div>
    </dialog>
  );
}
