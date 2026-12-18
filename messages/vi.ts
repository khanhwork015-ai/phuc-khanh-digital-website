import type { Dict } from "./types";

// Bản nháp. Mọi mục [NEEDS_APPROVAL] phải được PO duyệt trước release (PRD §7).
// [NEEDS_APPROVAL] services.includes, deliverables.items, process.steps, trust.points là cam kết dịch vụ do PM soạn từ MASTER_PLAN — PO cần xác nhận.
export const vi: Dict = {
  meta: {
    title: "Thiết kế website cho cửa hàng và doanh nghiệp nhỏ | Phúc Khánh Digital",
    description:
      "Website giúp khách hiểu bạn làm gì và biết cách liên hệ. Gửi link website hoặc fanpage để Phúc Khánh Digital góp ý trước khi bắt đầu.",
  },
  nav: { skip: "Bỏ qua tới nội dung", switchLabel: "Đổi ngôn ngữ", switchHref: "/en/web-design", switchText: "EN", switchAria: "Xem trang bằng tiếng Anh", themeToggle: "Đổi giao diện sáng/tối" },
  scenes: {
    rail: "Các phần của trang",
    hint: "Cuộn để xem một website được dựng lên",
    chapters: { hero: "Mở đầu", problem: "Vấn đề", audit: "Tự kiểm tra", services: "Dịch vụ", deliverables: "Bàn giao", process: "Quy trình", trust: "Cam kết", faq: "Hỏi đáp", contact: "Liên hệ" },
    bridges: {
      hero: "Nhưng phần lớn website lại khiến khách lạc đường.",
      problem: "Gỡ rối bắt đầu từ việc nhìn lại website bạn đang có.",
      audit: "Biết mình đang ở đâu, bạn sẽ chọn được hướng đi.",
      services: "Hướng nào cũng dẫn tới một website hoàn chỉnh trong tay bạn.",
      deliverables: "Để đến được đó, chúng tôi đi cùng bạn qua năm bước.",
      process: "Ở mỗi bước, bạn là người duyệt.",
      trust: "Còn điều gì bạn muốn hỏi?",
      faq: "Sợi chỉ dẫn tới đây: một cách liên hệ thật rõ ràng.",
    },
    thread: "Một website tốt là sợi chỉ dẫn khách đi từ “đây là ai?” đến “liên hệ ngay”.",
  },
  draftNotice: "Bản nháp nội bộ, nội dung chưa được duyệt.",
  hero: {
    eyebrow: "Thiết kế website",
    title: "Website giúp khách hiểu bạn làm gì — và biết cách liên hệ.",
    lead: "Chúng tôi bắt đầu từ việc khách của bạn cần biết gì, rồi mới đến giao diện. Gửi link website hoặc fanpage hiện có để nhận góp ý.",
    primary: "Gửi link nhận góp ý qua Zalo",
    secondary: "Xem những gì bạn nhận được",
  },
  problem: {
    title: "Website của bạn có đang làm đúng việc?",
    items: [
      { q: "Khách vào có hiểu ngay bạn bán gì không?", a: "Nếu phải đọc hết trang mới hiểu, nhiều người sẽ rời đi trước đó." },
      { q: "Trên điện thoại có dễ xem và dễ bấm không?", a: "Phần lớn khách tìm cửa hàng bằng điện thoại, nên bản di động cần được ưu tiên." },
      { q: "Khách có biết bước tiếp theo là gì không?", a: "Mỗi trang nên có một cách liên hệ rõ ràng, không bắt khách phải tự tìm." },
    ],
  },
  audit: {
    title: "Tự kiểm tra nhanh",
    intro: "Chọn tình huống gần với bạn nhất để xem những điểm nên ưu tiên.",
    question: "Hiện tại bạn đang ở đâu?",
    options: [
      { id: "none", label: "Chưa có website", tips: ["Xác định 1 việc chính bạn muốn khách làm khi vào trang", "Chuẩn bị ảnh thật về sản phẩm, cửa hàng", "Có sẵn kênh liên hệ bạn trả lời được nhanh nhất"] },
      { id: "outdated", label: "Có website nhưng đã cũ", tips: ["Mở trang trên điện thoại và thử liên hệ như một khách lạ", "Kiểm tra thông tin giá, địa chỉ, giờ mở cửa còn đúng không", "Ghi lại 3 câu khách hay hỏi mà trang chưa trả lời"] },
      { id: "campaign", label: "Cần landing page cho chiến dịch", tips: ["Một trang chỉ nên có một mục tiêu chuyển đổi", "Thống nhất cách đo trước khi chạy quảng cáo", "Chuẩn bị nội dung bàn giao để đội bạn tự cập nhật"] },
    ],
    resultTitle: "Nên ưu tiên",
  },
  services: {
    title: "Ba nhóm dịch vụ",
    items: [
      { id: "business", name: "Website doanh nghiệp", for: "Cho cửa hàng, doanh nghiệp cần hiện diện đáng tin.", includes: ["Trang giới thiệu, dịch vụ, liên hệ", "Tối ưu cho điện thoại", "Hướng dẫn tự cập nhật nội dung cơ bản"] },
      { id: "landing", name: "Landing page", for: "Cho chiến dịch hoặc một sản phẩm cụ thể.", includes: ["Một trang tập trung một mục tiêu", "Form liên hệ có lưu trữ", "Gắn đo lường theo yêu cầu"] },
      { id: "catalog", name: "Website giới thiệu sản phẩm", for: "Cho cửa hàng có nhiều mặt hàng cần trình bày.", includes: ["Danh mục và trang sản phẩm", "Nút liên hệ/Zalo trên từng sản phẩm", "Cấu trúc dễ thêm sản phẩm mới"] },
    ],
  },
  deliverables: {
    title: "Bạn nhận được gì",
    items: ["Bản thiết kế được bạn duyệt trước khi làm", "Website chạy trên tên miền của bạn", "Quyền quản trị và tài liệu bàn giao", "Form liên hệ lưu lại thông tin khách", "Hướng dẫn sử dụng sau bàn giao"],
  },
  process: {
    title: "Cách chúng tôi làm việc",
    steps: [
      { name: "Trao đổi", detail: "Bạn gửi link hoặc mô tả nhu cầu, chúng tôi hỏi lại những điểm cần rõ." },
      { name: "Đề xuất", detail: "Chúng tôi gửi phạm vi công việc và bản phác thảo để bạn duyệt." },
      { name: "Thiết kế & xây dựng", detail: "Làm theo bản đã duyệt, bạn xem bản thử trước khi lên mạng." },
      { name: "Kiểm tra", detail: "Kiểm tra trên điện thoại, máy tính và thử form liên hệ." },
      { name: "Bàn giao", detail: "Bàn giao quyền quản trị, tài liệu và hướng dẫn." },
    ],
  },
  trust: {
    title: "Vì sao chọn Phúc Khánh Digital",
    points: ["Bạn duyệt từng bước trước khi chúng tôi làm tiếp", "Bạn giữ quyền sở hữu tên miền và nội dung", "Không hứa hẹn thứ hạng Google"],
  },
  faq: {
    title: "Câu hỏi thường gặp",
    items: [
      { q: "Chi phí làm website là bao nhiêu?", a: "Mỗi dự án có phạm vi khác nhau, nên chúng tôi báo giá riêng sau khi trao đổi trực tiếp về nhu cầu của bạn." },
      { q: "Bao lâu thì xong?", a: "Thời gian phụ thuộc phạm vi dự án. Chúng tôi thống nhất lịch cụ thể với bạn khi trao đổi trực tiếp." },
      { q: "Tôi chưa có website, chỉ có fanpage thì sao?", a: "Bạn có thể gửi link fanpage hoặc mô tả ngắn nhu cầu. Link website không bắt buộc." },
      { q: "Sau khi bàn giao tôi có tự sửa được không?", a: "Bạn được hướng dẫn cập nhật các nội dung cơ bản và nhận tài liệu bàn giao." },
    ],
  },
  contact: {
    title: "Gửi link để nhận góp ý",
    lead: "Nhắn Zalo cho nhanh, hoặc để lại thông tin, chúng tôi sẽ liên hệ lại.",
    zalo: "Nhắn Zalo",
    form: {
      name: "Tên của bạn",
      phone: "Số điện thoại",
      phoneHint: "Số di động Việt Nam, ví dụ 09xx xxx xxx",
      website: "Link website hoặc fanpage",
      websiteHint: "Bắt đầu bằng https://",
      service: "Bạn cần gì?",
      serviceOptions: { business: "Website doanh nghiệp", landing: "Landing page", catalog: "Website giới thiệu sản phẩm", unsure: "Chưa chắc, cần tư vấn" },
      message: "Mô tả thêm",
      consent: "Tôi đồng ý để Phúc Khánh Digital dùng thông tin này để liên hệ tư vấn, theo",
      privacyLink: "chính sách quyền riêng tư",
      privacyHref: "/chinh-sach-quyen-rieng-tu",
      submit: "Gửi thông tin",
      submitting: "Đang gửi…",
      success: "Đã nhận thông tin của bạn. Chúng tôi sẽ liên hệ lại qua số điện thoại bạn để lại.",
      optional: "không bắt buộc",
      errors: {
        required: "Vui lòng điền mục này.",
        invalid: "Thông tin chưa đúng định dạng.",
        too_long: "Nội dung quá dài.",
        consent: "Vui lòng đồng ý để chúng tôi liên hệ.",
        rate_limited: "Bạn gửi quá nhiều lần. Vui lòng thử lại sau ít phút.",
        unavailable: "Hệ thống đang bận, thông tin chưa được lưu. Vui lòng thử lại.",
        network: "Không kết nối được. Kiểm tra mạng và thử lại — thông tin bạn nhập vẫn còn.",
      },
    },
  },
  footer: {
    line: "Phúc Khánh Digital",
    tagline: "Thiết kế website cho cửa hàng và doanh nghiệp nhỏ.",
    email: "phuckhanhdigital@gmail.com",
    phone: "0886 684 778",
    zalo: "Zalo",
    contactTitle: "Liên hệ",
    linksTitle: "Liên kết",
    home: "Trang chủ Phúc Khánh Digital",
    privacy: "Chính sách quyền riêng tư",
    privacyHref: "/chinh-sach-quyen-rieng-tu",
    legalTitle: "Thông tin doanh nghiệp",
    // [NEEDS_APPROVAL] PO cung cấp địa chỉ và mã số thuế/số đăng ký kinh doanh (prelaunch-todo.md).
    address: null,
    taxId: null,
    addressLabel: "Địa chỉ",
    taxIdLabel: "Mã số thuế",
    pending: "Đang cập nhật",
    rights: "Bảo lưu mọi quyền.",
    langTitle: "Ngôn ngữ",
  },
  logoAlt: "Phúc Khánh Digital",
};
