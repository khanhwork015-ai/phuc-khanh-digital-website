import type { WebDesignDictionary } from "./types";

export const viDictionary: WebDesignDictionary = {
  locale: "vi",
  otherLocale: "en",
  otherLocaleLabel: "EN",
  otherLocalePath: "/en/web-design",
  canonicalPath: "/thiet-ke-website",
  meta: {
    title: "Thiết kế Website doanh nghiệp & Landing Page | Phúc Khánh Digital",
    description:
      "Phúc Khánh Digital tại Cà Mau thiết kế website doanh nghiệp, landing page và catalog rõ cấu trúc, nhanh trên di động và tối ưu chuyển đổi qua Zalo hoặc form."
  },
  header: {
    homeLabel: "Phúc Khánh Digital, về đầu trang",
    nav: [
      { label: "Vấn đề", href: "#van-de" },
      { label: "So sánh", href: "#kiem-tra-bo-cuc" },
      { label: "Dịch vụ", href: "#dich-vu" },
      { label: "Đầu ra", href: "#dau-ra" },
      { label: "Quy trình", href: "#quy-trinh" },
      { label: "FAQ", href: "#hoi-dap" }
    ],
    themeDarkLabel: "Giao diện tối",
    themeLightLabel: "Giao diện sáng",
    themeToggleAria: "Chuyển đổi chế độ sáng và tối",
    ctaLabel: "Nhận tư vấn",
    menuOpenAria: "Mở menu điều hướng",
    menuCloseAria: "Đóng menu điều hướng"
  },
  hero: {
    h1: "Website giúp khách hiểu bạn làm gì, và biết cách liên hệ.",
    subhead:
      "Chúng tôi thiết kế website giúp khách hiểu ngay dịch vụ của bạn và liên hệ trực tiếp qua Zalo hoặc form.",
    primaryCta: "Gửi link nhận góp ý qua Zalo",
    secondaryCta: "Xem những gì bạn nhận được",
    stageControlsAria: "Chọn lớp cấu trúc website minh họa",
    layers: [
      {
        key: "structure",
        label: "Cấu trúc nội dung",
        title: "Phân tầng thông tin trong 5 giây đầu",
        description:
          "Tiêu đề nêu rõ giá trị, nhóm dịch vụ được sắp theo thứ tự ra quyết định của khách hàng."
      },
      {
        key: "conversion",
        label: "Luồng chuyển đổi",
        title: "Một hành động nổi bật ở mỗi điểm dừng",
        description:
          "Nút Zalo và biểu mẫu brief tách bạch, giữ nguyên dữ liệu nhập và xác nhận rõ ràng trước khi gửi."
      },
      {
        key: "mobile",
        label: "Hiển thị di động",
        title: "Đọc mượt và bấm chính xác trên điện thoại",
        description:
          "Không tràn ngang, vùng chạm tối thiểu 44px, nút nổi tự ẩn khi khách đang nhập biểu mẫu."
      }
    ],
    disclaimer: "Minh họa thiết kế, không phải dự án khách hàng"
  },
  problem: {
    heading: "Vì sao nhiều website làm xong nhưng không mang về khách hỏi?",
    intro:
      "Phần lớn website thất bại không nằm ở thiếu hiệu ứng, mà ở việc khách truy cập không tìm thấy câu trả lời họ cần trong vài giây đầu.",
    beforeLabel: "Cách viết chung chung thường gặp",
    afterLabel: "Cách tổ chức rõ ý tại PKD",
    items: [
      {
        title: "Khách vào trang không hiểu bạn bán gì",
        symptom:
          "Trang mở đầu dùng khẩu hiệu trừu tượng, nhồi nhiều ảnh lớn nhưng không nói rõ sản phẩm, đối tượng phục vụ và khu vực hoạt động.",
        beforeSnippet: "Giải pháp chuyển đổi số toàn diện, nâng tầm thương hiệu đẳng cấp.",
        afterSnippet:
          "Thiết kế website giới thiệu công ty xây dựng tại Cà Mau, báo giá theo hạng mục công trình."
      },
      {
        title: "Có hứng thú nhưng không tìm thấy chỗ liên hệ",
        symptom:
          "Nút gọi hoặc Zalo nằm khuất dưới chân trang, biểu mẫu mở sang trình gửi mail trên máy hoặc không báo đã nhận thông tin.",
        beforeSnippet: "Liên hệ để biết thêm chi tiết (mở ứng dụng mail mặc định).",
        afterSnippet:
          "Nút nhắn Zalo trực tiếp kèm form 4 trường có xác nhận lưu hồ sơ trên máy chủ."
      },
      {
        title: "Thiếu căn cứ để khách tin trước khi nhắn tin",
        symptom:
          "Dùng ảnh mẫu chung chung hoặc những con số tự phong khiến khách am hiểu nhận ra ngay sự thiếu nhất quán.",
        beforeSnippet: "Hơn 1000+ đối tác tin tưởng, cam kết lên top 1 tìm kiếm.",
        afterSnippet:
          "Công khai quy trình 4 bước kiểm tra, phạm vi bàn giao cụ thể và địa chỉ làm việc thật."
      }
    ]
  },
  audit: {
    heading: "Thử chuyển đổi bố cục: trước và sau khi sắp xếp lại",
    intro:
      "Cùng một nội dung giới thiệu dịch vụ, việc đặt đúng thứ tự thông tin giúp khách đọc hết và bấm liên hệ mà không phải tự dò tìm.",
    tablistAria: "Chuyển trạng thái so sánh bố cục Trước và Sau",
    demoDomain: "minh-hoa.phuckhanh.digital",
    before: {
      id: "before",
      tabLabel: "Trước khi sắp xếp",
      headline: "Chào mừng đến với công ty của chúng tôi",
      subcopy:
        "Chúng tôi tự hào mang đến dịch vụ uy tín, chất lượng hàng đầu với nhiều năm kinh nghiệm phục vụ quý khách.",
      ctaText: "Tìm hiểu thêm",
      navItems: ["Trang chủ", "Tin tức", "Tuyển dụng", "Thư viện", "Khác"],
      proofText: "Nhiều khách hàng hài lòng trên toàn quốc",
      notes: [
        "Tiêu đề chào mừng chiếm chỗ nhưng không nêu ngành nghề hay lợi ích.",
        "Menu dàn trải 5 mục ít liên quan khiến khách phân tán sự chú ý.",
        "Nút bấm mơ hồ, không dẫn tới kênh trao đổi cụ thể."
      ]
    },
    after: {
      id: "after",
      tabLabel: "Sau khi tái cấu trúc",
      headline: "Thi công nội thất văn phòng trọn gói tại Cà Mau",
      subcopy:
        "Khảo sát mặt bằng thực tế, lên bản vẽ 3D và báo giá chi tiết từng hạng mục trước khi ký.",
      ctaText: "Gửi mặt bằng nhận báo giá qua Zalo",
      navItems: ["Hạng mục", "Quy trình", "Bàn giao", "Liên hệ"],
      proofText: "Minh bạch vật liệu, nghiệm thu từng giai đoạn, bảo hành theo hợp đồng",
      notes: [
        "Tiêu đề trả lời ngay làm gì và ở đâu chỉ trong 1 câu ngắn.",
        "Menu rút gọn còn đúng 4 điểm neo phục vụ hành trình ra quyết định.",
        "CTA gắn hành động cụ thể kèm cam kết kiểm chứng được."
      ]
    },
    disclaimer: "Mô phỏng minh họa cấu trúc, không phải hệ thống quét URL tự động.",
    afterCta: "Gửi link trang hiện tại để chúng tôi góp ý"
  },
  services: {
    heading: "Ba nhóm website phù hợp với từng giai đoạn kinh doanh",
    intro:
      "Mỗi doanh nghiệp cần một cấu trúc trang khác nhau. Chúng tôi tách rõ phạm vi thực hiện và những phần không mặc định gộp vào báo giá.",
    tablistAria: "Chọn nhóm dịch vụ website",
    bestForLabel: "Phù hợp với",
    includedLabel: "Phạm vi triển khai tiêu chuẩn",
    excludedLabel: "Không mặc định bao gồm (trao đổi riêng nếu cần)",
    items: [
      {
        key: "business",
        tabLabel: "Website doanh nghiệp",
        title: "Website giới thiệu doanh nghiệp & dịch vụ",
        bestFor:
          "Công ty, phòng khám, xưởng dịch vụ hoặc văn phòng cần bộ mặt tin cậy để khách hàng và đối tác kiểm chứng trước khi làm việc.",
        included: [
          "Trang chủ định vị rõ năng lực, dịch vụ cốt lõi và điểm liên hệ",
          "Trang giới thiệu đội ngũ, quy trình làm việc và hồ sơ năng lực",
          "Trang liên hệ đa kênh (Zalo, điện thoại, biểu mẫu lưu hồ sơ)",
          "Tối ưu hiển thị điện thoại, máy tính bảng và máy tính bàn"
        ],
        excluded: [
          "Hệ thống quản lý khách hàng CRM hoặc phần mềm nội bộ",
          "Chức năng đăng nhập thành viên và phân quyền phức tạp"
        ],
        ctaLabel: "Chọn gói Website doanh nghiệp"
      },
      {
        key: "landing",
        tabLabel: "Landing page dịch vụ",
        title: "Landing page tập trung chuyển đổi cho một dịch vụ hoặc chiến dịch",
        bestFor:
          "Đơn vị đang chạy quảng cáo, ra mắt gói dịch vụ chủ lực hoặc cần một trang đích giải thích sâu và thu lead nhanh.",
        included: [
          "Cấu trúc kể chuyện 10 phần dẫn từ vấn đề đến hành động liên hệ",
          "Tương tác minh họa giúp khách hiểu rõ đầu ra của dịch vụ",
          "Form nhận brief có xác thực số điện thoại và chống gửi trùng",
          "Gắn đo lường sự kiện hành vi không thu thập dữ liệu nhạy cảm"
        ],
        excluded: [
          "Hệ thống viết blog tin tức đa chuyên mục phức tạp",
          "Quản lý đơn hàng hoặc thanh toán trực tuyến"
        ],
        ctaLabel: "Chọn gói Landing page"
      },
      {
        key: "catalog",
        tabLabel: "Website sản phẩm / Catalog",
        title: "Website trưng bày danh mục sản phẩm & nhận yêu cầu báo giá",
        bestFor:
          "Cửa hàng, showroom vật liệu, đại lý thiết bị cần khách xem thông số theo phân loại rồi nhắn hỏi mua qua Zalo.",
        included: [
          "Danh mục phân loại sản phẩm rõ ràng theo nhóm nhu cầu",
          "Trang chi tiết sản phẩm kèm thông số và nút hỏi báo giá nhanh",
          "Bộ lọc cơ bản giúp tìm đúng mẫu trên điện thoại",
          "Hướng dẫn đội ngũ cửa hàng tự cập nhật thông tin sản phẩm"
        ],
        excluded: [
          "Giỏ hàng, cổng thanh toán trực tuyến và đồng bộ vận chuyển",
          "Quản lý tồn kho đa chi nhánh theo thời gian thực"
        ],
        ctaLabel: "Chọn gói Website Catalog"
      }
    ]
  },
  deliverables: {
    heading: "Những gì bạn cầm trên tay khi bàn giao",
    intro:
      "Thay vì lời hứa chung chung, mọi dự án đều được nghiệm thu dựa trên 4 nhóm đầu ra cụ thể dưới đây.",
    items: [
      {
        kind: "sitemap",
        title: "Cấu trúc nội dung & Sitemap rõ ràng",
        description:
          "Sơ đồ trang và bố cục từng khối nội dung được duyệt bằng tiếng Việt trước khi lập trình, tránh sửa đi sửa lại tốn thời gian."
      },
      {
        kind: "responsive",
        title: "Giao diện chuẩn Desktop & Mobile",
        description:
          "Thiết kế theo bộ nhận diện của bạn, kiểm tra trực tiếp trên màn hình 390px, 768px và 1440px, đảm bảo chữ dễ đọc và không vỡ khung."
      },
      {
        kind: "leadflow",
        title: "Điểm liên hệ & Luồng thu Lead thật",
        description:
          "Nút Zalo đúng đích kết hợp form lưu trữ trên máy chủ, chống bấm lặp, kiểm tra số điện thoại hợp lệ và giữ dữ liệu khi mất mạng."
      },
      {
        kind: "handover",
        title: "Tài liệu hướng dẫn sử dụng & Bàn giao",
        description:
          "Hướng dẫn cách kiểm tra yêu cầu khách gửi, cập nhật nội dung cơ bản và quy định rõ phạm vi mã nguồn, tên miền, hosting theo thỏa thuận."
      }
    ],
    ownershipNote:
      "Lưu ý minh bạch: Chi phí tên miền, hosting và gói bảo trì mở rộng sau bàn giao được liệt kê thành mục riêng trong báo giá để bạn chủ động sở hữu.",
    ctaLabel: "Gửi brief để xác định phạm vi"
  },
  process: {
    heading: "Quy trình 4 bước giúp bạn kiểm soát tiến độ và chi phí",
    intro:
      "Bạn chỉ cần duyệt đúng những điểm mốc quan trọng. Mọi phát sinh ngoài phạm vi ban đầu đều được thống nhất bằng văn bản trước khi làm.",
    checkpointLabel: "Điểm bạn duyệt",
    steps: [
      {
        step: 1,
        title: "Gửi link tham khảo hoặc điền brief ngắn",
        description:
          "Bạn gửi link website, fanpage hiện có hoặc vài dòng mô tả ngành nghề qua Zalo hoặc biểu mẫu bên dưới.",
        checkpoint: "Xác nhận mục tiêu trang và nhóm khách chính"
      },
      {
        step: 2,
        title: "Thống nhất phạm vi, cấu trúc và báo giá",
        description:
          "Chúng tôi gửi đề xuất sơ đồ trang, danh sách hạng mục có và không bao gồm cùng mức chi phí tương ứng.",
        checkpoint: "Chốt phạm vi triển khai và điều khoản bàn giao"
      },
      {
        step: 3,
        title: "Duyệt thiết kế giao diện rồi mới lập trình",
        description:
          "Hoàn thiện khung nội dung và bản thiết kế trên máy tính lẫn điện thoại để bạn kiểm tra trước khi dựng code chính thức.",
        checkpoint: "Duyệt bản thiết kế và nội dung hiển thị"
      },
      {
        step: 4,
        title: "Kiểm thử toàn diện, bàn giao và hướng dẫn",
        description:
          "Kiểm tra tốc độ tải, luồng gửi form, hiển thị trên nhiều thiết bị rồi bàn giao quyền quản trị và tài liệu vận hành.",
        checkpoint: "Nghiệm thu bản chạy thực tế trước khi công bố"
      }
    ],
    policyNote:
      "Nếu bạn bổ sung tính năng mới trong quá trình làm, chúng tôi luôn báo phần chênh lệch thời gian và chi phí trước khi thực hiện."
  },
  trust: {
    heading: "Cách Phúc Khánh Digital làm việc tại Cà Mau và từ xa",
    intro:
      "Chúng tôi chọn làm việc thực chất với thông số kiểm chứng được, không dùng đánh giá giả lập hay lời cam kết vượt quá quyền kiểm soát.",
    locationLabel: "Văn phòng làm việc",
    address: "177 Ngô Quyền, Phường An Xuyên, TP. Cà Mau",
    pillars: [
      {
        title: "Không bịa số liệu hay dự án mẫu",
        description:
          "Mọi bản demo trên trang này đều ghi rõ là minh họa thiết kế. Hồ sơ dự án thực tế chỉ được công bố khi có sự đồng ý của khách hàng sở hữu."
      },
      {
        title: "Kiểm tra chéo 4 lớp trước khi bàn giao",
        description:
          "Mỗi trang đều qua rà soát về độ rõ thông điệp, khả năng dùng bằng bàn phím, độ tương phản màu sắc, và kiểm thử luồng lưu form."
      },
      {
        title: "Tôn trọng quyền kiểm soát của chủ doanh nghiệp",
        description:
          "Tài khoản tên miền, máy chủ và dữ liệu liên hệ của khách hàng thuộc quyền quản lý của bạn theo đúng thỏa thuận ban đầu."
      }
    ]
  },
  faq: {
    heading: "Câu hỏi thường gặp trước khi bắt đầu",
    intro:
      "Những thắc mắc phổ biến về chi phí, nội dung và hỗ trợ kỹ thuật để bạn cân nhắc kỹ trước khi liên hệ.",
    items: [
      {
        question: "Chi phí làm một website được tính như thế nào?",
        answer:
          "Chi phí phụ thuộc vào số lượng trang, mức độ tùy biến giao diện, nhu cầu song ngữ và tích hợp lưu trữ form. Sau khi nghe nhu cầu 15 phút, chúng tôi gửi bảng phạm vi và giá cố định cho từng hạng mục, không phát sinh ngầm."
      },
      {
        question: "Nếu cửa hàng chưa có sẵn chữ viết và ảnh đẹp thì sao?",
        answer:
          "Chúng tôi hỗ trợ phỏng vấn ngắn để sắp xếp lại khung nội dung rõ ràng bằng tiếng Việt tự nhiên. Với hình ảnh, bạn có thể gửi ảnh chụp thật tại cửa hàng hoặc chọn gói hỗ trợ quay chụp nếu ở khu vực Cà Mau."
      },
      {
        question: "Website có tự động tương thích trên điện thoại không?",
        answer:
          "Có. Toàn bộ giao diện được thiết kế ưu tiên màn hình di động ngay từ đầu, kiểm tra trên các kích thước phổ biến để chữ đủ lớn, nút dễ bấm và không bị cuộn ngang."
      },
      {
        question: "Làm website xong có bảo đảm lên top Google ngay không?",
        answer:
          "Không ai có thể cam kết thứ hạng cố định trên Google một cách trung thực. Chúng tôi đảm bảo nền tảng SEO kỹ thuật chuẩn mực: thẻ tiêu đề, mô tả, cấu trúc heading hợp lý, tốc độ tải nhanh và sơ đồ trang sạch để hỗ trợ quá trình tìm kiếm."
      },
      {
        question: "Sau khi bàn giao, việc bảo hành và chỉnh sửa thực hiện thế nào?",
        answer:
          "Chúng tôi hỗ trợ sửa lỗi kỹ thuật phát sinh trong thời gian bảo hành ghi trên thỏa thuận, đồng thời bàn giao hướng dẫn để bạn hoặc nhân viên tự cập nhật chữ, ảnh và sản phẩm mới."
      }
    ]
  },
  contact: {
    heading: "Trao đổi 15 phút để biết website của bạn cần làm gì trước",
    intro:
      "Bạn có thể nhắn thẳng qua Zalo hoặc gửi thông tin ngắn gọn bên cạnh. Chúng tôi xem trước tình trạng hiện tại rồi phản hồi cụ thể.",
    directHeading: "Kênh trao đổi trực tiếp",
    zaloCta: "Nhắn Zalo 0886 684 778",
    phoneLabel: "Gọi điện thoại",
    emailLabel: "Gửi email",
    responseNote:
      "Làm việc trực tiếp tại TP. Cà Mau và hỗ trợ từ xa toàn quốc qua Zalo hoặc cuộc gọi video.",
    form: {
      nameLabel: "Họ và tên (tùy chọn)",
      namePlaceholder: "Ví dụ: Nguyễn Minh Tuấn",
      phoneLabel: "Số điện thoại hoặc Zalo",
      phonePlaceholder: "Ví dụ: 0886 684 778",
      websiteLabel: "Link website hoặc Fanpage hiện có (tùy chọn)",
      websitePlaceholder: "https://...",
      serviceLabel: "Nhu cầu bạn đang quan tâm",
      serviceOptions: {
        business: "Website doanh nghiệp",
        landing: "Landing page dịch vụ",
        catalog: "Website sản phẩm / Catalog",
        unsure: "Chưa chắc, cần tư vấn chọn loại phù hợp"
      },
      messageLabel: "Ghi chú thêm về ngành nghề hoặc mục tiêu (tùy chọn)",
      messagePlaceholder: "Mô tả ngắn sản phẩm của bạn hoặc điều bạn muốn cải thiện...",
      consentPrefix: "Tôi đồng ý để Phúc Khánh Digital sử dụng thông tin trên nhằm liên hệ tư vấn theo ",
      consentLinkText: "Chính sách bảo mật dữ liệu",
      consentSuffix: ".",
      submitButton: "Xem lại và gửi yêu cầu",
      submittingButton: "Đang xử lý...",
      requiredHint: "Trường bắt buộc có dấu *",
      errors: {
        phoneRequired: "Vui lòng nhập số điện thoại hoặc Zalo để chúng tôi liên hệ lại.",
        phoneInvalid: "Số điện thoại Việt Nam chưa đúng định dạng (ví dụ 0886 684 778 hoặc +84886684778).",
        websiteInvalid: "Đường dẫn cần bắt đầu bằng http:// hoặc https://.",
        consentRequired: "Vui lòng đánh dấu đồng ý trước khi gửi yêu cầu.",
        rateLimited: "Bạn đã gửi quá nhiều yêu cầu trong thời gian ngắn. Vui lòng thử lại sau ít phút hoặc nhắn Zalo trực tiếp.",
        serverError: "Hệ thống đang bận lưu hồ sơ. Thông tin của bạn vẫn được giữ nguyên, hãy bấm thử lại hoặc nhắn Zalo.",
        networkError: "Không thể kết nối máy chủ. Thông tin đã nhập vẫn còn nguyên để bạn gửi lại."
      },
      success: {
        title: "Đã tiếp nhận yêu cầu tư vấn",
        description:
          "Hồ sơ của bạn đã được lưu an toàn trên hệ thống. Chúng tôi sẽ xem qua trước rồi liên hệ qua số điện thoại hoặc Zalo bạn đã cung cấp.",
        leadIdLabel: "Mã tiếp nhận",
        newRequestButton: "Gửi một yêu cầu khác"
      },
      confirmDialog: {
        title: "Xác nhận gửi thông tin tư vấn",
        description:
          "Vui lòng kiểm tra lại nội dung bên dưới trước khi hệ thống lưu hồ sơ và chuyển đến đội ngũ tư vấn.",
        nameLabel: "Họ và tên",
        emptyValue: "Không cung cấp",
        phoneLabel: "Số điện thoại / Zalo",
        websiteLabel: "Link tham khảo",
        serviceLabel: "Nhu cầu",
        messageLabel: "Ghi chú",
        cancelButton: "Quay lại chỉnh sửa",
        closeAria: "Đóng hộp thoại xác nhận",
        confirmButton: "Xác nhận gửi yêu cầu",
        sendingButton: "Đang gửi..."
      }
    }
  },
  footer: {
    tagline:
      "Thiết kế website rõ cấu trúc, ưu tiên trải nghiệm di động và khả năng chuyển đổi khách hàng thực tế cho doanh nghiệp.",
    navHeading: "Nội dung trang",
    contactHeading: "Liên hệ",
    legalHeading: "Quy định & Ngôn ngữ",
    privacyLink: "Chính sách bảo mật",
    copyright: "© 2027 Phúc Khánh Digital. TP. Cà Mau.",
    floatingZalo: "Chat Zalo"
  },
  privacyPage: {
    title: "Chính sách bảo mật dữ liệu liên hệ | Phúc Khánh Digital",
    heading: "Chính sách bảo mật dữ liệu liên hệ",
    updatedAt: "Cập nhật lần cuối: 18/12/2026",
    backLink: "Quay lại trang Thiết kế Website",
    sections: [
      {
        title: "1. Dữ liệu chúng tôi thu thập",
        body: "Khi bạn gửi biểu mẫu tư vấn, hệ thống chỉ lưu trữ họ tên (nếu có), số điện thoại hoặc Zalo, đường dẫn tham khảo, nhu cầu dịch vụ, ghi chú và thời điểm bạn đánh dấu đồng ý."
      },
      {
        title: "2. Mục đích sử dụng",
        body: "Thông tin chỉ được dùng để chuyên viên Phúc Khánh Digital liên hệ trao đổi về nhu cầu thiết kế website của bạn. Chúng tôi không bán, chia sẻ hoặc dùng số điện thoại của bạn cho bên thứ ba."
      },
      {
        title: "3. Quyền yêu cầu chỉnh sửa hoặc xóa dữ liệu",
        body: "Bất kỳ lúc nào bạn muốn xóa hoặc cập nhật thông tin đã gửi, vui lòng nhắn Zalo 0886 684 778 hoặc gửi email tới phuckhanhdigital@gmail.com để được xử lý."
      }
    ]
  }
};
