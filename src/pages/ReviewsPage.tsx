import { useEffect, useState, type FormEvent } from "react";
import { PenLine, Star } from "lucide-react";
import { REVIEWS, type ReviewItem } from "../data/community";
import { createReview, getReviews } from "../services/dataService";
import { ModalDialog } from "../components/ModalDialog";

const REVIEW_REGIONS = ["전체", "큐슈", "오키나와", "오사카·교토", "홋카이도(삿포로)", "후쿠오카·벳푸", "도쿄/시즈오카"];

export function ReviewsPage() {
  const [reviews, setReviews] = useState<ReviewItem[]>(REVIEWS);
  const [region, setRegion] = useState("전체");
  const [selected, setSelected] = useState<ReviewItem | null>(null);
  const [writeOpen, setWriteOpen] = useState(false);

  const [authorName, setAuthorName] = useState("");
  const [reviewRegion, setReviewRegion] = useState("큐슈");
  const [companions, setCompanions] = useState("가족여행");
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [rating, setRating] = useState(5);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    getReviews(region).then(setReviews).catch(() => {});
  }, [region]);

  const handleWriteSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!authorName.trim() || !title.trim() || !content.trim()) return;
    setSaving(true);
    try {
      const { item } = await createReview({
        author_name: authorName.trim(),
        region_name: reviewRegion,
        title: title.trim(),
        content: content.trim(),
        rating,
        companions: companions.trim(),
      });
      setReviews((prev) => [item, ...prev]);
      setWriteOpen(false);
      setAuthorName("");
      setTitle("");
      setContent("");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="mx-auto max-w-[1320px] px-4 py-12 sm:px-6">
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[#E7E2DA] pb-8">
        <div>
          <span className="text-xs font-bold tracking-widest text-[#C84B61] uppercase">TRAVELER REVIEWS</span>
          <h1 className="mt-2 font-serif-kr text-3xl font-semibold text-[#1C1917] sm:text-4xl">
            여행은 끝나도, 이야기는 남으니까
          </h1>
          <p className="mt-2 text-sm text-[#57534E]">
            로그인 없이도 실제 여행 후기를 열람하고 소중한 여행 기록을 남기실 수 있습니다.
          </p>
        </div>
        <button
          type="button"
          onClick={() => setWriteOpen(true)}
          className="inline-flex items-center gap-2 rounded bg-[#C84B61] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#A8374C]"
        >
          <PenLine className="h-4 w-4" />
          후기 남기기
        </button>
      </div>

      {/* Region Filters */}
      <div className="mt-6 flex flex-wrap gap-2">
        {REVIEW_REGIONS.map((r) => (
          <button
            key={r}
            type="button"
            onClick={() => setRegion(r)}
            className={`rounded-full px-4 py-2 text-xs font-semibold transition ${
              region === r
                ? "bg-[#1E4D4F] text-white"
                : "border border-[#E7E2DA] bg-white text-[#57534E] hover:border-[#C84B61]"
            }`}
          >
            {r}
          </button>
        ))}
      </div>

      {/* Review Grid */}
      <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {reviews.map((rev) => (
          <button
            key={rev.id}
            type="button"
            onClick={() => setSelected(rev)}
            className="flex flex-col overflow-hidden rounded-lg border border-[#E7E2DA] bg-white text-left shadow-sm transition hover:border-[#C84B61]/50 hover:shadow-md"
          >
            {rev.image_url ? (
              <img src={rev.image_url} alt={rev.title} className="h-44 w-full object-cover" loading="lazy" />
            ) : null}
            <div className="flex flex-1 flex-col justify-between p-5">
              <div>
                <div className="flex items-center justify-between text-xs">
                  <span className="rounded bg-[#E6F0F0] px-2.5 py-0.5 font-semibold text-[#1E4D4F]">
                    {rev.region_name} · {rev.companions}
                  </span>
                  <span className="inline-flex items-center gap-0.5 text-[#C84B61]">
                    {Array.from({ length: rev.rating }).map((_, idx) => (
                      <Star key={idx} className="h-3.5 w-3.5 fill-current" />
                    ))}
                  </span>
                </div>
                <h2 className="mt-3 line-clamp-2 text-base font-bold text-[#1C1917]">{rev.title}</h2>
                <p className="mt-2 line-clamp-3 text-xs leading-relaxed text-[#57534E]">{rev.content}</p>
              </div>
              <div className="mt-4 flex items-center justify-between border-t border-[#E7E2DA] pt-3 text-xs text-[#57534E]">
                <span>{rev.author_name} 님</span>
                <span>{rev.travel_date}</span>
              </div>
            </div>
          </button>
        ))}
      </div>

      {/* Review Detail Modal */}
      <ModalDialog
        open={Boolean(selected)}
        onClose={() => setSelected(null)}
        title={selected?.title || ""}
        subtitle={selected ? `${selected.author_name} 님 · ${selected.region_name} · ${selected.travel_date}` : ""}
      >
        {selected ? (
          <div className="space-y-4">
            {selected.image_url ? (
              <img src={selected.image_url} alt={selected.title} className="max-h-72 w-full rounded-lg object-cover" />
            ) : null}
            <div className="flex items-center gap-3 text-xs">
              <span className="rounded bg-[#F3EFEA] px-2.5 py-1 font-semibold text-[#1E4D4F]">{selected.companions}</span>
              <span className="inline-flex items-center gap-0.5 text-[#C84B61]">
                {Array.from({ length: selected.rating }).map((_, i) => (
                  <Star key={i} className="h-3.5 w-3.5 fill-current" />
                ))}
              </span>
            </div>
            <p className="whitespace-pre-line text-sm leading-relaxed text-[#1C1917]">{selected.content}</p>
          </div>
        ) : null}
      </ModalDialog>

      {/* Write Review Modal */}
      <ModalDialog
        open={writeOpen}
        onClose={() => setWriteOpen(false)}
        title="여행 후기 작성 (비회원)"
        subtitle="일본스토리와 함께하신 소중한 여행 이야기를 들려주세요."
      >
        <form onSubmit={handleWriteSubmit} className="space-y-4">
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="rv-author" className="mb-1 block text-xs font-semibold">
                작성자명 *
              </label>
              <input
                id="rv-author"
                required
                value={authorName}
                onChange={(e) => setAuthorName(e.target.value)}
                placeholder="예: 김민지"
                className="field-control"
              />
            </div>
            <div>
              <label htmlFor="rv-region" className="mb-1 block text-xs font-semibold">
                다녀오신 권역
              </label>
              <select
                id="rv-region"
                value={reviewRegion}
                onChange={(e) => setReviewRegion(e.target.value)}
                className="field-control"
              >
                {REVIEW_REGIONS.filter((r) => r !== "전체").map((r) => (
                  <option key={r} value={r}>
                    {r}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label htmlFor="rv-comp" className="mb-1 block text-xs font-semibold">
                여행 동반 구성
              </label>
              <input
                id="rv-comp"
                value={companions}
                onChange={(e) => setCompanions(e.target.value)}
                placeholder="예: 3대 가족 6인"
                className="field-control"
              />
            </div>
            <div>
              <label htmlFor="rv-rate" className="mb-1 block text-xs font-semibold">
                만족도
              </label>
              <select
                id="rv-rate"
                value={rating}
                onChange={(e) => setRating(Number(e.target.value))}
                className="field-control"
              >
                <option value={5}>★★★★★ (5점 - 매우 만족)</option>
                <option value={4}>★★★★☆ (4점 - 만족)</option>
                <option value={3}>★★★☆☆ (3점 - 보통)</option>
              </select>
            </div>
          </div>

          <div>
            <label htmlFor="rv-title" className="mb-1 block text-xs font-semibold">
              제목 *
            </label>
            <input
              id="rv-title"
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="후기 제목을 입력해 주세요"
              className="field-control"
            />
          </div>

          <div>
            <label htmlFor="rv-content" className="mb-1 block text-xs font-semibold">
              후기 내용 *
            </label>
            <textarea
              id="rv-content"
              required
              rows={4}
              value={content}
              onChange={(e) => setContent(e.target.value)}
              placeholder="일정, 전용차량, 가이드, 숙소 등 좋았던 점을 자유롭게 적어주세요."
              className="field-control"
            />
          </div>

          <button
            type="submit"
            disabled={saving}
            className="w-full rounded bg-[#C84B61] py-2.5 text-sm font-semibold text-white hover:bg-[#A8374C] disabled:opacity-60"
          >
            {saving ? "등록 중..." : "후기 등록하기"}
          </button>
        </form>
      </ModalDialog>
    </div>
  );
}
