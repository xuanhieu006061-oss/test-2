import React from 'react';
import { ArrowDown, Eye } from 'lucide-react';

interface HeroPosterProps {
  onOpenPosterModal: () => void;
  onExploreTiers: () => void;
}

const LanternSvg: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg
    viewBox="0 0 100 220"
    className={className}
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
  >
    {/* Hanging cord */}
    <line x1="50" y1="0" x2="50" y2="50" stroke="#A61C17" strokeWidth="2.5" />
    {/* Top cap */}
    <rect x="37" y="48" width="26" height="7" rx="2" fill="#D98A2B" stroke="#9C1A15" strokeWidth="1.2" />
    {/* Lantern body */}
    <ellipse cx="50" cy="86" rx="33" ry="34" fill="url(#lanternGrad)" stroke="#9C1A15" strokeWidth="1.5" />
    {/* Golden ribs */}
    <ellipse cx="50" cy="86" rx="22" ry="34" stroke="#F4B956" strokeWidth="1.2" strokeOpacity="0.8" />
    <ellipse cx="50" cy="86" rx="10" ry="34" stroke="#F4B956" strokeWidth="1.2" strokeOpacity="0.8" />
    <line x1="50" y1="52" x2="50" y2="120" stroke="#F4B956" strokeWidth="1.2" strokeOpacity="0.8" />
    {/* Inner glow */}
    <ellipse cx="50" cy="86" rx="14" ry="20" fill="#FDE68A" fillOpacity="0.18" />
    {/* Bottom cap */}
    <rect x="37" y="117" width="26" height="7" rx="2" fill="#D98A2B" stroke="#9C1A15" strokeWidth="1.2" />
    {/* Decorative knot */}
    <line x1="50" y1="124" x2="50" y2="137" stroke="#A61C17" strokeWidth="2" />
    <path
      d="M50 137 L58 145 L50 153 L42 145 Z M42 145 C36 145 36 151 42 151 M58 145 C64 145 64 151 58 151 M50 153 L50 163"
      stroke="#B91C1C"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    {/* Tassel */}
    <rect x="45" y="162" width="10" height="5" rx="1.5" fill="#D98A2B" />
    <path
      d="M46 167 L44 205 M48 167 L47 208 M50 167 L50 210 M52 167 L53 208 M54 167 L56 205"
      stroke="#B91C1C"
      strokeWidth="1.5"
      strokeLinecap="round"
    />
    <defs>
      <radialGradient id="lanternGrad" cx="45%" cy="38%" r="60%">
        <stop offset="0%" stopColor="#EF4444" />
        <stop offset="65%" stopColor="#B91C1C" />
        <stop offset="100%" stopColor="#7F1D1D" />
      </radialGradient>
    </defs>
  </svg>
);

export const HeroPoster: React.FC<HeroPosterProps> = ({
  onOpenPosterModal,
  onExploreTiers,
}) => {
  return (
    <section
      id="top"
      className="relative overflow-hidden border-b border-[#DFC9A1] bg-tet-lattice"
    >
      {/* Decorative double hairline inner frame like the poster */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-3 sm:inset-5 border border-[#E2CFA8]/80"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-4 sm:inset-6 border border-dashed border-[#DFC698]/60"
      />

      {/* Top Left Golden Clouds */}
      <svg
        aria-hidden="true"
        viewBox="0 0 420 260"
        className="pointer-events-none absolute -top-4 -left-8 w-52 sm:w-80 lg:w-96 opacity-95"
        fill="none"
      >
        <path
          d="M0 0 H390 C360 52 310 68 258 46 C230 98 158 108 118 76 C94 128 38 148 0 132 Z"
          fill="#F5D791"
          fillOpacity="0.65"
        />
        <path
          d="M-10 -5 H190 C175 45 145 72 105 68 C95 110 56 134 18 128 C18 164 -2 192 -10 198 Z"
          fill="url(#leftCloudGrad)"
        />
        <path
          d="M15 35 C45 30 68 48 62 72 C92 66 116 84 108 108 C134 108 154 88 182 95"
          stroke="#FDE68A"
          strokeWidth="2"
          strokeLinecap="round"
          strokeOpacity="0.85"
        />
        <defs>
          <linearGradient id="leftCloudGrad" x1="0" y1="0" x2="180" y2="180" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#F59E0B" />
            <stop offset="55%" stopColor="#EA580C" />
            <stop offset="100%" stopColor="#FBBF24" />
          </linearGradient>
        </defs>
      </svg>

      {/* Top Right Golden Clouds & Line Art */}
      <svg
        aria-hidden="true"
        viewBox="0 0 420 260"
        className="pointer-events-none absolute -top-4 -right-8 w-52 sm:w-80 lg:w-96 opacity-95"
        fill="none"
      >
        <path
          d="M420 0 H30 C60 52 110 68 162 46 C190 98 262 108 302 76 C326 128 382 148 420 132 Z"
          fill="#F5D791"
          fillOpacity="0.65"
        />
        <path
          d="M430 -5 H225 C242 46 276 78 320 72 C330 116 372 140 430 134 Z"
          fill="url(#rightCloudGrad)"
        />
        <path
          d="M395 45 C365 38 345 55 352 75 C325 70 302 88 312 108 C286 112 268 95 245 102"
          stroke="#FFFBEB"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeOpacity="0.85"
        />
        <defs>
          <linearGradient id="rightCloudGrad" x1="420" y1="0" x2="230" y2="140" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#F59E0B" />
            <stop offset="60%" stopColor="#FBBF24" />
            <stop offset="100%" stopColor="#EA580C" />
          </linearGradient>
        </defs>
      </svg>

      {/* Right Side Blooming Peach Blossom Branch (Hoa Đào) */}
      <svg
        aria-hidden="true"
        viewBox="0 0 260 360"
        className="pointer-events-none absolute top-28 -right-6 hidden md:block w-48 lg:w-64 opacity-95"
        fill="none"
      >
        {/* Main dark twigs */}
        <path
          d="M260 40 C215 80 185 125 145 160 M195 105 C165 95 135 80 112 62 M175 132 C145 148 110 155 78 148 M218 175 C175 198 135 225 102 258 M245 210 C215 242 195 282 182 325"
          stroke="#4A2518"
          strokeWidth="4.5"
          strokeLinecap="round"
        />
        <path
          d="M145 160 C115 178 90 198 70 218"
          stroke="#5C3020"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
        {/* Peach blossoms */}
        {[
          { cx: 145, cy: 112, s: 1.05 },
          { cx: 195, cy: 145, s: 1.2 },
          { cx: 105, cy: 148, s: 0.95 },
          { cx: 162, cy: 205, s: 1.1 },
          { cx: 222, cy: 225, s: 1.15 },
          { cx: 115, cy: 245, s: 0.9 },
          { cx: 215, cy: 78, s: 0.95 },
        ].map((f, i) => (
          <g key={i} transform={`translate(${f.cx}, ${f.cy}) scale(${f.s})`}>
            {[0, 72, 144, 216, 288].map((deg) => (
              <ellipse
                key={deg}
                cx="0"
                cy="-10"
                rx="6.5"
                ry="10"
                transform={`rotate(${deg})`}
                fill="#E11D48"
                fillOpacity="0.88"
                stroke="#FB7185"
                strokeWidth="0.6"
              />
            ))}
            <circle cx="0" cy="0" r="4" fill="#FDE047" />
            <circle cx="-2" cy="-2" r="1" fill="#9F1239" />
            <circle cx="2" cy="-1.5" r="1" fill="#9F1239" />
            <circle cx="0" cy="2" r="1" fill="#9F1239" />
          </g>
        ))}
        {/* Buds */}
        <circle cx="110" cy="60" r="4.5" fill="#F43F5E" />
        <circle cx="76" cy="147" r="4" fill="#F43F5E" />
        <circle cx="72" cy="216" r="4.5" fill="#F43F5E" />
      </svg>

      {/* Hanging Lanterns Left & Right */}
      <div className="pointer-events-none absolute top-0 left-4 sm:left-12 lg:left-24 z-10 w-16 sm:w-22 lg:w-24 animate-lantern-left">
        <LanternSvg className="w-full h-auto drop-shadow-md" />
      </div>
      <div className="pointer-events-none absolute top-6 right-4 sm:right-12 lg:right-24 z-10 w-16 sm:w-22 lg:w-24 animate-lantern-right">
        <LanternSvg className="w-full h-auto drop-shadow-md" />
      </div>

      {/* Floating Drifting Peach Petals */}
      <svg
        aria-hidden="true"
        viewBox="0 0 1200 500"
        className="pointer-events-none absolute inset-0 h-full w-full opacity-85"
        fill="none"
      >
        <path
          d="M280 120 C288 112 298 118 294 128 C286 130 278 126 280 120 Z"
          fill="#F43F5E"
          fillOpacity="0.7"
          className="animate-petal"
        />
        <path
          d="M840 95 C848 88 858 95 852 103 C844 105 838 100 840 95 Z"
          fill="#FB7185"
          fillOpacity="0.75"
          className="animate-petal"
        />
        <path
          d="M155 320 C166 312 180 322 172 332 C162 334 150 327 155 320 Z"
          fill="#F43F5E"
          fillOpacity="0.7"
          className="animate-petal"
        />
        <path
          d="M930 165 C938 158 946 165 940 172 C934 174 928 170 930 165 Z"
          fill="#E11D48"
          fillOpacity="0.65"
          className="animate-petal"
        />
      </svg>

      {/* Main Content Container */}
      <div className="relative z-20 mx-auto max-w-5xl px-4 pt-8 pb-44 sm:px-6 sm:pt-12 sm:pb-56 lg:pt-14 lg:pb-64 text-center">
        {/* Top Institutional Emblems Row (70 năm 1956-2026 + Hội Sinh viên VN + Hội SV Thái Bình) */}
        <div className="mx-auto mb-10 sm:mb-12 flex flex-wrap items-center justify-center gap-3 sm:gap-4">
          {/* 70 năm 1956-2026 Emblem */}
          <div className="flex items-center gap-2 rounded-full border border-[#D8C298] bg-[#FAF4E6]/90 px-3 py-1.5 shadow-xs">
            <svg viewBox="0 0 42 42" className="h-7 w-7 shrink-0" aria-hidden="true">
              <path d="M5 10 H20 L11 32 H5 L13 15 H5 Z" fill="#1D4ED8" />
              <circle cx="28" cy="21" r="10" fill="none" stroke="#D97706" strokeWidth="3.5" />
              <circle cx="28" cy="21" r="5" fill="#1D4ED8" />
            </svg>
            <div className="text-left leading-tight">
              <span className="block font-mono text-[11px] font-semibold tracking-wider text-[#1E3A8A] tabular-nums">
                70 NĂM · 1956–2026
              </span>
              <span className="block text-[11px] font-medium text-[#523A2E]">
                Truyền thống Sinh viên Việt Nam
              </span>
            </div>
          </div>

          {/* Hội Sinh viên Việt Nam & Thái Bình Emblems */}
          <div className="flex items-center gap-2.5 text-xs font-medium text-[#523A2E]">
            <span className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[#2563EB]/30 bg-[#1D4ED8] text-[#FAF4E6] shadow-xs" title="Hội Sinh viên Việt Nam">
              <svg viewBox="0 0 24 24" className="h-4.5 w-4.5" fill="currentColor" aria-hidden="true">
                <path d="M12 2L14.6 8.5L21 9.2L16 13.7L17.5 20L12 16.6L6.5 20L8 13.7L3 9.2L9.4 8.5L12 2Z" />
              </svg>
            </span>
            <span className="text-left leading-tight">
              <span className="block font-semibold text-[#1E3A8A]">Hội Sinh viên Việt Nam</span>
              <span className="block text-[11px] text-[#6B4F43]">Chiến dịch Mùa Xuân Thái Bình</span>
            </span>
          </div>
        </div>

        {/* Center Poster Headline */}
        <div className="mx-auto max-w-4xl">
          <h1 className="font-serif text-4xl font-extrabold uppercase tracking-tight text-[#8C1D18] poster-title-shadow sm:text-6xl lg:text-[4.25rem] leading-[1.08] text-balance">
            HỒ SƠ TÀI TRỢ
          </h1>

          {/* Golden Lotus & Line Flourish Ornament */}
          <div className="my-4 sm:my-5 flex items-center justify-center gap-3" aria-hidden="true">
            <span className="h-px w-16 sm:w-28 bg-gradient-to-r from-transparent via-[#D49B35] to-[#D49B35]" />
            <svg viewBox="0 0 72 32" className="h-7 w-16 text-[#D49B35]" fill="none">
              <path
                d="M36 4 C39 11 41 18 36 24 C31 18 33 11 36 4 Z"
                stroke="currentColor"
                strokeWidth="1.6"
                fill="#FDE68A"
                fillOpacity="0.45"
              />
              <path
                d="M36 24 C29 20 24 14 25 8 C30 11 33 16 36 24 Z M36 24 C43 20 48 14 47 8 C42 11 39 16 36 24 Z"
                stroke="currentColor"
                strokeWidth="1.5"
                fill="#FDE68A"
                fillOpacity="0.3"
              />
              <path
                d="M36 25 C25 25 17 20 14 14 C21 15 28 19 36 25 Z M36 25 C47 25 55 20 58 14 C51 15 44 19 36 25 Z"
                stroke="currentColor"
                strokeWidth="1.4"
              />
              <path d="M10 27 Q36 22 62 27" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
            </svg>
            <span className="h-px w-16 sm:w-28 bg-gradient-to-l from-transparent via-[#D49B35] to-[#D49B35]" />
          </div>

          <p className="font-serif text-xl font-bold uppercase tracking-wide text-[#8C1D18] poster-subtitle-shadow sm:text-3xl lg:text-[2.15rem]">
            TẾT ẤM TÌNH THƯƠNG 2027
          </p>

          <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-[#4E352A] sm:text-base">
            Hành trình kết nối tấm lòng vàng của doanh nghiệp và cộng đồng, mang 500 phần quà Xuân,
            nồi bánh chưng xanh và học bổng nghĩa tình đến với các em nhỏ và hộ gia đình khó khăn đón Tết Bính Ngọ — Đinh Mùi 2027.
          </p>

          {/* Hero CTA Actions */}
          <div className="mt-7 flex flex-wrap items-center justify-center gap-3.5">
            <button
              type="button"
              onClick={onExploreTiers}
              className="inline-flex items-center gap-2 rounded-md bg-[#8C1D18] px-6 py-3 text-sm font-semibold text-[#FAF4E6] shadow-sm transition-colors duration-150 hover:bg-[#701511] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8C1D18]"
            >
              Xem các gói tài trợ
              <ArrowDown className="h-4 w-4" />
            </button>

            <button
              type="button"
              onClick={onOpenPosterModal}
              className="inline-flex items-center gap-2 rounded-md border border-[#C7A773] bg-[#FAF4E6]/90 px-5 py-3 text-sm font-semibold text-[#7A201A] transition-colors duration-150 hover:bg-[#F2E5C6] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8C1D18]"
            >
              <Eye className="h-4 w-4" />
              Xem ấn phẩm bìa gốc
            </button>
          </div>
        </div>
      </div>

      {/* Bottom Crimson Silk Wave + Wooden Tray of Bánh Chưng & Steaming Pot */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-44 sm:h-56 lg:h-64">
        <svg
          viewBox="0 0 1440 260"
          preserveAspectRatio="none"
          className="h-full w-full"
          fill="none"
          aria-hidden="true"
        >
          {/* Soft gold back clouds */}
          <path
            d="M0 155 C140 105 290 120 420 175 C560 150 690 115 840 165 C980 125 1170 100 1440 145 V260 H0 Z"
            fill="#F3D184"
            fillOpacity="0.6"
          />
          {/* Crimson sweeping silk waves */}
          <path
            d="M0 190 C190 140 360 160 540 205 C760 245 960 160 1220 185 C1320 195 1390 175 1440 165 V260 H0 Z"
            fill="url(#crimsonWaveGrad)"
          />
          <path
            d="M0 212 C210 172 410 195 620 225 C840 250 1060 185 1440 205"
            stroke="#F59E0B"
            strokeOpacity="0.55"
            strokeWidth="2"
          />
          <path
            d="M0 232 C240 196 480 222 720 240 C960 254 1180 210 1440 226"
            stroke="#FDE68A"
            strokeOpacity="0.45"
            strokeWidth="1.5"
          />

          {/* Left & Right Amber Clouds anchoring bottom corners */}
          <path
            d="M-20 145 C40 125 90 155 100 190 C145 180 190 210 185 260 H-20 Z"
            fill="url(#bottomCloudL)"
          />
          <path
            d="M1460 125 C1385 115 1335 150 1325 185 C1275 185 1235 215 1245 260 H1460 Z"
            fill="url(#bottomCloudR)"
          />

          <defs>
            <linearGradient id="crimsonWaveGrad" x1="0" y1="160" x2="1440" y2="260" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#991B1B" />
              <stop offset="50%" stopColor="#B91C1C" />
              <stop offset="100%" stopColor="#8C1D18" />
            </linearGradient>
            <linearGradient id="bottomCloudL" x1="0" y1="130" x2="170" y2="260" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#F59E0B" />
              <stop offset="100%" stopColor="#EA580C" />
            </linearGradient>
            <linearGradient id="bottomCloudR" x1="1440" y1="120" x2="1250" y2="260" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#FBBF24" />
              <stop offset="100%" stopColor="#EA580C" />
            </linearGradient>
          </defs>
        </svg>

        {/* Centerpiece Illustrations: Wooden Tray with Bánh Chưng & Steaming Pot */}
        <div className="absolute inset-x-0 bottom-1 mx-auto flex max-w-2xl items-end justify-center gap-2 sm:gap-5 px-4">
          {/* Wooden Tray with Bánh Chưng, Teacups & Hoa Mai */}
          <svg viewBox="0 0 260 135" className="w-44 sm:w-64 h-auto drop-shadow-md" fill="none" aria-hidden="true">
            {/* Hoa Mai yellow blossom branch behind tray */}
            <path d="M18 92 C48 76 76 54 108 32" stroke="#5C3A21" strokeWidth="3.5" strokeLinecap="round" />
            <path d="M62 66 C65 50 75 38 88 28" stroke="#5C3A21" strokeWidth="2.2" strokeLinecap="round" />
            {[
              { x: 46, y: 66 },
              { x: 64, y: 46 },
              { x: 86, y: 34 },
              { x: 102, y: 42 },
              { x: 78, y: 58 },
            ].map((m, idx) => (
              <g key={idx} transform={`translate(${m.x}, ${m.y})`}>
                {[0, 72, 144, 216, 288].map((deg) => (
                  <circle
                    key={deg}
                    cx="0"
                    cy="-5.5"
                    r="4.2"
                    transform={`rotate(${deg})`}
                    fill="#FACC15"
                    stroke="#CA8A04"
                    strokeWidth="0.6"
                  />
                ))}
                <circle cx="0" cy="0" r="2.2" fill="#B45309" />
              </g>
            ))}

            {/* Wooden tray */}
            <polygon points="22,82 238,82 252,126 8,126" fill="#9A5B36" stroke="#5C3018" strokeWidth="2" />
            <polygon points="32,87 228,87 238,118 22,118" fill="#D5A678" stroke="#784221" strokeWidth="1.2" />
            <rect x="8" y="124" width="244" height="7" rx="1.5" fill="#6E391B" />

            {/* Bánh Chưng (square green sticky rice cake wrapped in dong leaves) */}
            <polygon points="55,95 96,84 128,98 86,112" fill="#2E7D32" stroke="#1B5E20" strokeWidth="1.5" />
            <polygon points="55,95 86,112 86,120 55,104" fill="#1B5E20" />
            <polygon points="86,112 128,98 128,106 86,120" fill="#256628" />
            {/* Bamboo tie strips (lạt giang) */}
            <path d="M74 90 L108 104 M68 102 L114 91" stroke="#E6D5A9" strokeWidth="2.2" />

            {/* Two ceramic teacups */}
            <g transform="translate(132, 74)">
              <ellipse cx="14" cy="14" rx="14" ry="5" fill="#F8FAFC" stroke="#94A3B8" strokeWidth="1" />
              <ellipse cx="14" cy="14" rx="11" ry="3.5" fill="#F59E0B" fillOpacity="0.65" />
              <path d="M1 15 C2 26 26 26 27 15" fill="#F1F5F9" stroke="#94A3B8" strokeWidth="1" />
            </g>
            <g transform="translate(142, 95)">
              <ellipse cx="13" cy="12" rx="13" ry="4.5" fill="#F8FAFC" stroke="#94A3B8" strokeWidth="1" />
              <ellipse cx="13" cy="12" rx="10" ry="3" fill="#F59E0B" fillOpacity="0.65" />
              <path d="M1 13 C2 23 24 23 25 13" fill="#F1F5F9" stroke="#94A3B8" strokeWidth="1" />
            </g>

            {/* Plate of green rice sweets / mứt */}
            <ellipse cx="195" cy="105" rx="26" ry="9" fill="#F8FAFC" stroke="#CBD5E1" strokeWidth="1.2" />
            <circle cx="187" cy="102" r="5" fill="#4D7C0F" />
            <circle cx="197" cy="101" r="5" fill="#65A30D" />
            <circle cx="204" cy="103" r="4.8" fill="#4D7C0F" />
            <circle cx="193" cy="96" r="4.8" fill="#84CC16" />
          </svg>

          {/* Steaming Pot of Bánh Chưng over Wood Fire */}
          <svg viewBox="0 0 150 150" className="w-28 sm:w-40 h-auto drop-shadow-md" fill="none" aria-hidden="true">
            {/* Rising steam */}
            <g className="animate-steam">
              <path
                d="M55 40 C50 28 60 20 56 8 M75 36 C70 22 82 14 77 2 M95 40 C90 28 100 20 96 8"
                stroke="#FFFFFF"
                strokeOpacity="0.7"
                strokeWidth="3"
                strokeLinecap="round"
              />
            </g>

            {/* Dong leaves inside pot */}
            <path d="M36 48 L52 34 L70 46 L88 33 L106 42 L116 52 H36 Z" fill="#166534" />
            <path d="M44 48 L62 31 L82 44 L98 35 L110 48 Z" fill="#22C55E" fillOpacity="0.65" />

            {/* Aluminum Pot */}
            <path
              d="M34 48 H116 L112 104 C112 110 104 114 75 114 C46 114 38 110 38 104 Z"
              fill="url(#potGrad)"
              stroke="#64748B"
              strokeWidth="1.5"
            />
            <ellipse cx="75" cy="48" rx="41" ry="6" fill="none" stroke="#475569" strokeWidth="2" />
            {/* Pot handles */}
            <path d="M34 58 C24 58 24 68 35 68 M116 58 C126 58 126 68 115 68" stroke="#475569" strokeWidth="3" strokeLinecap="round" />

            {/* Firewood logs */}
            <polygon points="32,126 114,114 116,122 34,134" fill="#5C3A21" stroke="#3B2313" strokeWidth="1" />
            <polygon points="36,114 118,128 115,136 33,122" fill="#784B2A" stroke="#3B2313" strokeWidth="1" />
            <polygon points="50,132 102,126 104,134 52,140" fill="#4A2D18" />

            {/* Flames */}
            <path
              d="M34 118 C32 102 44 96 46 108 C48 92 60 88 64 104 C68 88 82 86 86 104 C92 92 104 94 106 108 C110 98 118 104 114 118 C100 124 50 124 34 118 Z"
              fill="#EA580C"
            />
            <path
              d="M44 118 C46 106 54 102 58 112 C64 98 76 96 80 110 C86 102 96 104 98 116 C86 121 56 121 44 118 Z"
              fill="#FACC15"
            />

            <defs>
              <linearGradient id="potGrad" x1="34" y1="48" x2="116" y2="48" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#94A3B8" />
                <stop offset="30%" stopColor="#F1F5F9" />
                <stop offset="70%" stopColor="#CBD5E1" />
                <stop offset="100%" stopColor="#64748B" />
              </linearGradient>
            </defs>
          </svg>
        </div>
      </div>
    </section>
  );
};
