import React, { useState, useEffect } from 'react';
import { Check, Copy, Printer, RotateCcw, Trash2 } from 'lucide-react';
import { SPONSORSHIP_TIERS } from '../data/sponsorshipData';

export interface PledgeRecord {
  id: string;
  organization: string;
  contactName: string;
  email: string;
  phone: string;
  tierId: string;
  tierName: string;
  method: 'Hiện kim' | 'Hiện vật' | 'Kết hợp hiện kim & hiện vật';
  note: string;
  submittedAt: string;
}

const STORAGE_KEY = 'tatt2027_pledge_records';

interface SponsorshipRegistrationProps {
  selectedTierId: string;
  onTierChange: (tierId: string) => void;
}

export const SponsorshipRegistration: React.FC<SponsorshipRegistrationProps> = ({
  selectedTierId,
  onTierChange,
}) => {
  const [organization, setOrganization] = useState('');
  const [contactName, setContactName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [method, setMethod] = useState<'Hiện kim' | 'Hiện vật' | 'Kết hợp hiện kim & hiện vật'>('Hiện kim');
  const [note, setNote] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submittedRecord, setSubmittedRecord] = useState<PledgeRecord | null>(null);
  const [copiedMemo, setCopiedMemo] = useState(false);

  const [savedPledges, setSavedPledges] = useState<PledgeRecord[]>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? (JSON.parse(raw) as PledgeRecord[]) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(savedPledges));
    } catch {
      // Ignore storage quota errors
    }
  }, [savedPledges]);

  const currentTier =
    SPONSORSHIP_TIERS.find((t) => t.id === selectedTierId) ?? SPONSORSHIP_TIERS[0];

  const validate = () => {
    const nextErrors: Record<string, string> = {};
    if (!organization.trim()) {
      nextErrors.organization = 'Vui lòng nhập tên doanh nghiệp, tổ chức hoặc cá nhân.';
    }
    if (!contactName.trim()) {
      nextErrors.contactName = 'Vui lòng nhập họ tên người liên hệ.';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      nextErrors.email = 'Địa chỉ email chưa đúng định dạng.';
    }
    if (!/^(0|\+84)\d{8,10}$/.test(phone.replace(/\s+/g, ''))) {
      nextErrors.phone = 'Số điện thoại cần có 9–11 chữ số (bắt đầu bằng 0 hoặc +84).';
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    const code = `TATT2027-${Math.floor(1000 + Math.random() * 9000)}`;
    const record: PledgeRecord = {
      id: code,
      organization: organization.trim(),
      contactName: contactName.trim(),
      email: email.trim(),
      phone: phone.trim(),
      tierId: currentTier.id,
      tierName: currentTier.name,
      method,
      note: note.trim(),
      submittedAt: new Date().toLocaleDateString('vi-VN'),
    };

    setSubmittedRecord(record);
    setSavedPledges((prev) => [record, ...prev]);
  };

  const handleResetForm = () => {
    setSubmittedRecord(null);
    setOrganization('');
    setContactName('');
    setEmail('');
    setPhone('');
    setNote('');
    setErrors({});
  };

  const handleCopyMemo = async (memoText: string) => {
    try {
      await navigator.clipboard.writeText(memoText);
      setCopiedMemo(true);
      setTimeout(() => setCopiedMemo(false), 2000);
    } catch {
      // Fallback ignored
    }
  };

  const handleDeleteRecord = (id: string) => {
    setSavedPledges((prev) => prev.filter((item) => item.id !== id));
    if (submittedRecord?.id === id) {
      setSubmittedRecord(null);
    }
  };

  const transferMemo = submittedRecord
    ? `${submittedRecord.id} ${submittedRecord.organization} TAI TRO TATT 2027`
    : `TAI TRO TATT 2027 ${currentTier.id.toUpperCase()}`;

  return (
    <section id="lien-he" className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12 items-start">
        {/* Left Column: Form or Confirmation Receipt */}
        <div className="lg:col-span-7">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#9A3412]">
            05 · Đăng ký đồng hành tài trợ
          </p>
          <h2 className="mt-2 font-serif text-3xl font-bold tracking-tight text-[#8C1D18] sm:text-4xl text-balance">
            Xác nhận gói tài trợ & Kết nối Ban Tổ chức
          </h2>

          {submittedRecord ? (
            <div className="mt-6 rounded-lg border border-[#8C1D18] bg-[#FBF5E8] p-6 sm:p-8">
              <div className="flex items-start justify-between gap-4 border-b border-[#E4D4B7] pb-4">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#14532D]">
                    Đã ghi nhận hồ sơ đăng ký
                  </p>
                  <h3 className="mt-1 font-serif text-2xl font-bold text-[#8C1D18]">
                    Mã hồ sơ: <span className="font-mono">{submittedRecord.id}</span>
                  </h3>
                </div>
                <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#14532D] text-[#FAF4E6]">
                  <Check className="h-5 w-5" />
                </span>
              </div>

              <dl className="mt-5 grid grid-cols-1 gap-3 text-sm sm:grid-cols-2">
                <div>
                  <dt className="text-xs text-[#6B4F43]">Đơn vị / Nhà hảo tâm</dt>
                  <dd className="font-semibold text-[#2B1B17]">{submittedRecord.organization}</dd>
                </div>
                <div>
                  <dt className="text-xs text-[#6B4F43]">Người liên hệ</dt>
                  <dd className="font-semibold text-[#2B1B17]">{submittedRecord.contactName}</dd>
                </div>
                <div>
                  <dt className="text-xs text-[#6B4F43]">Gói đồng hành lựa chọn</dt>
                  <dd className="font-semibold text-[#8C1D18]">{submittedRecord.tierName}</dd>
                </div>
                <div>
                  <dt className="text-xs text-[#6B4F43]">Hình thức tài trợ</dt>
                  <dd className="font-semibold text-[#2B1B17]">{submittedRecord.method}</dd>
                </div>
              </dl>

              <p className="mt-5 text-sm leading-relaxed text-[#3B2820]">
                Ban Đối ngoại Chiến dịch sẽ liên hệ qua số{' '}
                <strong className="font-mono">{submittedRecord.phone}</strong> trong vòng 24 giờ làm
                việc để gửi Hợp đồng tài trợ chính thức và tiếp nhận logo in ấn.
              </p>

              <div className="mt-6 flex flex-wrap items-center gap-3 no-print">
                <button
                  type="button"
                  onClick={() => window.print()}
                  className="inline-flex items-center gap-2 rounded-md bg-[#8C1D18] px-4 py-2 text-xs font-semibold text-[#FAF4E6] transition-colors hover:bg-[#701511] cursor-pointer"
                >
                  <Printer className="h-3.5 w-3.5" />
                  In phiếu xác nhận
                </button>
                <button
                  type="button"
                  onClick={handleResetForm}
                  className="inline-flex items-center gap-2 rounded-md border border-[#C7A773] bg-[#FAF4E6] px-4 py-2 text-xs font-semibold text-[#523A2E] transition-colors hover:bg-[#F2E5C6] cursor-pointer"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  Đăng ký hồ sơ mới
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-5">
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="org-input"
                    className="block text-xs font-semibold uppercase tracking-wider text-[#523A2E]"
                  >
                    Tên Doanh nghiệp / Cá nhân *
                  </label>
                  <input
                    id="org-input"
                    type="text"
                    value={organization}
                    onChange={(e) => setOrganization(e.target.value)}
                    placeholder="VD: Công ty TNHH An Phát"
                    className="mt-1.5 w-full rounded-md border border-[#D4BC94] bg-[#FBF7EE] px-3.5 py-2.5 text-sm text-[#2B1B17] placeholder:text-[#9A8070] focus:border-[#8C1D18] focus:outline-none"
                  />
                  {errors.organization && (
                    <p className="mt-1 text-xs font-medium text-[#B91C1C]">
                      {errors.organization}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-input"
                    className="block text-xs font-semibold uppercase tracking-wider text-[#523A2E]"
                  >
                    Người đại diện liên hệ *
                  </label>
                  <input
                    id="contact-input"
                    type="text"
                    value={contactName}
                    onChange={(e) => setContactName(e.target.value)}
                    placeholder="VD: Nguyễn Minh Hoàng"
                    className="mt-1.5 w-full rounded-md border border-[#D4BC94] bg-[#FBF7EE] px-3.5 py-2.5 text-sm text-[#2B1B17] placeholder:text-[#9A8070] focus:border-[#8C1D18] focus:outline-none"
                  />
                  {errors.contactName && (
                    <p className="mt-1 text-xs font-medium text-[#B91C1C]">
                      {errors.contactName}
                    </p>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="email-input"
                    className="block text-xs font-semibold uppercase tracking-wider text-[#523A2E]"
                  >
                    Email công việc *
                  </label>
                  <input
                    id="email-input"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="lienhe@doanhnghiep.vn"
                    className="mt-1.5 w-full rounded-md border border-[#D4BC94] bg-[#FBF7EE] px-3.5 py-2.5 text-sm text-[#2B1B17] placeholder:text-[#9A8070] focus:border-[#8C1D18] focus:outline-none"
                  />
                  {errors.email && (
                    <p className="mt-1 text-xs font-medium text-[#B91C1C]">{errors.email}</p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="phone-input"
                    className="block text-xs font-semibold uppercase tracking-wider text-[#523A2E]"
                  >
                    Số điện thoại *
                  </label>
                  <input
                    id="phone-input"
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="0912 345 678"
                    className="mt-1.5 w-full rounded-md border border-[#D4BC94] bg-[#FBF7EE] px-3.5 py-2.5 text-sm text-[#2B1B17] placeholder:text-[#9A8070] focus:border-[#8C1D18] focus:outline-none"
                  />
                  {errors.phone && (
                    <p className="mt-1 text-xs font-medium text-[#B91C1C]">{errors.phone}</p>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="tier-select"
                    className="block text-xs font-semibold uppercase tracking-wider text-[#523A2E]"
                  >
                    Gói tài trợ lựa chọn
                  </label>
                  <select
                    id="tier-select"
                    value={selectedTierId}
                    onChange={(e) => onTierChange(e.target.value)}
                    className="mt-1.5 w-full rounded-md border border-[#D4BC94] bg-[#FBF7EE] px-3.5 py-2.5 text-sm font-medium text-[#2B1B17] focus:border-[#8C1D18] focus:outline-none"
                  >
                    {SPONSORSHIP_TIERS.map((t) => (
                      <option key={t.id} value={t.id}>
                        {t.name} ({t.amountLabel})
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="method-select"
                    className="block text-xs font-semibold uppercase tracking-wider text-[#523A2E]"
                  >
                    Hình thức đóng góp
                  </label>
                  <select
                    id="method-select"
                    value={method}
                    onChange={(e) =>
                      setMethod(
                        e.target.value as 'Hiện kim' | 'Hiện vật' | 'Kết hợp hiện kim & hiện vật'
                      )
                    }
                    className="mt-1.5 w-full rounded-md border border-[#D4BC94] bg-[#FBF7EE] px-3.5 py-2.5 text-sm font-medium text-[#2B1B17] focus:border-[#8C1D18] focus:outline-none"
                  >
                    <option value="Hiện kim">Hiện kim (Chuyển khoản minh bạch)</option>
                    <option value="Hiện vật">Hiện vật (Gạo, nhu yếu phẩm, áo ấm)</option>
                    <option value="Kết hợp hiện kim & hiện vật">
                      Kết hợp hiện kim & hiện vật
                    </option>
                  </select>
                </div>
              </div>

              <div>
                <label
                  htmlFor="note-input"
                  className="block text-xs font-semibold uppercase tracking-wider text-[#523A2E]"
                >
                  Ghi chú hiện vật hoặc yêu cầu truyền thông (không bắt buộc)
                </label>
                <textarea
                  id="note-input"
                  rows={3}
                  value={note}
                  onChange={(e) => setNote(e.target.value)}
                  placeholder="Ví dụ: Đề xuất cử 02 đại diện tham dự đoàn trao quà tại Thái Bình và đặt standee tại Ngày hội gói bánh."
                  className="mt-1.5 w-full rounded-md border border-[#D4BC94] bg-[#FBF7EE] px-3.5 py-2.5 text-sm text-[#2B1B17] placeholder:text-[#9A8070] focus:border-[#8C1D18] focus:outline-none"
                />
              </div>

              <button
                type="submit"
                className="inline-flex items-center justify-center rounded-md bg-[#8C1D18] px-6 py-3 text-sm font-semibold text-[#FAF4E6] transition-colors duration-150 hover:bg-[#701511] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8C1D18]"
              >
                Gửi đăng ký tài trợ chính thức
              </button>
            </form>
          )}

          {/* Saved local registrations list */}
          {savedPledges.length > 0 && (
            <div className="mt-8 rounded-lg border border-[#DEC8A2] bg-[#F5ECDA] p-5 no-print">
              <h3 className="font-serif text-base font-bold text-[#8C1D18]">
                Hồ sơ bạn đã đăng ký gần đây ({savedPledges.length})
              </h3>
              <ul className="mt-3 divide-y divide-[#E2CFA8] text-xs">
                {savedPledges.map((item) => (
                  <li key={item.id} className="flex items-center justify-between gap-3 py-2.5">
                    <div>
                      <span className="font-mono font-semibold text-[#8C1D18]">{item.id}</span>
                      <span className="mx-1.5 text-[#9A8070]">·</span>
                      <span className="font-semibold text-[#2B1B17]">{item.organization}</span>
                      <span className="mx-1.5 text-[#9A8070]">·</span>
                      <span className="text-[#523A2E]">{item.tierName}</span>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleDeleteRecord(item.id)}
                      aria-label={`Xóa hồ sơ ${item.id}`}
                      className="rounded p-1 text-[#7A5949] transition-colors hover:bg-[#EADBC0] hover:text-[#8C1D18] cursor-pointer"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>

        {/* Right Column: Official Transfer & Organizing Committee Contact */}
        <aside className="lg:col-span-5 space-y-6">
          <div className="rounded-lg border border-[#DEC8A2] bg-[#F5ECDA] p-6 sm:p-7">
            <h3 className="font-serif text-xl font-bold text-[#8C1D18]">
              Thông tin tiếp nhận chuyển khoản
            </h3>
            <p className="mt-1 text-xs text-[#6B4F43]">
              Tài khoản chuyên biệt Chiến dịch Tết Ấm Tình Thương 2027
            </p>

            <dl className="mt-5 divide-y divide-[#E2CFA8] text-sm">
              <div className="py-3">
                <dt className="text-xs text-[#6B4F43]">Ngân hàng thụ hưởng</dt>
                <dd className="mt-0.5 font-semibold text-[#2B1B17]">
                  Ngân hàng TMCP Ngoại thương Việt Nam (Vietcombank)
                </dd>
              </div>
              <div className="py-3">
                <dt className="text-xs text-[#6B4F43]">Số tài khoản tiếp nhận</dt>
                <dd className="mt-0.5 font-mono text-base font-bold text-[#8C1D18] tabular-nums">
                  1027 2027 6868
                </dd>
              </div>
              <div className="py-3">
                <dt className="text-xs text-[#6B4F43]">Chủ tài khoản</dt>
                <dd className="mt-0.5 font-semibold text-[#2B1B17]">
                  CHIẾN DỊCH TẾT ẤM TÌNH THƯƠNG 2027
                </dd>
              </div>
              <div className="py-3">
                <dt className="text-xs text-[#6B4F43]">Nội dung chuyển khoản gợi ý</dt>
                <dd className="mt-1.5 flex items-center justify-between gap-2 rounded border border-[#D4BC94] bg-[#FAF4E6] px-3 py-2">
                  <code className="truncate font-mono text-xs text-[#2B1B17]">
                    {transferMemo}
                  </code>
                  <button
                    type="button"
                    onClick={() => handleCopyMemo(transferMemo)}
                    className="inline-flex items-center gap-1 rounded bg-[#8C1D18] px-2.5 py-1 text-[11px] font-semibold text-[#FAF4E6] hover:bg-[#701511] whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <Copy className="h-3 w-3" />
                    {copiedMemo ? 'Đã chép' : 'Sao chép'}
                  </button>
                </dd>
              </div>
            </dl>
          </div>

          <div className="rounded-lg border border-[#DEC8A2] bg-[#FAF4E6] p-6 sm:p-7">
            <h3 className="font-serif text-xl font-bold text-[#8C1D18]">
              Thường trực Ban Đối ngoại
            </h3>
            <dl className="mt-4 space-y-3 text-sm">
              <div>
                <dt className="text-xs text-[#6B4F43]">Trưởng ban Vận động Tài trợ</dt>
                <dd className="font-semibold text-[#2B1B17]">Đ/c Trần Bảo Ngọc · Phó Chủ tịch Hội</dd>
              </div>
              <div>
                <dt className="text-xs text-[#6B4F43]">Đường dây nóng tiếp nhận</dt>
                <dd className="font-mono font-semibold text-[#8C1D18] tabular-nums">
                  0988 202 768 (Zalo / Call)
                </dd>
              </div>
              <div>
                <dt className="text-xs text-[#6B4F43]">Thư điện tử đối tác</dt>
                <dd className="font-medium text-[#2B1B17]">doingoai@tetamtinhthuong2027.vn</dd>
              </div>
              <div>
                <dt className="text-xs text-[#6B4F43]">Điểm tiếp nhận hiện vật</dt>
                <dd className="text-[#3B2820]">
                  Văn phòng Hội Sinh viên, Khu trung tâm Thành phố Thái Bình
                </dd>
              </div>
            </dl>
          </div>
        </aside>
      </div>
    </section>
  );
};
