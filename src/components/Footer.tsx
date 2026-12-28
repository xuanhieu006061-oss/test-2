import React from 'react';

interface FooterProps {
  onOpenPosterModal: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenPosterModal }) => {
  return (
    <footer className="border-t border-[#DFC9A1] bg-[#8C1D18] text-[#FAF4E6] no-print">
      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="font-serif text-xl font-bold tracking-tight">
              Tết Ấm Tình Thương 2027
            </p>
            <p className="mt-1 text-xs text-[#F3D9B1]">
              Chiến dịch Tình nguyện Mùa Xuân · Hội Sinh viên Việt Nam · Kỷ niệm 70 năm (1956–2026)
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-5 text-xs font-medium text-[#F6E6CA]">
            <a href="#thu-ngo" className="hover:text-white hover:underline underline-offset-4">
              Thư ngỏ
            </a>
            <a href="#hanh-trinh" className="hover:text-white hover:underline underline-offset-4">
              Hành trình
            </a>
            <a href="#goi-tai-tro" className="hover:text-white hover:underline underline-offset-4">
              Gói tài trợ
            </a>
            <a href="#minh-bach" className="hover:text-white hover:underline underline-offset-4">
              Minh bạch
            </a>
            <button
              type="button"
              onClick={onOpenPosterModal}
              className="hover:text-white hover:underline underline-offset-4 cursor-pointer"
            >
              Xem ấn phẩm bìa
            </button>
          </div>
        </div>

        <div className="mt-8 border-t border-[#A6352E] pt-5 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between text-xs text-[#EBD0A5]">
          <p>© 2027 Ban Tổ chức Chiến dịch Tết Ấm Tình Thương. Hồ sơ lưu hành nội bộ & đối tác.</p>
          <p>Hành trình sẻ chia yêu thương · Thái Bình 2027</p>
        </div>
      </div>
    </footer>
  );
};
