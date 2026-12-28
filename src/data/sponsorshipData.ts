export type ActivityPhase = 'all' | 'prep' | 'festival' | 'giving';

export interface TimelineItem {
  id: string;
  order: string;
  phase: Exclude<ActivityPhase, 'all'>;
  phaseLabel: string;
  dateRange: string;
  title: string;
  location: string;
  description: string;
  deliverable: string;
}

export type ContributionMode = 'all' | 'cash' | 'inkind';

export interface SponsorshipTier {
  id: string;
  rank: string;
  name: string;
  amountLabel: string;
  amountNumeric: number;
  inKindAccepted: boolean;
  slotsTotal: number;
  slotsRemaining: number;
  summary: string;
  featured?: boolean;
  benefits: string[];
}

export interface ComparisonRow {
  criterion: string;
  kimCuong: string;
  vang: string;
  bac: string;
  dongHanh: string;
}

export interface BudgetCategory {
  id: string;
  name: string;
  percentage: number;
  amountLabel: string;
  unitDetail: string;
  description: string;
}

export const IMPACT_METRICS = [
  {
    value: '500+',
    label: 'Phần quà Tết trao tận tay',
    detail: 'Dành cho hộ cận nghèo và em nhỏ vùng khó khăn tại Thái Bình',
  },
  {
    value: '350+',
    label: 'Chiếc Bánh Chưng xanh',
    detail: 'Được gói và nấu xuyên đêm bởi sinh viên tình nguyện',
  },
  {
    value: '60',
    label: 'Suất học bổng Xuân 2027',
    detail: 'Tiếp sức đến trường cho học sinh vượt khó học giỏi',
  },
  {
    value: '100%',
    label: 'Công khai chứng từ minh bạch',
    detail: 'Báo cáo nghiệm thu tài chính & hình ảnh trong 7 ngày sau chiến dịch',
  },
];

export const TIMELINE_ITEMS: TimelineItem[] = [
  {
    id: 'prep-01',
    order: '01',
    phase: 'prep',
    phaseLabel: 'Chuẩn bị & Kết nối',
    dateRange: '05/01 – 22/01/2027',
    title: 'Tiếp nhận tài trợ & Khảo sát danh sách hộ gia đình',
    location: 'Văn phòng Hội Sinh viên & Các xã trọng điểm Thái Bình',
    description:
      'Ban Tổ chức làm việc trực tiếp cùng chính quyền địa phương và Đoàn xã để rà soát danh sách 500 hộ gia đình, trẻ em mồ côi và người cao tuổi neo đơn cần hỗ trợ.',
    deliverable: 'Danh sách niêm phong đối soát và ký kết biên bản đồng hành cùng Nhà tài trợ.',
  },
  {
    id: 'festival-02',
    order: '02',
    phase: 'festival',
    phaseLabel: 'Ngày hội Gói bánh',
    dateRange: '25/01 – 26/01/2027',
    title: 'Đêm hội Nồi Bánh Chưng Nghĩa Tình',
    location: 'Sân trường Đại học & Nhà văn hóa Sinh viên',
    description:
      '150 tình nguyện viên cùng đại diện các đơn vị tài trợ trực tiếp rửa lá dong, gói bánh, nhóm bếp củi nấu bánh xuyên đêm và phân loại quà Tết theo từng tuyến xã.',
    deliverable: '350+ chiếc bánh chưng vuông vức, đạt chuẩn vệ sinh an toàn thực phẩm.',
  },
  {
    id: 'giving-03',
    order: '03',
    phase: 'giving',
    phaseLabel: 'Trao quà Tết',
    dateRange: '28/01 – 30/01/2027',
    title: 'Hành trình Xuân Yêu Thương — Trao quà & Học bổng',
    location: '3 huyện trọng điểm tỉnh Thái Bình',
    description:
      'Đoàn xe tình nguyện cùng đại diện Nhà tài trợ trực tiếp đến thăm hỏi, chúc Tết, trao tận tay 500 phần quà nhu yếu phẩm, bánh chưng xanh và 60 suất học bổng Xuân.',
    deliverable: 'Lễ trao quà trang trọng, phỏng vấn ghi hình tư liệu tri ân đối tác.',
  },
  {
    id: 'giving-04',
    order: '04',
    phase: 'giving',
    phaseLabel: 'Tổng kết & Tri ân',
    dateRange: '05/02/2027',
    title: 'Công khai Sao kê, Nghiệm thu & Trao Thư Cảm Ơn',
    location: 'Cổng thông tin Hội Sinh viên & Trụ sở Nhà tài trợ',
    description:
      'Hoàn tất hồ sơ quyết toán thu chi có xác nhận của Hội Sinh viên, gửi bộ ảnh tư liệu, video tổng kết chiến dịch và Thư tri ân chính thức tới từng đơn vị đồng hành.',
    deliverable: 'Báo cáo tài chính chi tiết từng hạng mục và chứng nhận đồng hành.',
  },
];

export const SPONSORSHIP_TIERS: SponsorshipTier[] = [
  {
    id: 'kim-cuong',
    rank: 'Danh vị cao nhất',
    name: 'Nhà Tài Trợ Kim Cương',
    amountLabel: '30.000.000 VNĐ',
    amountNumeric: 30000000,
    inKindAccepted: false,
    slotsTotal: 2,
    slotsRemaining: 1,
    featured: true,
    summary:
      'Đồng hành chiến lược toàn chiến dịch, gắn nhận diện thương hiệu tại mọi điểm chạm truyền thông và trực tiếp trao học bổng Xuân.',
    benefits: [
      'Logo kích thước lớn nhất trên toàn bộ ấn phẩm bìa, backdrop sân khấu, băng rôn và xe tình nguyện',
      'Đại diện phát biểu khai mạc và trực tiếp trao 60 suất học bổng mang tên Doanh nghiệp',
      '03 bài viết tri ân chuyên sâu và video phóng sự riêng trên fanpage Hội Sinh viên (50.000+ tiếp cận)',
      'Đặt standee thương hiệu và phát tặng ấn phẩm giới thiệu doanh nghiệp tại Ngày hội Gói bánh',
      'Nhận Kỷ niệm chương, Thư cảm ơn và Báo cáo quyết toán minh bạch có dấu xác nhận',
    ],
  },
  {
    id: 'vang',
    rank: 'Đối tác trọng điểm',
    name: 'Nhà Tài Trợ Vàng',
    amountLabel: '15.000.000 VNĐ',
    amountNumeric: 15000000,
    inKindAccepted: true,
    slotsTotal: 4,
    slotsRemaining: 2,
    summary:
      'Tài trợ trực tiếp 100 phần quà Tết hoặc kết hợp hiện kim cùng sản phẩm thiết yếu mang thương hiệu doanh nghiệp.',
    benefits: [
      'Logo kích thước lớn trên backdrop, túi quà Tết và các ấn phẩm truyền thông số chính thức',
      'Đại diện tham gia đoàn trao quà tại địa phương và chụp ảnh lưu niệm cùng lãnh đạo Hội',
      '02 bài viết tri ân kèm hình ảnh thực tế tại điểm trao quà trên các kênh truyền thông',
      'Đặt standee thương hiệu tại khu vực sảnh Ngày hội Nồi Bánh Chưng Nghĩa Tình',
      'Nhận Giấy chứng nhận Đồng hành và Báo cáo nghiệm thu tài chính chiến dịch',
    ],
  },
  {
    id: 'bac',
    rank: 'Đối tác đồng hành',
    name: 'Nhà Tài Trợ Bạc',
    amountLabel: '8.000.000 VNĐ',
    amountNumeric: 8000000,
    inKindAccepted: true,
    slotsTotal: 6,
    slotsRemaining: 4,
    summary:
      'Hỗ trợ nguồn lực chuẩn bị nguyên liệu gói bánh chưng, gạo nếp, mứt Tết và nhu yếu phẩm cho các hộ dân.',
    benefits: [
      'Logo xuất hiện trên backdrop chương trình, banner tổng kết và danh sách tri ân',
      '01 bài viết giới thiệu & cảm ơn chính thức trên kênh truyền thông của chiến dịch',
      'Mời tham dự Đêm hội Nấu Bánh Chưng và đồng hành cùng đội hình tình nguyện',
      'Nhận Thư cảm ơn chính thức và Báo cáo minh bạch sau khi kết thúc chương trình',
    ],
  },
  {
    id: 'dong-hanh',
    rank: 'Tấm lòng vàng',
    name: 'Nhà Hảo Tâm & Hiện Vật',
    amountLabel: 'Từ 2.000.000 VNĐ',
    amountNumeric: 2000000,
    inKindAccepted: true,
    slotsTotal: 20,
    slotsRemaining: 14,
    summary:
      'Linh hoạt đóng góp theo từng suất quà (500.000 VNĐ/suất), gạo, dầu ăn, áo ấm hoặc sách vở mới cho trẻ em.',
    benefits: [
      'Ghi danh tên Cá nhân / Đơn vị trên Bảng Vàng Tri Ân tại trang thông tin chính thức',
      'Cập nhật minh bạch mã đóng góp, hình ảnh gói quà và chứng từ bàn giao tại xã',
      'Nhận Thư cảm ơn điện tử và Thư xác nhận đóng góp từ Ban Tổ chức',
    ],
  },
];

export const COMPARISON_ROWS: ComparisonRow[] = [
  {
    criterion: 'Mức đóng góp tối thiểu',
    kimCuong: '30.000.000 VNĐ',
    vang: '15.000.000 VNĐ',
    bac: '8.000.000 VNĐ',
    dongHanh: 'Từ 2.000.000 VNĐ',
  },
  {
    criterion: 'Nhận diện Logo trên Backdrop & Túi quà',
    kimCuong: 'Vị trí trung tâm · Lớn nhất',
    vang: 'Hàng ưu tiên · Lớn',
    bac: 'Hàng tiêu chuẩn',
    dongHanh: 'Ghi danh Bảng Vàng',
  },
  {
    criterion: 'Phát biểu & Trao quà trực tiếp',
    kimCuong: 'Có (Phát biểu + Trao học bổng)',
    vang: 'Có (Cùng đoàn trao quà)',
    bac: 'Tham dự đoàn trao quà',
    dongHanh: 'Theo lịch đăng ký',
  },
  {
    criterion: 'Bài viết & Phóng sự tri ân truyền thông',
    kimCuong: '03 bài viết + 01 video riêng',
    vang: '02 bài viết + ảnh điểm trao',
    bac: '01 bài viết tri ân',
    dongHanh: 'Danh sách tri ân tổng hợp',
  },
  {
    criterion: 'Đặt Standee & Phát tặng sản phẩm mẫu',
    kimCuong: 'Tại toàn bộ sự kiện',
    vang: 'Tại Ngày hội Gói bánh',
    bac: '—',
    dongHanh: '—',
  },
  {
    criterion: 'Hồ sơ quyết toán & Kỷ niệm chương',
    kimCuong: 'Kỷ niệm chương + Báo cáo đóng dấu',
    vang: 'Chứng nhận + Báo cáo đóng dấu',
    bac: 'Thư cảm ơn + Báo cáo',
    dongHanh: 'Thư cảm ơn điện tử',
  },
];

export const BUDGET_ALLOCATIONS: BudgetCategory[] = [
  {
    id: 'gifts',
    name: '500 Phần Quà Nhu Yếu Phẩm Tết',
    percentage: 55,
    amountLabel: '165.000.000 VNĐ',
    unitDetail: '330.000 VNĐ / phần · Gạo ngon, dầu ăn, nước mắm, đường, bánh kẹo Tết',
    description: 'Ưu tiên hàng Việt Nam chất lượng cao, còn hạn sử dụng tối thiểu 10 tháng.',
  },
  {
    id: 'banh-chung',
    name: 'Nguyên Liệu Nấu 350+ Chiếc Bánh Chưng & Thực Phẩm Tươi',
    percentage: 20,
    amountLabel: '60.000.000 VNĐ',
    unitDetail: 'Nếp cái hoa vàng, đậu xanh, thịt ba chỉ, lá dong, củi nấu',
    description: 'Chế biến tập trung dưới sự giám sát vệ sinh an toàn thực phẩm của Ban Tổ chức.',
  },
  {
    id: 'scholarships',
    name: '60 Suất Học Bổng Xuân Cho Học Sinh Vượt Khó',
    percentage: 18,
    amountLabel: '54.000.000 VNĐ',
    unitDetail: '900.000 VNĐ / suất (Tiền mặt + Bộ đồ dùng học tập mới)',
    description: 'Trao trực tiếp cho các em học sinh tiểu học và THCS có hoàn cảnh đặc biệt.',
  },
  {
    id: 'logistics',
    name: 'Vận Chuyển Quà Tới Xã & In Ấn Ấn Phẩm Nhận Diện',
    percentage: 7,
    amountLabel: '21.000.000 VNĐ',
    unitDetail: 'Xe tải vận chuyển hàng hóa, bao bì túi quà, băng rôn',
    description: 'Chi phí vận hành tối giản; 100% tình nguyện viên tự túc chi phí ăn ở cá nhân.',
  },
];
