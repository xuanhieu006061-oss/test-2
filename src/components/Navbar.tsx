import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';

interface NavbarProps {
  onSelectRegister: () => void;
}

const NAV_LINKS = [
  { href: '#thu-ngo', label: 'Thư ngỏ' },
  { href: '#hanh-trinh', label: 'Hành trình' },
  { href: '#goi-tai-tro', label: 'Gói tài trợ' },
  { href: '#minh-bach', label: 'Minh bạch' },
  { href: '#lien-he', label: 'Liên hệ' },
];

export const Navbar: React.FC<NavbarProps> = ({ onSelectRegister }) => {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-[#E4D4B7] bg-[#FAF4E6]/95 backdrop-blur-sm no-print">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-8 px-4 py-3.5 sm:px-6 lg:px-8">
        {/* Zone 1: Single-line Brand Title */}
        <a
          href="#top"
          className="font-serif text-lg font-bold tracking-tight text-[#8C1D18] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#8C1D18]"
        >
          Tết Ấm Tình Thương 2027
        </a>

        {/* Zone 2: 5 concise single-line text links */}
        <nav
          aria-label="Điều hướng chính"
          className="hidden md:flex items-center gap-6 text-sm font-medium text-[#523A2E]"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="whitespace-nowrap shrink-0 transition-colors duration-150 hover:text-[#8C1D18] hover:underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#8C1D18]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: 1 primary action */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onSelectRegister}
            className="hidden sm:inline-flex items-center justify-center rounded-md bg-[#8C1D18] px-4 py-2 text-xs font-semibold text-[#FAF4E6] transition-colors duration-150 hover:bg-[#701511] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8C1D18]"
          >
            Đăng ký tài trợ
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Đóng menu' : 'Mở menu'}
            aria-expanded={mobileOpen}
            className="inline-flex md:hidden items-center justify-center rounded-md border border-[#DEC9A4] p-2 text-[#523A2E] hover:bg-[#F3E8D0] cursor-pointer"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="border-t border-[#E4D4B7] bg-[#FAF4E6] px-4 py-4 md:hidden">
          <nav className="flex flex-col gap-3 text-sm font-medium text-[#523A2E]">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="py-1.5 hover:text-[#8C1D18]"
              >
                {link.label}
              </a>
            ))}
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onSelectRegister();
              }}
              className="mt-2 w-full rounded-md bg-[#8C1D18] px-4 py-2.5 text-center text-sm font-semibold text-[#FAF4E6]"
            >
              Đăng ký tài trợ
            </button>
          </nav>
        </div>
      )}
    </header>
  );
};
