// BẢN NHÁP chính sách quyền riêng tư cho form lead. KHÔNG phải tư vấn pháp lý.
// Căn cứ: Luật Bảo vệ dữ liệu cá nhân 2025 (hiệu lực 01/01/2026) và Nghị định 356/2025/NĐ-CP (thay Nghị định 13/2023/NĐ-CP).
// Mục trong [ ] là thông tin PO phải điền/duyệt. Nên nhờ luật sư rà soát trước khi phát hành.

export type PrivacyDoc = { title: string; updated: string; draftNote: string; sections: { h: string; p: string[] }[] };

export const privacyVi: PrivacyDoc = {
  title: "Chính sách quyền riêng tư",
  updated: "Bản nháp ngày 17/12/2026",
  draftNote: "Bản nháp, chưa có hiệu lực. Các mục trong ngoặc vuông cần được điền và duyệt.",
  sections: [
    { h: "1. Bên kiểm soát dữ liệu", p: [
      "Phúc Khánh Digital — [Tên pháp lý của doanh nghiệp/hộ kinh doanh], [địa chỉ], [mã số thuế/số đăng ký kinh doanh].",
      "Liên hệ về dữ liệu cá nhân: phuckhanhdigital@gmail.com, điện thoại/Zalo 0886 684 778.",
    ] },
    { h: "2. Dữ liệu chúng tôi thu thập", p: [
      "Khi bạn gửi form trên trang này: tên (không bắt buộc), số điện thoại, link website hoặc fanpage (không bắt buộc), loại dịch vụ quan tâm, nội dung bạn tự viết, ngôn ngữ trang, thời điểm bạn đồng ý.",
      "Dữ liệu kỹ thuật tối thiểu để chống spam: địa chỉ IP dùng tạm cho giới hạn số lần gửi, không lưu cùng hồ sơ liên hệ.",
      "Chúng tôi không thu thập dữ liệu cá nhân nhạy cảm. Vui lòng không ghi thông tin nhạy cảm vào ô mô tả.",
    ] },
    { h: "3. Mục đích xử lý", p: [
      "Liên hệ lại để tư vấn và báo giá dịch vụ bạn yêu cầu.",
      "Lưu lịch sử trao đổi để phục vụ chính yêu cầu đó.",
      "Chúng tôi không bán, không cho thuê dữ liệu của bạn và không dùng cho quảng cáo khi chưa có sự đồng ý riêng.",
    ] },
    { h: "4. Căn cứ xử lý", p: [
      "Sự đồng ý của bạn khi đánh dấu ô đồng ý trước khi gửi form. Bạn có thể rút lại sự đồng ý bất cứ lúc nào; việc rút lại không ảnh hưởng đến xử lý đã thực hiện trước đó.",
    ] },
    { h: "5. Nơi lưu trữ và bên tham gia xử lý", p: [
      "Dữ liệu được lưu trên [nhà cung cấp hosting/cơ sở dữ liệu, quốc gia đặt máy chủ].",
      "Thông báo nội bộ có thể được gửi qua [dịch vụ email]. Nếu máy chủ ở ngoài Việt Nam, chúng tôi sẽ thực hiện thủ tục chuyển dữ liệu xuyên biên giới theo quy định.",
    ] },
    { h: "6. Thời gian lưu trữ", p: [
      "Chúng tôi lưu dữ liệu liên hệ tối đa [12 tháng — đề xuất] kể từ lần trao đổi cuối nếu không phát sinh hợp đồng, sau đó xoá. Nếu phát sinh hợp đồng, dữ liệu được lưu theo thời hạn của hợp đồng và quy định về lưu trữ chứng từ.",
    ] },
    { h: "7. Quyền của bạn", p: [
      "Bạn có quyền: được biết, xem, chỉnh sửa, yêu cầu cung cấp, yêu cầu xoá dữ liệu; rút lại sự đồng ý; hạn chế hoặc phản đối việc xử lý; khiếu nại theo quy định pháp luật.",
      "Gửi yêu cầu qua phuckhanhdigital@gmail.com hoặc Zalo 0886 684 778. Chúng tôi phản hồi và xử lý trong thời hạn pháp luật quy định.",
    ] },
    { h: "8. Bảo vệ dữ liệu", p: [
      "Kết nối được mã hoá HTTPS; chỉ người phụ trách tư vấn được truy cập; nhật ký hệ thống không ghi số điện thoại hay nội dung bạn gửi.",
      "Nếu xảy ra sự cố lộ lọt dữ liệu, chúng tôi sẽ thông báo cho cơ quan có thẩm quyền và người bị ảnh hưởng theo quy định.",
    ] },
    { h: "9. Thay đổi chính sách", p: ["Khi chính sách thay đổi, ngày cập nhật ở đầu trang sẽ được sửa. Thay đổi quan trọng về mục đích xử lý sẽ cần sự đồng ý mới."] },
  ],
};

export const privacyEn: PrivacyDoc = {
  title: "Privacy policy",
  updated: "Draft, 17 December 2026",
  draftNote: "Draft, not yet in effect. Items in square brackets must be completed and approved.",
  sections: [
    { h: "1. Data controller", p: [
      "Phuc Khanh Digital — [legal entity name], [address], [tax/business registration number].",
      "Personal data contact: phuckhanhdigital@gmail.com, phone/Zalo +84 886 684 778.",
    ] },
    { h: "2. Data we collect", p: [
      "When you submit the form on this page: name (optional), phone number, website or Facebook page link (optional), service of interest, your message, page language, and the time you gave consent.",
      "Minimal technical data to prevent spam: your IP address, used temporarily for rate limiting and not stored with your contact record.",
      "We do not collect sensitive personal data. Please don't include sensitive information in your message.",
    ] },
    { h: "3. Purposes", p: [
      "To contact you with advice and a quote for the service you asked about.",
      "To keep a record of that conversation for your request.",
      "We do not sell or rent your data, and we don't use it for advertising without separate consent.",
    ] },
    { h: "4. Legal basis", p: [
      "Your consent, given by ticking the consent box before submitting. You can withdraw it at any time; this doesn't affect processing done before withdrawal.",
    ] },
    { h: "5. Storage and processors", p: [
      "Data is stored with [hosting/database provider, server country].",
      "Internal notifications may be sent via [email service]. If servers are outside Vietnam, we will complete the cross-border transfer procedures required by law.",
    ] },
    { h: "6. Retention", p: [
      "We keep contact data for up to [12 months — proposed] after our last exchange if no contract follows, then delete it. If a contract follows, data is kept for the contract term and as required for record-keeping.",
    ] },
    { h: "7. Your rights", p: [
      "You have the right to be informed, to access, correct, obtain and request deletion of your data; to withdraw consent; to restrict or object to processing; and to complain as provided by law.",
      "Send requests to phuckhanhdigital@gmail.com or Zalo +84 886 684 778. We respond within the time limits set by law.",
    ] },
    { h: "8. Security", p: [
      "Connections are encrypted with HTTPS; only staff handling enquiries can access the data; system logs do not record your phone number or message.",
      "If a data breach occurs, we will notify the competent authority and affected people as required by law.",
    ] },
    { h: "9. Changes", p: ["When this policy changes, the date at the top will be updated. Material changes to purposes will require new consent."] },
  ],
};
