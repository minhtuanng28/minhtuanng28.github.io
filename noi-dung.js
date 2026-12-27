/* ============================================================
   NỘI DUNG PORTFOLIO MINH TUẤN
   ------------------------------------------------------------
   Đây là file DUY NHẤT bạn cần sửa để đổi chữ, thêm / bớt / thay ảnh.
   Đọc file "huong-dan.html" (cùng thư mục) trước khi sửa.

   QUY TẮC VÀNG (sai 1 trong 3 điều này là trang bị lỗi):
   1. Chữ luôn nằm trong cặp ngoặc kép:   "như thế này"
   2. Giữa các mục luôn có dấu phẩy ở cuối:  "mục 1", "mục 2",
   3. Mở ngoặc nào thì đóng ngoặc đó:  [ ... ]   { ... }

   Tên ảnh: viết thường, không dấu, không khoảng trắng,
   ví dụ  "anh-moi-2027.webp". Ảnh phải nằm trong thư mục img/
   Dòng bắt đầu bằng // là ghi chú, trang web bỏ qua.
   ============================================================ */

window.ND = {

  /* ---------- 1. THÔNG TIN CHUNG ---------- */
  thongTin: {
    dongGioiThieu: "Digital Marketing · Performance · Bất động sản",   // dòng nhỏ trên tên ở đầu trang
    moTaNgan: "Marketing bất động sản bằng quảng cáo, số liệu và những hệ thống tự xây.",
    zalo: "0961550401",                                               // chỉ số, không dấu cách
    email: "work.minhtuanng@gmail.com",
    facebook: "https://www.facebook.com/minh.tuan.631491",
    cauTrich: "Có ra cọc đc 2 deal từ MKT là hơn team khác rồi.",       // câu trích ở cuối mục Phản hồi
    nguonCauTrich: "Tin nhắn trong nhóm đội sale"
  },

  /* ---------- 2. BA CON SỐ LỚN (ô thứ 4 "tỷ tiền hàng" tự cộng từ mục 8) ---------- */
  soLieu: [
    { so: 30,    moTa: "phút mỗi sáng để nắm hết số liệu" },
    { so: 200,   moTa: "sale trong hệ thống quảng cáo" },
    { so: 34928, moTa: "khách tự đẩy lên CRM công ty" },
  ],

  /* ---------- 3. KHOẢNH KHẮC: 2 hàng ảnh chạy ----------
     Mỗi dòng: [ "tên-ảnh", "chú thích" ]   (chú thích để "" nếu không cần) */
  khoanhKhacHangTren: [
    ["p-landmark.webp", "Sài Gòn từ trên cao"],
    ["w-team.webp", "Year End Party 2025"],
    ["p-library.webp", "Góc đọc"],
    ["p-tianmen.webp", "Thiên Môn Sơn"],
    ["w-gallery.webp", "Sales Gallery"],
    ["p-night.webp", "Đêm Sài Gòn"],
    ["p-tet.webp", "Tết Bính Ngọ"],
    ["p-fenghuang.webp", "Phượng Hoàng cổ trấn"],
    ["p-window.webp", "Văn phòng"],
  ],
  khoanhKhacHangDuoi: [
    ["w-award.webp", "Vinh danh phòng Marketing"],
    ["p-spotlight.webp", "The Spotlight"],
    ["w-flower.webp", "Bàn giao cho khách"],
    ["w-teamprize.webp", "Giải đồng đội"],
    ["p-mirror.webp", ""],
    ["w-300.webp", "Thưởng 300 triệu"],
    ["hero.webp", "Một ngày đi làm"],
    ["w-final.webp", "Chung kết FinSpark"],
  ],

  /* ---------- 4. HỆ THỐNG TÔI XÂY ----------
     nhom: "Công việc" hoặc "Bản thân"
     anh: danh sách ảnh hiện trong khung (tự chuyển lần lượt)
     phongTo: (không bắt buộc) ảnh hiện khi bấm phóng to; bỏ trống thì dùng luôn "anh"
     nhanNoi: 2 nhãn nổi trên ảnh
     link: (không bắt buộc) đường link mở ra khi bấm nút vàng, vd fanpage
     chuLink: (không bắt buộc) chữ trên nút, mặc định "Xem thực tế" */
  heThong: [
    { nhom: "Công việc", ten: "Ads Command Center",
      moTa: "Mọi tài khoản quảng cáo Meta trên một màn hình: chi tiêu, tin nhắn, chi phí mỗi tin theo từng dự án và chiến dịch. Tự cảnh báo tài khoản lỗi và chiến dịch kém.",
      ketQua: "Thay cả buổi gom số bằng 30 phút mỗi sáng",
      congNghe: ["Meta Marketing API", "Apps Script", "Google Sheet", "Claude"],
      nhanNoi: ["Chi phí / mess theo dự án", "Cảnh báo TKQC lỗi"],
      anh: ["app-ads-1.webp", "app-ads-2.webp"] },

    { nhom: "Công việc", ten: "CRM Fanpage và cầu nối Getfly",
      moTa: "Khách để lại số trong inbox fanpage tự vào CRM sau mỗi 15 phút, sale gọi và cập nhật trên app. Khách mới được đẩy thẳng lên Getfly của công ty, chia đúng sale phụ trách dự án.",
      ketQua: "34.928 khách đã tự đẩy lên Getfly",
      congNghe: ["Meta Graph API", "Getfly API", "Apps Script"],
      nhanNoi: ["Quét inbox mỗi 15 phút", "Tự chia sale theo dự án"],
      anh: ["app-crm-1.webp", "app-crm-2.webp", "app-crm-4.webp", "app-crm-3.webp"] },

    { nhom: "Công việc", ten: "Bản đồ 3D bán hàng King Park",
      moTa: "Cả khu đô thị dựng thành sa bàn 3D trên web. Sale xoay, phóng to, bấm vào từng phố để xem ảnh 360, tra mã căn, giỏ hàng và tài liệu ngay trên điện thoại. Có bản tiếng Trung cho sale nước ngoài.",
      ketQua: "Một đường link thay cho cả bộ sa bàn và tài liệu",
      congNghe: ["Bản đồ 3D", "Ảnh 360", "OpenStreetMap", "Claude"],
      nhanNoi: ["Ảnh 360 từng khu phố", "Tra mã căn"],
      anh: ["app-map-1.webp", "app-map-2.webp"],
      phongTo: ["app-map-p1.webp", "app-map-p2.webp"] },

    { nhom: "Công việc", ten: "PropRadar theo dõi thị trường",
      moTa: "Gõ tên một dự án là thấy có bao nhiêu mẫu quảng cáo đang chạy trên Meta, mức tìm kiếm trên Google theo ngày và theo tỉnh, từ khoá liên quan. Dùng trước khi viết content và chia ngân sách.",
      ketQua: "Nhìn thị trường của một dự án trên một màn hình",
      congNghe: ["Meta Ads Library", "Google Trends", "Apps Script", "ChatGPT", "Claude"],
      nhanNoi: ["Đếm quảng cáo đối thủ", "Quan tâm theo tỉnh"],
      anh: ["app-radar-1.webp", "app-radar-2.webp"],
      phongTo: ["app-radar-p1.webp", "app-radar-p2.webp"] },

    { nhom: "Công việc", ten: "Workflow AI Agent đăng bài",
      moTa: "Mỗi ngày agent tự tìm tin Marketing và bất động sản đáng đọc, Gemini viết lại thành bài kèm caption, hashtag. Bài viết và video AI cùng đổ về bàn duyệt trong Học viện, Tuấn duyệt một chạm là tự lên lịch cho fanpage, YouTube và TikTok.",
      ketQua: "2 bài mỗi ngày, chỉ cần bấm duyệt",
      congNghe: ["Gemini API", "Meta Pages API", "Apps Script"],
      nhanNoi: ["Gemini viết bài", "Duyệt một chạm"],
      anh: ["app-agent-2.webp", "app-agent-1.webp"],
      link: "https://www.facebook.com/profile.php?id=61558148467020", chuLink: "Xem fanpage đang chạy" },

    { nhom: "Công việc", ten: "Tool AI làm video cá nhân hoá",
      moTa: "Dán link một bài báo, AI tự đọc bài, chọn ảnh, viết kịch bản, kiểm lại số liệu rồi đọc bằng giọng nhân bản của chính Tuấn. Video 9:16 ra kèm phụ đề karaoke, biểu đồ, nhạc nền, logo và outro Mintun, xong là về bàn duyệt để đăng.",
      ketQua: "Từ một link báo ra video mang giọng của Tuấn",
      congNghe: ["Gemini API", "ElevenLabs", "Claude", "GitHub Pages"],
      nhanNoi: ["Nhân bản giọng của tôi", "Tự kiểm số liệu"],
      anh: ["app-video-1.webp", "app-video-2.webp", "app-video-3.webp", "app-video-4.webp"],
      phongTo: ["app-video-1.webp", "app-video-2.webp", "app-video-3.webp", "app-video-p4.webp"],
      link: "https://www.facebook.com/profile.php?id=61558148467020", chuLink: "Xem video trên fanpage" },

    { nhom: "Bản thân", ten: "Học viện Marketing Engineering",
      moTa: "Một thế giới 3D gom mọi lớp học, công cụ và lịch làm việc: lớp AI agent, dữ liệu, bàn duyệt bài, quầy CRM, quầy tài chính, quầy sức khoẻ và đồng hồ Pomodoro.",
      ketQua: "Mọi công cụ mở ra từ một căn phòng",
      congNghe: ["Claude", "GitHub Pages", "Apps Script"],
      nhanNoi: ["Lớp học kiểu Coursera", "Pomodoro"],
      anh: ["app-hv-2.webp", "app-hv-1.webp", "app-hv-3.webp"] },

    { nhom: "Bản thân", ten: "Bàn Mintun",
      moTa: "Màn hình mở cả ngày: việc hôm nay, ghi chú, bài đã đăng trên từng kênh, tiền quảng cáo, lỗi hệ thống và gợi ý nên làm gì tiếp. Mở mọi web Tuấn tự làm từ một chỗ, cài thẳng ra máy tính và điện thoại.",
      ketQua: "30 web và công cụ gom về một bàn làm việc",
      congNghe: ["Claude", "Apps Script", "GitHub Pages", "Đăng nhập Google"],
      nhanNoi: ["Gợi ý việc nên làm", "Số liệu mỗi ngày"],
      anh: ["app-ban-1.webp", "app-ban-2.webp"] },

    { nhom: "Bản thân", ten: "Nhịp sống 2027 và Tủ kiến thức",
      moTa: "Nhịp sống sắp lịch, thói quen, giấc ngủ và bánh xe cuộc sống cho cả năm: gõ việc vào một ô là tự xếp giờ. Tủ kiến thức có 1.300 ngăn, mỗi ngày kéo ra vài ngăn để học một điều mới.",
      ketQua: "Mỗi ngày một nhịp, mỗi ngày thêm một điều biết",
      congNghe: ["Claude", "GitHub Pages"],
      nhanNoi: ["Tự xếp lịch", "Tủ 1.300 ngăn"],
      anh: ["app-nhip-1.webp", "app-nhip-3.webp", "app-nhip-2.webp", "app-nhip-4.webp"] },

    { nhom: "Bản thân", ten: "App tiếng Trung và Business English",
      moTa: "Tự học HSK 1 đến 4 với flashcard, bài khoá, luyện gõ, nghe chép chính tả. Đi dạo Thị trấn Hán ngữ 3D để gọi món, hỏi đường, mặc cả bằng tiếng Trung. Thêm giáo trình Business English B2+ cho Marketing, Bất động sản, Tài chính.",
      ketQua: "HSK 1–4 và 288 từ Business English",
      congNghe: ["Claude", "GitHub Pages", "Đăng nhập Google"],
      nhanNoi: ["Thị trấn Hán ngữ 3D", "HSK 1–4"],
      anh: ["app-hsk-7.webp", "app-hsk-3.webp", "app-hsk-9.webp", "app-hsk-8.webp", "app-hsk-1.webp", "app-hsk-2.webp", "app-hsk-4.webp", "app-hsk-5.webp", "app-hsk-6.webp"],
      link: "https://minhtuanng28.github.io/hsk2/the-gioi/", chuLink: "Vào thử thị trấn 3D" },

    { nhom: "Bản thân", ten: "App sức khoẻ – Google Health",
      moTa: "App cài trên điện thoại, tự kéo số từ Google Health lúc 9h, 17h và 21h: giấc ngủ, HRV, nhịp tim nghỉ, SpO₂, vận động. Mỗi sáng chấm điểm sẵn sàng, gợi ý cường độ tập sau giờ làm, có Bác sĩ AI để hỏi đáp.",
      ketQua: "Tự cập nhật 3 lần mỗi ngày, không cần nhập tay",
      congNghe: ["Google Health API", "Gemini API", "Claude"],
      nhanNoi: ["Điểm sẵn sàng mỗi sáng", "Bác sĩ AI"],
      anh: ["app-health-1.webp", "app-health-2.webp"],
      phongTo: ["app-health-p1.webp", "app-health-p2.webp", "app-health-p3.webp", "app-health-p4.webp", "app-health-p5.webp", "app-health-p6.webp"] },

    { nhom: "Bản thân", ten: "Ngân hàng Mintun",
      moTa: "App tài chính cá nhân đọc trực tiếp từ Google Sheet thu chi: điểm sức khoẻ tài chính, dòng tiền theo tháng, danh mục cổ phiếu, ETF và tiền gửi. Mèo Mintun gửi lời khuyên mỗi ngày.",
      ketQua: "Sức khoẻ tài chính cập nhật real-time",
      congNghe: ["Gemini API", "Google Sheet", "Khoá 6 số"],
      nhanNoi: ["Điểm sức khoẻ tài chính", "Lời khuyên AI mỗi ngày"],
      anh: ["app-bank-1.webp", "app-bank-2.webp", "app-bank-3.webp"] },
  ],

  /* ---------- 5. ĐỐI TÁC (dải chữ chạy trong mục Hành trình) ---------- */
  doiTac: ["MIK Group", "Phú Mỹ Hưng", "TPBank", "Kiên Long Bank", "Sofitel Legend Metropole Hà Nội", "Lotte Department Store", "BVIS", "CMC", "Canifa", "Morinaga", "Vikifood", "Saymee", "Lagoon on Sand", "Hải Phát Land", "VCCorp", "Clever Ads", "Vietnam Homes Group", "MeyPearl", "Imperia Sky Park", "Rivea"],

  /* ---------- 6. HÀNH TRÌNH (xếp từ cũ đến mới) ----------
     Bên phải mỗi mốc là 1 ảnh  ->  anh: "ten-anh.webp"
     hoặc 1 ô chữ               ->  theChu: ["chữ to", "chữ nhỏ"]
     Ảnh có tên bắt đầu bằng "c-" (chứng chỉ, bảng biểu) sẽ hiện nguyên tấm, không bị cắt. */
  hanhTrinh: [
    { nam: "2019", chucDanh: "Khoa học thông tin địa không gian", noiLam: "HUS – ĐHQG Hà Nội", thoiGian: "2019 – 2023",
      moTa: "Tham gia dự án quốc gia WAMADE (hợp tác Việt Nam – Bỉ), đi thực địa Cao Bằng, Bắc Kạn, Ba Vì. Trưởng ban đối ngoại HUS Guitar Club.",
      theChu: ["HUS", "ĐHQG Hà Nội, 2019 – 2023"], nhan: ["Dự án WAMADE", "Nghiên cứu khoa học", "HUS Guitar Club"] },

    { nam: "2021", chucDanh: "Digital Marketing", noiLam: "Hải Phát Land", thoiGian: "Năm 2 đại học",
      moTa: "Công việc marketing đầu tiên, từ năm hai đại học: quảng cáo Google, Facebook, Zalo, SEO, email marketing và nội dung website.",
      theChu: ["Năm 2", "đại học đã đi làm marketing"], nhan: ["Google Ads", "Facebook Ads", "Zalo Ads", "SEO", "Email"] },

    { nam: "2021", chucDanh: "Freelancer quảng cáo bất động sản", noiLam: "Sàn và khách hàng cá nhân", thoiGian: "Song song đến nay",
      moTa: "Khoảng 50 dự án ở Hà Nội, Hạ Long, Khánh Hoà, Ninh Thuận, TP.HCM, Hậu Giang. Cao điểm 30–50 triệu ngân sách mỗi ngày, có khách đồng hành sang năm thứ 6.",
      theChu: ["50", "dự án bất động sản"], nhan: ["La Emera Hạ Long", "Chạy chuyển đổi cho sale"] },

    { nam: "2023", chucDanh: "Project Development", noiLam: "Vela Corporation", thoiGian: "02 – 06/2023",
      moTa: "Phát triển dự án vận tải quốc tế tuyến Trung Quốc – Việt Nam: nghiên cứu thị trường, theo dõi đơn hàng, tư vấn giải pháp logistics.",
      theChu: ["Trung – Việt", "tuyến vận tải quốc tế"], nhan: ["Logistics quốc tế", "Quản lý dự án"] },

    { nam: "2023", chucDanh: "Cử nhân Giỏi, GPA 3.3", noiLam: "HUS – ĐHQG Hà Nội", thoiGian: "08/2023",
      moTa: "Tốt nghiệp top 5%. Giải Ba chung kết FinSpark, vào vòng cuối Coke Spark 2023 và F88 NextGen. Phiên dịch cho nhóm sinh viên quốc tế của KU Leuven nghiên cứu phát triển bền vững ở Hoà Bình.",
      anh: "w-grad.webp", nhan: ["Google Digital Garage", "KU Leuven – VNU"] },

    { nam: "2023", chucDanh: "Performance Marketing", noiLam: "VCCorp", thoiGian: "Sau tốt nghiệp",
      moTa: "Làm việc với các thương hiệu giáo dục, tuyển dụng, du lịch, bất động sản và FMCG, tìm xu hướng truyền thông và đề xuất giải pháp cho khách.",
      theChu: ["5 ngành", "từ giáo dục đến FMCG"], nhan: ["Giáo dục", "Du lịch", "Bất động sản", "FMCG"] },

    { nam: "2024", chucDanh: "Technical Marketing Specialist", noiLam: "Clever Ads", thoiGian: "Từ 05/2024",
      moTa: "Trực tiếp chạy chiến dịch cho TPBank, Kiên Long Bank, MIK Group, Phú Mỹ Hưng, Lotte, Metropole Hà Nội, BVIS, CMC, Morinaga, Saymee. Q4/2024 đạt tỷ lệ lợi nhuận 44,27% trên ngân sách 1,6 tỷ, cao thứ 2 trong đội Facebook Ads Hà Nội.",
      anh: "c-clever-q4.webp", nhan: ["GA4", "Data Studio", "Tài chính", "Bất động sản", "FMCG"] },

    { nam: "2025", chucDanh: "Head of Marketing", noiLam: "Indochine Sài Gòn", thoiGian: "Từ 11/2025",
      moTa: "Real Estate Hub và Sales Gallery. Quảng cáo, CRM, dashboard và AI agent cho hệ thống 200 sale. Phòng Marketing hoàn thành xuất sắc nhiệm vụ năm 2025.",
      anh: "w-appoint-stage.webp", nhan: ["Meta Ads", "CRM", "AI agent"] },

    { nam: "2026", chucDanh: "Trưởng nhóm Marketing khu vực miền Nam", noiLam: "Vietnam Homes Group", thoiGian: "02/2026",
      moTa: "Được bổ nhiệm sau ba tháng gia nhập Indochine Sài Gòn.",
      anh: "w-appoint.webp", nhan: [] },
  ],

  /* ---------- 7. CHỨNG CHỈ & THÀNH TÍCH (mục Ghi nhận) ----------
     Có ảnh -> anh: "c-xxx.webp"   |   Không ảnh -> chu: "Chữ to" (dùng \n để xuống dòng) */
  chungChi: [
    { chu: "Giải Ba", ten: "Chung kết FinSpark", moTa: "Unleash your inner Maverick" },
    { anh: "c-tiktok.webp", ten: "TikTok Media Buying", moTa: "Professional, 04/2025" },
    { anh: "c-google.webp", ten: "Google Digital Garage", moTa: "Fundamentals of Digital Marketing, 07/2023" },
    { anh: "c-kuleuven.webp", ten: "KU Leuven · VLIR-UOS · VNU", moTa: "Certificate of Acknowledgment, 09/2023" },
    { anh: "c-clever-q4.webp", ten: "Top 2 hiệu suất Q4/2024", moTa: "Clever Ads, tỷ lệ lợi nhuận 44,27%" },
    { chu: "Cử nhân\nGiỏi", ten: "ĐH Khoa học Tự nhiên", moTa: "ĐHQG Hà Nội, GPA 3.3, top 5%" },
  ],

  /* ---------- 8. GIAO DỊCH ĐƯỢC VINH DANH (dải số tiền chạy + ô tổng "tỷ") ----------
     tien: danh sách số tiền (tỷ), dùng dấu chấm cho số lẻ: 3.4 */
  giaoDich: [
    { duAn: "MeyPearl Phú Quốc", tien: [3.4, 3.5, 3.3, 3.4, 11.8, 12, 5.1, 5.1, 3.6, 4, 3.3] },
    { duAn: "MeyPearl Harmony Phú Quốc", tien: [3.2, 6.2, 6.1, 2.9, 7, 10, 5, 4, 5.1] },
    { duAn: "Meyhomes Infinity Phú Quốc", tien: [9] },
    { duAn: "Rivea Hà Nội", tien: [9.3] },
    { duAn: "Imperia Sky Park", tien: [6.8] },
    { duAn: "Hà Nội Paragon", tien: [4.2] },
    { duAn: "Yên Bình Complex", tien: [2.1] },
  ],

  /* ---------- 9. ẢNH VINH DANH (2 hàng chạy trong mục Ghi nhận) ---------- */
  vinhDanhHangTren: ["vd-01.webp", "vd-02.webp", "vd-03.webp", "vd-04.webp", "vd-05.webp", "vd-06.webp", "vd-07.webp", "vd-08.webp", "vd-09.webp", "vd-10.webp", "vd-11.webp", "vd-12.webp", "vd-29.webp"],
  vinhDanhHangDuoi: ["vd-13.webp", "vd-14.webp", "vd-15.webp", "vd-16.webp", "vd-17.webp", "vd-18.webp", "vd-19.webp", "vd-20.webp", "vd-21.webp", "vd-22.webp", "vd-23.webp", "vd-24.webp", "vd-25.webp", "vd-26.webp", "vd-27.webp", "vd-28.webp"],

  /* ---------- 10. ẢNH PHẢN HỒI (bức tường lộn xộn) ---------- */
  phanHoi: ["fb-01.webp", "fb-02.webp", "fb-03.webp", "fb-04.webp", "fb-05.webp", "fb-06.webp", "fb-07.webp", "fb-08.webp", "fb-09.webp", "fb-10.webp", "fb-11.webp", "fb-12.webp", "fb-13.webp", "fb-14.webp", "fb-15.webp", "fb-16.webp", "fb-17.webp", "fb-18.webp"],

};
