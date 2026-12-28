import React, { useState } from 'react';
import { ActivityPhase, TIMELINE_ITEMS } from '../data/sponsorshipData';

const PHASE_FILTERS: { id: ActivityPhase; label: string }[] = [
  { id: 'all', label: 'Tất cả giai đoạn' },
  { id: 'prep', label: 'Chuẩn bị & Kết nối' },
  { id: 'festival', label: 'Ngày hội Gói bánh' },
  { id: 'giving', label: 'Trao quà & Nghiệm thu' },
];

export const CampaignTimeline: React.FC = () => {
  const [selectedPhase, setSelectedPhase] = useState<ActivityPhase>('all');

  const visibleItems =
    selectedPhase === 'all'
      ? TIMELINE_ITEMS
      : TIMELINE_ITEMS.filter((item) => item.phase === selectedPhase);

  return (
    <section
      id="hanh-trinh"
      className="border-y border-[#E4D4B7] bg-[#F5ECDA]/60 py-16 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#9A3412]">
              02 · Lộ trình thực hiện chiến dịch
            </p>
            <h2 className="mt-2 font-serif text-3xl font-bold tracking-tight text-[#8C1D18] sm:text-4xl text-balance">
              Hành trình mang Tết ấm về bản làng
            </h2>
          </div>

          {/* Interactive phase filter buttons */}
          <div
            role="tablist"
            aria-label="Lọc giai đoạn chiến dịch"
            className="inline-flex flex-wrap items-center gap-1 rounded-lg border border-[#DEC8A2] bg-[#FAF4E6] p-1"
          >
            {PHASE_FILTERS.map((tab) => {
              const active = selectedPhase === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedPhase(tab.id)}
                  className={`rounded-md px-3 py-1.5 text-xs font-semibold transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'bg-[#8C1D18] text-[#FAF4E6]'
                      : 'text-[#523A2E] hover:bg-[#EFE2C6] hover:text-[#2B1B17]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
          {visibleItems.map((item) => (
            <article
              key={item.id}
              className="flex flex-col justify-between rounded-lg border border-[#DEC8A2] bg-[#FAF4E6] p-6"
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#6B4F43]">
                  <span className="font-mono font-semibold text-[#8C1D18] tabular-nums">
                    Giai đoạn {item.order} · {item.phaseLabel}
                  </span>
                  <span className="font-mono tabular-nums">{item.dateRange}</span>
                </div>

                <h3 className="mt-3 font-serif text-xl font-bold text-[#2B1B17]">
                  {item.title}
                </h3>

                <p className="mt-1 text-xs font-medium text-[#7A5949]">
                  Địa điểm: {item.location}
                </p>

                <p className="mt-3 text-sm leading-relaxed text-[#3B2820]">
                  {item.description}
                </p>
              </div>

              <div className="mt-5 border-t border-[#E6D6B8] pt-3.5 text-xs text-[#523A2E]">
                <span className="font-semibold text-[#8C1D18]">Kết quả bàn giao: </span>
                {item.deliverable}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
