import { Link, useParams } from "react-router-dom";
import { LEGAL_DOCUMENTS } from "../data/company";

export function LegalPage() {
  const { type } = useParams<{ type: string }>();
  const docKey =
    type === "privacy" || type === "service-terms" || type === "standard-terms" ? type : "standard-terms";
  const doc = LEGAL_DOCUMENTS[docKey];

  return (
    <div className="mx-auto max-w-[920px] px-4 py-12 sm:px-6">
      <div className="flex flex-wrap gap-2 border-b border-[#E7E2DA] pb-6">
        {[
          { k: "standard-terms", label: "국외여행 표준약관" },
          { k: "privacy", label: "개인정보처리방침" },
          { k: "service-terms", label: "서비스 이용약관" },
        ].map((tab) => (
          <Link
            key={tab.k}
            to={`/legal/${tab.k}`}
            className={`rounded-full px-4 py-2 text-xs font-semibold transition ${
              docKey === tab.k
                ? "bg-[#1C1917] text-white"
                : "border border-[#E7E2DA] bg-white text-[#57534E] hover:border-[#C84B61]"
            }`}
          >
            {tab.label}
          </Link>
        ))}
      </div>

      <article className="mt-8 rounded-xl border border-[#E7E2DA] bg-white p-6 sm:p-10">
        <span className="text-xs font-semibold text-[#C84B61]">{doc.updatedAt}</span>
        <h1 className="mt-1 font-serif-kr text-2xl font-semibold text-[#1C1917] sm:text-3xl">{doc.title}</h1>
        <p className="mt-2 text-sm text-[#57534E]">{doc.subtitle}</p>

        <div className="mt-8 space-y-6 border-t border-[#E7E2DA] pt-6">
          {doc.sections.map((sec) => (
            <section key={sec.heading}>
              <h2 className="text-base font-bold text-[#1C1917]">{sec.heading}</h2>
              <p className="mt-1.5 text-sm leading-relaxed text-[#57534E]">{sec.body}</p>
            </section>
          ))}
        </div>
      </article>
    </div>
  );
}
