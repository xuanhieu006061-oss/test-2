import React, { useState } from 'react';
import { Check, ArrowRight } from 'lucide-react';
import {
  COMPARISON_ROWS,
  ContributionMode,
  SPONSORSHIP_TIERS,
  SponsorshipTier,
} from '../data/sponsorshipData';

interface SponsorshipTiersProps {
  selectedTierId: string;
  onSelectTier: (tier: SponsorshipTier) => void;
}

export const SponsorshipTiers: React.FC<SponsorshipTiersProps> = ({
  selectedTierId,
  onSelectTier,
}) => {
  const [viewMode, setViewMode] = useState<'cards' | 'table'>('cards');
  const [contributionFilter, setContributionFilter] = useState<ContributionMode>('all');

  const filteredTiers = SPONSORSHIP_TIERS.filter((tier) => {
    if (contributionFilter === 'inkind') return tier.inKindAccepted;
    return true;
  });

  return (
    <section id="goi-tai-tro" className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
      <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#9A3412]">
            03 · Cơ cấu gói tài trợ & Quyền lợi
          </p>
          <h2 className="mt-2 font-serif text-3xl font-bold tracking-tight text-[#8C1D18] sm:text-4xl text-balance">
            Các hạng mục đồng hành cùng chương trình
          </h2>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#523A2E]">
            Quý đơn vị có thể lựa chọn tài trợ bằng hiện kim hoặc hiện vật thiết yếu tương đương
            giá trị gói để cùng chia sẻ trách nhiệm cộng đồng.
          </p>
        </div>

        {/* Interactive view & contribution controls */}
        <div className="flex flex-wrap items-center gap-3">
          {viewMode === 'cards' && (
            <div
              role="group"
              aria-label="Lọc hình thức đóng góp"
              className="inline-flex items-center gap-1 rounded-lg border border-[#DEC8A2] bg-[#F5ECDA] p-1"
            >
              <button
                type="button"
                onClick={() => setContributionFilter('all')}
                className={`rounded-md px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  contributionFilter === 'all'
                    ? 'bg-[#FAF4E6] text-[#8C1D18] shadow-xs'
                    : 'text-[#523A2E] hover:text-[#2B1B17]'
                }`}
              >
                Tất cả gói
              </button>
              <button
                type="button"
                onClick={() => setContributionFilter('inkind')}
                className={`rounded-md px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  contributionFilter === 'inkind'
                    ? 'bg-[#FAF4E6] text-[#8C1D18] shadow-xs'
                    : 'text-[#523A2E] hover:text-[#2B1B17]'
                }`}
              >
                Nhận hiện vật
              </button>
            </div>
          )}

          <div
            role="group"
            aria-label="Chế độ xem gói tài trợ"
            className="inline-flex items-center gap-1 rounded-lg border border-[#DEC8A2] bg-[#F5ECDA] p-1"
          >
            <button
              type="button"
              onClick={() => setViewMode('cards')}
              className={`rounded-md px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                viewMode === 'cards'
                  ? 'bg-[#8C1D18] text-[#FAF4E6]'
                  : 'text-[#523A2E] hover:text-[#2B1B17]'
              }`}
            >
              Thẻ gói tài trợ
            </button>
            <button
              type="button"
              onClick={() => setViewMode('table')}
              className={`rounded-md px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                viewMode === 'table'
                  ? 'bg-[#8C1D18] text-[#FAF4E6]'
                  : 'text-[#523A2E] hover:text-[#2B1B17]'
              }`}
            >
              So sánh chi tiết
            </button>
          </div>
        </div>
      </div>

      {viewMode === 'cards' ? (
        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
          {filteredTiers.map((tier) => {
            const isSelected = selectedTierId === tier.id;
            return (
              <div
                key={tier.id}
                className={`flex flex-col justify-between rounded-lg border p-6 sm:p-7 transition-colors ${
                  tier.featured
                    ? 'border-[#8C1D18] bg-[#FBF5E8] shadow-sm'
                    : 'border-[#DEC8A2] bg-[#FAF4E6]'
                } ${isSelected ? 'ring-2 ring-[#8C1D18]/40' : ''}`}
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#6B4F43]">
                    <span className="font-semibold uppercase tracking-wider text-[#9A3412]">
                      {tier.rank}
                    </span>
                    <span className="font-mono tabular-nums">
                      Còn {tier.slotsRemaining}/{tier.slotsTotal} suất ·{' '}
                      {tier.inKindAccepted ? 'Hiện kim / Hiện vật' : 'Hiện kim'}
                    </span>
                  </div>

                  <h3 className="mt-2 font-serif text-2xl font-bold text-[#2B1B17]">
                    {tier.name}
                  </h3>

                  <p className="mt-1 font-mono text-2xl font-bold text-[#8C1D18] tabular-nums">
                    {tier.amountLabel}
                  </p>

                  <p className="mt-3 text-sm leading-relaxed text-[#523A2E]">{tier.summary}</p>

                  <div className="my-5 h-px bg-[#E4D4B7]" />

                  <ul className="space-y-2.5 text-sm text-[#3B2820]">
                    {tier.benefits.map((benefit, idx) => (
                      <li key={idx} className="flex items-start gap-2.5">
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#8C1D18]" />
                        <span>{benefit}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-7 pt-2">
                  <button
                    type="button"
                    onClick={() => onSelectTier(tier)}
                    className={`inline-flex w-full items-center justify-center gap-2 rounded-md px-5 py-2.5 text-sm font-semibold transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                      tier.featured || isSelected
                        ? 'bg-[#8C1D18] text-[#FAF4E6] hover:bg-[#701511]'
                        : 'border border-[#8C1D18] bg-transparent text-[#8C1D18] hover:bg-[#8C1D18] hover:text-[#FAF4E6]'
                    }`}
                  >
                    {isSelected ? 'Đang chọn gói này — Đi tới đăng ký' : `Chọn ${tier.name}`}
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        <div className="mt-10 overflow-x-auto rounded-lg border border-[#DEC8A2] bg-[#FAF4E6]">
          <table className="w-full min-w-[720px] border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-[#DEC8A2] bg-[#F3E7CE] text-[#2B1B17]">
                <th className="px-5 py-4 font-serif text-base font-bold">Quyền lợi & Tiêu chí</th>
                <th className="px-4 py-4 font-serif text-base font-bold text-[#8C1D18]">Kim Cương</th>
                <th className="px-4 py-4 font-serif text-base font-bold">Vàng</th>
                <th className="px-4 py-4 font-serif text-base font-bold">Bạc</th>
                <th className="px-4 py-4 font-serif text-base font-bold">Hảo Tâm</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E6D6B8] text-[#3B2820]">
              {COMPARISON_ROWS.map((row) => (
                <tr key={row.criterion} className="hover:bg-[#F6EEDB]/70">
                  <td className="px-5 py-3.5 font-semibold text-[#2B1B17]">{row.criterion}</td>
                  <td className="px-4 py-3.5 font-medium text-[#8C1D18] tabular-nums">
                    {row.kimCuong}
                  </td>
                  <td className="px-4 py-3.5 tabular-nums">{row.vang}</td>
                  <td className="px-4 py-3.5 tabular-nums">{row.bac}</td>
                  <td className="px-4 py-3.5 tabular-nums">{row.dongHanh}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
};
