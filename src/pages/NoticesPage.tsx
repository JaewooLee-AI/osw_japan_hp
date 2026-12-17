import { useEffect, useState } from "react";
import { ExternalLink, Pin } from "lucide-react";
import { NOTICES, type NoticeItem } from "../data/community";
import { getNotices } from "../services/dataService";
import { ModalDialog } from "../components/ModalDialog";

export function NoticesPage() {
  const [notices, setNotices] = useState<NoticeItem[]>(NOTICES);
  const [selected, setSelected] = useState<NoticeItem | null>(null);

  useEffect(() => {
    getNotices().then(setNotices).catch(() => {});
  }, []);

  return (
    <div className="mx-auto max-w-[1040px] px-4 py-12 sm:px-6">
      <div className="border-b border-[#E7E2DA] pb-8">
        <span className="text-xs font-bold tracking-widest text-[#C84B61] uppercase">NOTICES & EVENTS</span>
        <h1 className="mt-2 font-serif-kr text-3xl font-semibold text-[#1C1917]">공지사항 · 고객 혜택</h1>
        <p className="mt-2 text-sm text-[#57534E]">
          일본스토리의 최신 프로모션, 무이자 할부, 돈키호테 제휴 할인쿠폰 및 이용 안내를 확인하세요.
        </p>
      </div>

      <div className="mt-8 divide-y divide-[#E7E2DA] rounded-xl border border-[#E7E2DA] bg-white">
        {notices.map((n) => (
          <button
            key={n.id}
            type="button"
            onClick={() => setSelected(n)}
            className="flex w-full flex-col gap-2 px-6 py-5 text-left transition hover:bg-[#FAF8F5] sm:flex-row sm:items-center sm:justify-between"
          >
            <div className="min-w-0 space-y-1">
              <div className="flex flex-wrap items-center gap-2">
                {n.is_pinned ? (
                  <span className="inline-flex items-center gap-1 rounded bg-[#C84B61] px-2 py-0.5 text-[10px] font-bold text-white">
                    <Pin className="h-3 w-3" />
                    중요
                  </span>
                ) : null}
                <span className="rounded bg-[#F3EFEA] px-2 py-0.5 text-[11px] font-semibold text-[#1E4D4F]">
                  {n.badge || n.category}
                </span>
                <span className="text-xs text-[#57534E]">{n.published_at}</span>
              </div>
              <h2 className="text-base font-semibold text-[#1C1917]">{n.title}</h2>
              <p className="line-clamp-1 text-xs text-[#57534E]">{n.summary}</p>
            </div>
            <span className="shrink-0 text-xs font-semibold text-[#C84B61]">자세히 보기 →</span>
          </button>
        ))}
      </div>

      <ModalDialog
        open={Boolean(selected)}
        onClose={() => setSelected(null)}
        title={selected?.title || ""}
        subtitle={selected ? `${selected.category} · ${selected.published_at}` : ""}
      >
        {selected ? (
          <div className="space-y-4">
            {selected.image_url ? (
              <img src={selected.image_url} alt={selected.title} className="mx-auto max-h-80 rounded-lg object-contain" />
            ) : null}
            <p className="whitespace-pre-line text-sm leading-relaxed text-[#1C1917]">{selected.content}</p>
            {selected.external_link ? (
              <a
                href={selected.external_link}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 rounded bg-[#C84B61] px-4 py-2 text-xs font-semibold text-white"
              >
                혜택 페이지 바로가기
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            ) : null}
          </div>
        ) : null}
      </ModalDialog>
    </div>
  );
}
