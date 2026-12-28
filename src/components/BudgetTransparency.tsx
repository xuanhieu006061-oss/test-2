import React from 'react';
import { BUDGET_ALLOCATIONS } from '../data/sponsorshipData';

export const BudgetTransparency: React.FC = () => {
  return (
    <section
      id="minh-bach"
      className="border-y border-[#E4D4B7] bg-[#F5ECDA]/60 py-16 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12 items-start">
          <div className="lg:col-span-5">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#9A3412]">
              04 · Dự toán phân bổ ngân sách
            </p>
            <h2 className="mt-2 font-serif text-3xl font-bold tracking-tight text-[#8C1D18] sm:text-4xl text-balance">
              Cam kết minh bạch từng đồng đóng góp
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-[#3B2820]">
              93% tổng nguồn lực tài trợ được chuyển hóa trực tiếp thành quà nhu yếu phẩm, bánh
              chưng xanh và học bổng trao tận tay hộ gia đình. Ban Tổ chức duy trì tài khoản chuyên
              biệt, cập nhật sao kê định kỳ mỗi 48 giờ và bàn giao đầy đủ hóa đơn đỏ đối soát.
            </p>

            <div className="mt-6 rounded-lg border border-[#DEC8A2] bg-[#FAF4E6] p-5">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#6B4F43]">
                Tổng ngân sách dự toán
              </p>
              <p className="mt-1 font-mono text-2xl font-bold text-[#8C1D18] tabular-nums">
                300.000.000 VNĐ
              </p>
              <p className="mt-1.5 text-xs text-[#523A2E]">
                Bao gồm 500 suất quà, 350+ bánh chưng và 60 suất học bổng Xuân 2027.
              </p>
            </div>
          </div>

          <div className="lg:col-span-7 space-y-4">
            {BUDGET_ALLOCATIONS.map((item) => (
              <div
                key={item.id}
                className="rounded-lg border border-[#DEC8A2] bg-[#FAF4E6] p-5"
              >
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="font-serif text-lg font-bold text-[#2B1B17]">{item.name}</h3>
                  <div className="flex items-baseline gap-2.5 font-mono tabular-nums">
                    <span className="text-sm font-bold text-[#8C1D18]">{item.amountLabel}</span>
                    <span className="text-xs font-semibold text-[#6B4F43]">({item.percentage}%)</span>
                  </div>
                </div>

                {/* Proportion bar */}
                <div className="mt-2.5 h-2 w-full overflow-hidden rounded-full bg-[#EADBC0]">
                  <div
                    className="h-full rounded-full bg-[#8C1D18]"
                    style={{ width: `${item.percentage}%` }}
                  />
                </div>

                <p className="mt-2.5 text-xs font-medium text-[#7A5949]">{item.unitDetail}</p>
                <p className="mt-1 text-xs leading-relaxed text-[#523A2E]">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
