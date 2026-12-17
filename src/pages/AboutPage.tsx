import { Award, Building2, HeartHandshake, MapPin, Phone, ShieldCheck } from "lucide-react";
import { Link } from "react-router-dom";
import { COMPANY_INFO } from "../data/company";

export function AboutPage() {
  return (
    <div>
      {/* Full-bleed Hero under transparent header */}
      <section className="relative flex min-h-[440px] flex-col justify-end overflow-hidden bg-[#0F1114] pt-24 text-white">
        <img
          src="/images/editorial/shizuoka-tea.jpg"
          alt="시즈오카 녹차밭과 후지산"
          className="animate-kenburns absolute inset-0 h-full w-full object-cover opacity-65"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0F1114] via-[#0F1114]/55 to-[#0F1114]/35" />
        <div className="relative z-10 mx-auto w-full max-w-[1200px] px-5 pb-14 sm:px-8">
          <span className="text-[11px] font-semibold tracking-[0.24em] text-[#B89B6A] uppercase">
            BRAND PHILOSOPHY
          </span>
          <h1 className="mt-3 font-serif-kr text-3xl font-light sm:text-5xl">
            여행을 대하는 우리의 방식, 일본스토리
          </h1>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-white/85 sm:text-base">
            {COMPANY_INFO.legalName}은 여행하는 사람과 여행지 지역사회가 함께 성장하고 행복한 공정여행·단독 프라이빗 여행을 만듭니다.
          </p>
        </div>
      </section>

      <div className="mx-auto max-w-[1200px] space-y-16 px-5 py-16 sm:px-8">
        {/* Philosophy */}
        <section className="grid gap-8 md:grid-cols-2">
          <div className="rounded-sm border border-[#E4DFD6] bg-white p-8">
            <HeartHandshake className="h-7 w-7 text-[#B53D52]" />
            <h2 className="mt-4 font-serif-kr text-xl font-medium text-[#171513]">
              1. 여행의 발견, 가치 있는 단독여행
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#645E57]">
              의무적 쇼핑과 옵션투어에 시달리거나, 대형 단체버스를 타고 초스피드로 사진만 찍고 이동하는 여행 대신
              우리 가족·일행만의 속도로 현지인의 삶과 문화를 깊이 경험할 수 있는 100% 프라이빗 일정을 설계합니다.
            </p>
          </div>
          <div className="rounded-sm border border-[#E4DFD6] bg-white p-8">
            <Award className="h-7 w-7 text-[#1B4345]" />
            <h2 className="mt-4 font-serif-kr text-xl font-medium text-[#171513]">
              2. 여행의 도전, {COMPANY_INFO.legalName}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#645E57]">
              2015년 베트남스토리를 시작으로 일본스토리, 더크루즈, 골프닷컴, 세상에없는여행 브랜드를 운영하며
              사회적기업 장관상 수상 및 서울시 우수기업 선정 등 지속가능한 여행 문화를 선도하고 있습니다.
            </p>
          </div>
        </section>

        {/* Certifications */}
        <section className="rounded-sm border border-[#E4DFD6] bg-[#EFECE6]/70 p-8">
          <div className="flex flex-wrap items-center justify-between gap-6">
            <div>
              <h2 className="font-serif-kr text-lg font-medium text-[#171513]">인증 및 보증 현황</h2>
              <p className="mt-1 text-xs text-[#645E57]">
                사회적기업 장관상 수상 · 서울시 우수기업 · SGI서울보증 기획여행 보증 가입
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-4">
              <img
                src="/images/01_html_img/006_top_icon0.png"
                alt="사회적기업 장관상수상 서울시 우수기업"
                className="h-12 w-auto rounded-sm bg-white p-1.5"
              />
              <div className="flex items-center gap-2 rounded-sm bg-[#171513] px-3 py-2">
                <ShieldCheck className="h-4 w-4 text-[#F9ECEF]" />
                <img src="/images/01_html_img/040_sgi_ci.png" alt="SGI서울보증" className="h-6 w-auto" />
              </div>
            </div>
          </div>
        </section>

        {/* Locations */}
        <section id="locations" className="space-y-6">
          <h2 className="font-serif-kr text-2xl font-medium text-[#171513]">한국 본사 및 일본 직영 지사 안내</h2>
          <div className="grid gap-6 md:grid-cols-2">
            <div className="rounded-sm border border-[#E4DFD6] bg-white p-7">
              <div className="flex items-center gap-2 text-sm font-bold text-[#1B4345]">
                <Building2 className="h-4 w-4" />
                한국 본사 (서울)
              </div>
              <p className="mt-3 flex items-start gap-2 text-sm text-[#171513]">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#B53D52]" />
                {COMPANY_INFO.koreaAddress}
              </p>
              <p className="mt-2 flex items-center gap-2 text-sm text-[#645E57]">
                <Phone className="h-4 w-4 shrink-0" />
                {COMPANY_INFO.phone} · {COMPANY_INFO.email}
              </p>
            </div>

            <div className="rounded-sm border border-[#E4DFD6] bg-white p-7">
              <div className="flex items-center gap-2 text-sm font-bold text-[#B53D52]">
                <Building2 className="h-4 w-4" />
                일본 직영 지사 (벳푸)
              </div>
              <p className="mt-3 flex items-start gap-2 text-sm text-[#171513]">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#1B4345]" />
                {COMPANY_INFO.japanBranchAddress}
              </p>
              <p className="mt-2 flex items-center gap-2 text-sm text-[#645E57]">
                <Phone className="h-4 w-4 shrink-0" />
                {COMPANY_INFO.japanBranchPhone} · {COMPANY_INFO.deliveryNo}
              </p>
            </div>
          </div>

          <div className="pt-2">
            <Link
              to="/inquiry"
              className="inline-block rounded-sm bg-[#B53D52] px-6 py-3 text-sm font-semibold text-white hover:bg-[#962F41]"
            >
              일본 전담팀에게 1:1 맞춤여행 문의하기
            </Link>
          </div>
        </section>
      </div>
    </div>
  );
}
