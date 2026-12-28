import React from 'react';
import { IMPACT_METRICS } from '../data/sponsorshipData';

export const OpenLetterAndImpact: React.FC = () => {
  return (
    <section id="thu-ngo" className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
      {/* Editorial 2-Column Open Letter */}
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12 items-start">
        <div className="lg:col-span-7">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#9A3412]">
            01 · Thư ngỏ kêu gọi tài trợ
          </p>
          <h2 className="mt-2 font-serif text-3xl font-bold tracking-tight text-[#8C1D18] sm:text-4xl text-balance">
            Gửi trao hơi ấm mùa Xuân từ những tấm lòng sẻ chia
          </h2>

          <div className="mt-6 space-y-4 text-[15px] leading-[1.75] text-[#3B2820] max-w-prose">
            <p className="first-letter:float-left first-letter:mr-3 first-letter:mt-1 first-letter:font-serif first-letter:text-5xl first-letter:font-bold first-letter:leading-none first-letter:text-[#8C1D18]">
              Mỗi độ Tết đến Xuân về, khi sắc đào thắm nở và hương lá dong lan tỏa khắp nẻo đường,
              vẫn còn đó những mái nhà đơn sơ tại vùng nông thôn còn nhiều thiếu thốn, nơi một nồi
              bánh chưng tròn vị và manh áo mới cho trẻ thơ là điều ước giản dị nhất đầu năm.
            </p>
            <p>
              Tiếp nối truyền thống 70 năm hào hùng của Hội Sinh viên Việt Nam (1956–2026), Ban Tổ
              chức chiến dịch tình nguyện <strong className="font-semibold text-[#6F1713]">Tết Ấm Tình Thương 2027</strong>{' '}
              trân trọng kính mời Quý Doanh nghiệp, Tổ chức và các Nhà hảo tâm cùng đồng hành kiến
              tạo một mùa Tết đủ đầy cho hơn 500 hộ gia đình khó khăn và các em nhỏ vượt khó tại tỉnh Thái Bình.
            </p>
            <p>
              Mọi sự đóng góp — dù bằng hiện kim hay hiện vật — đều được quản lý theo quy trình
              chứng từ khép kín, trao tận tay đúng đối tượng và báo cáo nghiệm thu minh bạch 100%.
            </p>
          </div>
        </div>

        {/* Institutional Facts Panel */}
        <aside className="lg:col-span-5 rounded-lg border border-[#DEC8A2] bg-[#F5ECDA] p-6 sm:p-7">
          <h3 className="font-serif text-xl font-bold text-[#8C1D18]">
            Thông tin tổng quan chiến dịch
          </h3>
          <p className="mt-1 text-xs text-[#6B4F43]">
            Hồ sơ chương trình chính thức · Mùa Xuân 2027
          </p>

          <dl className="mt-5 divide-y divide-[#E2CFA8] text-sm">
            <div className="py-3 flex flex-col gap-0.5 sm:flex-row sm:justify-between sm:gap-4">
              <dt className="font-medium text-[#6B4F43]">Đơn vị tổ chức</dt>
              <dd className="font-semibold text-[#2B1B17] sm:text-right">
                Hội Sinh viên Việt Nam · Cụm Thái Bình
              </dd>
            </div>
            <div className="py-3 flex flex-col gap-0.5 sm:flex-row sm:justify-between sm:gap-4">
              <dt className="font-medium text-[#6B4F43]">Thời gian cao điểm</dt>
              <dd className="font-mono font-medium text-[#2B1B17] tabular-nums sm:text-right">
                25/01 – 30/01/2027
              </dd>
            </div>
            <div className="py-3 flex flex-col gap-0.5 sm:flex-row sm:justify-between sm:gap-4">
              <dt className="font-medium text-[#6B4F43]">Địa bàn thực hiện</dt>
              <dd className="font-semibold text-[#2B1B17] sm:text-right">
                03 huyện trọng điểm tỉnh Thái Bình
              </dd>
            </div>
            <div className="py-3 flex flex-col gap-0.5 sm:flex-row sm:justify-between sm:gap-4">
              <dt className="font-medium text-[#6B4F43]">Tổng ngân sách mục tiêu</dt>
              <dd className="font-mono font-semibold text-[#8C1D18] tabular-nums sm:text-right">
                300.000.000 VNĐ
              </dd>
            </div>
            <div className="py-3 flex flex-col gap-0.5 sm:flex-row sm:justify-between sm:gap-4">
              <dt className="font-medium text-[#6B4F43]">Hạn tiếp nhận tài trợ</dt>
              <dd className="font-mono font-medium text-[#2B1B17] tabular-nums sm:text-right">
                22/01/2027
              </dd>
            </div>
          </dl>
        </aside>
      </div>

      {/* 4-Column Quantitative Impact Strip */}
      <div className="mt-12 grid grid-cols-1 divide-y divide-[#DEC8A2] rounded-lg border border-[#DEC8A2] bg-[#FBF7EE] sm:grid-cols-2 sm:divide-y-0 sm:divide-x lg:grid-cols-4">
        {IMPACT_METRICS.map((metric) => (
          <div key={metric.label} className="p-6">
            <p className="font-serif text-3xl font-extrabold text-[#8C1D18] tabular-nums sm:text-4xl">
              {metric.value}
            </p>
            <p className="mt-2 text-sm font-bold text-[#2B1B17]">{metric.label}</p>
            <p className="mt-1 text-xs leading-relaxed text-[#6B4F43]">{metric.detail}</p>
          </div>
        ))}
      </div>
    </section>
  );
};
