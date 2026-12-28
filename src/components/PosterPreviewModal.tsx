import React, { useEffect } from 'react';
import { X, Download } from 'lucide-react';

interface PosterPreviewModalProps {
  open: boolean;
  onClose: () => void;
}

export const PosterPreviewModal: React.FC<PosterPreviewModalProps> = ({ open, onClose }) => {
  useEffect(() => {
    if (!open) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#1F120E]/80 p-4 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="poster-modal-title"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-5xl overflow-hidden rounded-lg border border-[#D8BE91] bg-[#FAF4E6] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between gap-4 border-b border-[#E4D4B7] px-5 py-3.5">
          <div>
            <h3 id="poster-modal-title" className="font-serif text-lg font-bold text-[#8C1D18]">
              Ấn Phẩm Bìa Chính Thức — Tết Ấm Tình Thương 2027
            </h3>
            <p className="text-xs text-[#6B4F43]">
              Hội Sinh viên Việt Nam · Kỷ niệm 70 năm (1956–2026) · Chiến dịch Tình nguyện Mùa Xuân 2027
            </p>
          </div>
          <div className="flex items-center gap-2">
            <a
              href="/assets/aistudio/image_bbcd655d.png"
              download="ho-so-tai-tro-tet-am-tinh-thuong-2027.png"
              className="inline-flex items-center gap-1.5 rounded-md border border-[#D8BE91] bg-[#F4EAD2] px-3 py-1.5 text-xs font-semibold text-[#5C1A15] transition-colors hover:bg-[#EBDCB9] whitespace-nowrap shrink-0"
            >
              <Download className="h-3.5 w-3.5" />
              Tải ảnh bìa
            </a>
            <button
              type="button"
              onClick={onClose}
              aria-label="Đóng xem ảnh bìa"
              className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-[#E4D4B7] text-[#523A2E] transition-colors hover:bg-[#F3E8D0] cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        <div className="bg-[#EFE3C8] p-3 sm:p-6">
          <div className="overflow-hidden rounded border border-[#D8BE91] bg-[#FAF4E6]">
            <img
              src="/assets/aistudio/image_bbcd655d.png"
              alt="Ấn phẩm bìa Hồ Sơ Tài Trợ Tết Ấm Tình Thương 2027"
              className="mx-auto max-h-[75vh] w-full object-contain"
              referrerPolicy="no-referrer"
            />
          </div>
        </div>
      </div>
    </div>
  );
};
