/* =====================================================================
   DỮ LIỆU ĐỊA ĐIỂM — Sông Hàn & Phố Hội (Đà Nẵng & Hội An)
   =====================================================================

   >>> CÁCH TỰ THÊM MỘT QUÁN / ĐIỂM MỚI (không cần biết lập trình):

   1. Sao chép NGUYÊN một khối { ... } bên dưới (từ dấu { tới dấu } ,).
   2. Dán vào trong mảng, ngay trước dấu  ];  ở cuối file.
   3. Sửa lại thông tin bên trong. Nhớ giữ nguyên các dấu:
        - Mỗi dòng có dạng:   tenTruong: "giá trị",
        - Chuỗi chữ phải nằm trong cặp nháy kép "..."
        - Giữa các khối phải có dấu phẩy ,  ngăn cách.
   4. Lưu file lại — xong, không cần server hay database.

   >>> Ý NGHĨA TỪNG TRƯỜNG (field):

     id          : Số thứ tự duy nhất (1, 2, 3...). Mỗi địa điểm một số khác nhau.
     ten         : Tên địa điểm.                       VD: "Bánh mì Phượng"
     thanhPho    : Bắt buộc là "Đà Nẵng" HOẶC "Hội An" (viết y hệt, có dấu).
     danhMuc     : Bắt buộc là MỘT trong 4 giá trị (viết y hệt, có dấu):
                     • "Ăn uống"   — quán ăn, nhà hàng, món đặc sản.
                     • "Cà phê"    — quán cà phê, trà, bánh ngọt.
                     • "Tham quan" — bãi biển, di tích, điểm check-in.
                     • "Khách sạn" — khách sạn, resort, villa, homestay.
     diaChi      : Địa chỉ cụ thể để hiển thị.
     googleMaps  : Dán link Google Maps của địa điểm vào đây.
                   (Mẹo: mở Google Maps -> tìm -> bấm "Chia sẻ" -> "Sao chép liên kết".)
     gioHoatDong : Giờ mở - đóng cửa. Nên viết đúng dạng "07:00 – 22:00" để trang tự
                   hiện nhãn "Đang mở cửa / Đã đóng cửa". Nơi mở suốt ghi
                   "Tự do (24/24)" — khi đó sẽ không hiện nhãn này.
                   Với danhMuc "Khách sạn" hãy ghi giờ nhận / trả phòng.
     diemDanhGia : Số sao, dạng số (KHÔNG có nháy). VD: 4.6
     reviewNoiBat: Một câu cảm nhận ngắn, chân thực của khách.
     fanpage     : Link Facebook / Instagram của địa điểm.
                   -> Nếu KHÔNG có thì để chuỗi rỗng "" — nút Fanpage sẽ tự ẩn đi.
     hinhAnh     : Link ảnh minh hoạ (dán link ảnh bất kỳ trên mạng).
                   -> Để trống "" thì trang TỰ VẼ một bức tranh minh hoạ theo
                      thành phố + danh mục, nên không bao giờ bị vỡ ảnh.
     giaThamKhao : Giá / vé tham khảo (để trống "" nếu miễn phí hoặc không rõ).

   >>> MẪU TRỐNG ĐỂ COPY NHANH (xoá dấu // ở đầu mỗi dòng khi dùng):
     // {
     //   id: 99,
     //   ten: "Tên địa điểm của bạn",
     //   thanhPho: "Hội An",
     //   danhMuc: "Cà phê",      // "Ăn uống" | "Cà phê" | "Tham quan" | "Khách sạn"
     //   diaChi: "Số nhà, đường, phường, thành phố",
     //   googleMaps: "https://www.google.com/maps/search/?api=1&query=...",
     //   gioHoatDong: "07:00 – 22:00",
     //   diemDanhGia: 4.5,
     //   reviewNoiBat: "Cảm nhận ngắn gọn về địa điểm.",
     //   fanpage: "",
     //   hinhAnh: "",
     //   giaThamKhao: "35.000 – 60.000đ / phần"
     // },
   ===================================================================== */

const DIA_DIEM_DU_LICH = [

  /* ------------------------- ĐÀ NẴNG · ĂN UỐNG ------------------------- */
  {
    id: 1,
    ten: "Bún chả cá 109",
    thanhPho: "Đà Nẵng",
    danhMuc: "Ăn uống",
    diaChi: "109 Nguyễn Chí Thanh, Hải Châu, Đà Nẵng",
    googleMaps: "https://www.google.com/maps/search/?api=1&query=B%C3%BAn%20ch%E1%BA%A3%20c%C3%A1%20109%20Nguy%E1%BB%85n%20Ch%C3%AD%20Thanh%20%C4%90%C3%A0%20N%E1%BA%B5ng",
    gioHoatDong: "06:00 – 22:00",
    diemDanhGia: 4.5,
    reviewNoiBat: "Nước dùng ngọt thanh vị cá chứ không ngọt đường, chả cá dai và thơm. Gọi thêm chén ớt xanh giã là chuẩn vị Đà Nẵng.",
    fanpage: "",
    hinhAnh: "",
    giaThamKhao: "35.000 – 50.000đ / tô"
  },
  {
    id: 2,
    ten: "Mì Quảng Bà Mua",
    thanhPho: "Đà Nẵng",
    danhMuc: "Ăn uống",
    diaChi: "19 Trần Bình Trọng, Hải Châu, Đà Nẵng",
    googleMaps: "https://www.google.com/maps/search/?api=1&query=M%C3%AC%20Qu%E1%BA%A3ng%20B%C3%A0%20Mua%20Tr%E1%BA%A7n%20B%C3%ACnh%20Tr%E1%BB%8Dng%20%C4%90%C3%A0%20N%E1%BA%B5ng",
    gioHoatDong: "06:00 – 21:30",
    diemDanhGia: 4.4,
    reviewNoiBat: "Sợi mì mềm vừa, nước lèo sánh đậm, bánh tráng mè nướng giòn rụm. Ăn một tô là no tới chiều.",
    fanpage: "",
    hinhAnh: "",
    giaThamKhao: "40.000 – 65.000đ / tô"
  },
  {
    id: 3,
    ten: "Bánh xèo Bà Dưỡng",
    thanhPho: "Đà Nẵng",
    danhMuc: "Ăn uống",
    diaChi: "K280/23 Hoàng Diệu, Hải Châu, Đà Nẵng",
    googleMaps: "https://www.google.com/maps/search/?api=1&query=B%C3%A1nh%20x%C3%A8o%20B%C3%A0%20D%C6%B0%E1%BB%A1ng%20Ho%C3%A0ng%20Di%E1%BB%87u%20%C4%90%C3%A0%20N%E1%BA%B5ng",
    gioHoatDong: "09:30 – 21:30",
    diemDanhGia: 4.3,
    reviewNoiBat: "Quán nằm sâu trong hẻm, khói nghi ngút từ đầu ngõ. Nước chấm bơ đậu phộng là thứ khiến người ta quay lại.",
    fanpage: "",
    hinhAnh: "",
    giaThamKhao: "80.000 – 120.000đ / người"
  },
  {
    id: 4,
    ten: "Hải sản Bé Mặn",
    thanhPho: "Đà Nẵng",
    danhMuc: "Ăn uống",
    diaChi: "Lô 14 Võ Nguyên Giáp, Mỹ Khê, Sơn Trà, Đà Nẵng",
    googleMaps: "https://www.google.com/maps/search/?api=1&query=H%E1%BA%A3i%20s%E1%BA%A3n%20B%C3%A9%20M%E1%BA%B7n%20V%C3%B5%20Nguy%C3%AAn%20Gi%C3%A1p%20%C4%90%C3%A0%20N%E1%BA%B5ng",
    gioHoatDong: "10:00 – 22:30",
    diemDanhGia: 4.4,
    reviewNoiBat: "Chọn hải sản sống ngay bể, cân trước mặt khách nên yên tâm. Ghẹ rang me và tôm nướng muối ớt đáng gọi nhất.",
    fanpage: "",
    hinhAnh: "",
    giaThamKhao: "250.000 – 450.000đ / người"
  },

  /* -------------------------- ĐÀ NẴNG · CÀ PHÊ -------------------------- */
  {
    id: 5,
    ten: "The Local Beans",
    thanhPho: "Đà Nẵng",
    danhMuc: "Cà phê",
    diaChi: "56 Lê Hồng Phong, Hải Châu, Đà Nẵng",
    googleMaps: "https://www.google.com/maps/search/?api=1&query=The%20Local%20Beans%20L%C3%AA%20H%E1%BB%93ng%20Phong%20%C4%90%C3%A0%20N%E1%BA%B5ng",
    gioHoatDong: "07:00 – 22:00",
    diemDanhGia: 4.6,
    reviewNoiBat: "Rang mộc, pha thủ công tử tế, bàn rộng và ổ điện đầy đủ. Dân làm việc từ xa ngồi cả buổi không ai nhắc.",
    fanpage: "",
    hinhAnh: "",
    giaThamKhao: "40.000 – 75.000đ / ly"
  },
  {
    id: 6,
    ten: "Nam House Cafe",
    thanhPho: "Đà Nẵng",
    danhMuc: "Cà phê",
    diaChi: "15/1 Nguyễn Chí Thanh, Hải Châu, Đà Nẵng",
    googleMaps: "https://www.google.com/maps/search/?api=1&query=Nam%20House%20Cafe%20Nguy%E1%BB%85n%20Ch%C3%AD%20Thanh%20%C4%90%C3%A0%20N%E1%BA%B5ng",
    gioHoatDong: "07:00 – 22:00",
    diemDanhGia: 4.5,
    reviewNoiBat: "Nhà cổ gỗ nâu, đèn vàng, nhạc nhỏ vừa đủ. Cà phê trứng ở đây béo mà không ngấy.",
    fanpage: "",
    hinhAnh: "",
    giaThamKhao: "35.000 – 60.000đ / ly"
  },
  {
    id: 7,
    ten: "Cộng Cà Phê Bạch Đằng",
    thanhPho: "Đà Nẵng",
    danhMuc: "Cà phê",
    diaChi: "98 Bạch Đằng, Hải Châu, Đà Nẵng",
    googleMaps: "https://www.google.com/maps/search/?api=1&query=C%E1%BB%99ng%20C%C3%A0%20Ph%C3%AA%2098%20B%E1%BA%A1ch%20%C4%90%E1%BA%B1ng%20%C4%90%C3%A0%20N%E1%BA%B5ng",
    gioHoatDong: "07:00 – 23:00",
    diemDanhGia: 4.4,
    reviewNoiBat: "Ban công tầng hai nhìn thẳng sông Hàn và Cầu Rồng. Tới trước 20h cuối tuần mới có chỗ đẹp.",
    fanpage: "",
    hinhAnh: "",
    giaThamKhao: "45.000 – 70.000đ / ly"
  },

  /* ------------------------- ĐÀ NẴNG · THAM QUAN ------------------------- */
  {
    id: 8,
    ten: "Cầu Rồng",
    thanhPho: "Đà Nẵng",
    danhMuc: "Tham quan",
    diaChi: "Nguyễn Văn Linh, Hải Châu, Đà Nẵng",
    googleMaps: "https://www.google.com/maps/search/?api=1&query=C%E1%BA%A7u%20R%E1%BB%93ng%20%C4%90%C3%A0%20N%E1%BA%B5ng",
    gioHoatDong: "Tự do (24/24)",
    diemDanhGia: 4.7,
    reviewNoiBat: "Rồng phun lửa rồi phun nước vào 21h tối thứ Bảy, Chủ nhật. Đứng phía cầu Tình Yêu xem thoáng và ít chen hơn.",
    fanpage: "",
    hinhAnh: "",
    giaThamKhao: ""
  },
  {
    id: 9,
    ten: "Bán đảo Sơn Trà & Chùa Linh Ứng",
    thanhPho: "Đà Nẵng",
    danhMuc: "Tham quan",
    diaChi: "Hoàng Sa, Thọ Quang, Sơn Trà, Đà Nẵng",
    googleMaps: "https://www.google.com/maps/search/?api=1&query=Ch%C3%B9a%20Linh%20%E1%BB%A8ng%20S%C6%A1n%20Tr%C3%A0%20%C4%90%C3%A0%20N%E1%BA%B5ng",
    gioHoatDong: "06:00 – 21:00",
    diemDanhGia: 4.8,
    reviewNoiBat: "Tượng Quán Thế Âm cao 67m nhìn ra vịnh, sáng sớm mây còn vắt ngang đỉnh. May mắn thì gặp voọc chà vá chân nâu bên đường.",
    fanpage: "",
    hinhAnh: "",
    giaThamKhao: ""
  },
  {
    id: 10,
    ten: "Biển Mỹ Khê",
    thanhPho: "Đà Nẵng",
    danhMuc: "Tham quan",
    diaChi: "Võ Nguyên Giáp, Phước Mỹ, Sơn Trà, Đà Nẵng",
    googleMaps: "https://www.google.com/maps/search/?api=1&query=Bi%E1%BB%83n%20M%E1%BB%B9%20Kh%C3%AA%20%C4%90%C3%A0%20N%E1%BA%B5ng",
    gioHoatDong: "Tự do (24/24)",
    diemDanhGia: 4.7,
    reviewNoiBat: "Cát mịn, bãi thoải, sóng êm vào mùa hè. Người địa phương tắm từ 5h sáng — đó cũng là lúc biển đẹp nhất.",
    fanpage: "",
    hinhAnh: "",
    giaThamKhao: ""
  },
  {
    id: 11,
    ten: "Bà Nà Hills & Cầu Vàng",
    thanhPho: "Đà Nẵng",
    danhMuc: "Tham quan",
    diaChi: "Thôn An Sơn, Hoà Ninh, Hoà Vang, Đà Nẵng",
    googleMaps: "https://www.google.com/maps/search/?api=1&query=B%C3%A0%20N%C3%A0%20Hills%20%C4%90%C3%A0%20N%E1%BA%B5ng",
    gioHoatDong: "07:30 – 22:00",
    diemDanhGia: 4.5,
    reviewNoiBat: "Cáp treo lên mây thật sự đáng đi một lần. Đi chuyến sớm nhất để chụp Cầu Vàng lúc còn vắng người.",
    fanpage: "",
    hinhAnh: "",
    giaThamKhao: "Vé ~900.000đ / người lớn"
  },

  /* ------------------------- ĐÀ NẴNG · KHÁCH SẠN ------------------------- */
  {
    id: 12,
    ten: "Furama Resort Đà Nẵng",
    thanhPho: "Đà Nẵng",
    danhMuc: "Khách sạn",
    diaChi: "103 Võ Nguyên Giáp, Khuê Mỹ, Ngũ Hành Sơn, Đà Nẵng",
    googleMaps: "https://www.google.com/maps/search/?api=1&query=Furama%20Resort%20%C4%90%C3%A0%20N%E1%BA%B5ng",
    gioHoatDong: "Nhận phòng 14:00 – Trả phòng 12:00",
    diemDanhGia: 4.7,
    reviewNoiBat: "Vườn dừa rợp bóng, hồ bơi nước mặn sát biển. Resort cũ nhưng được chăm kỹ, nhân viên nhớ tên khách.",
    fanpage: "",
    hinhAnh: "",
    giaThamKhao: "Từ 3.500.000đ / đêm"
  },
  {
    id: 13,
    ten: "Sala Danang Beach Hotel",
    thanhPho: "Đà Nẵng",
    danhMuc: "Khách sạn",
    diaChi: "36–38 Lâm Hoành, Phước Mỹ, Sơn Trà, Đà Nẵng",
    googleMaps: "https://www.google.com/maps/search/?api=1&query=Sala%20Danang%20Beach%20Hotel",
    gioHoatDong: "Lễ tân 24/7",
    diemDanhGia: 4.5,
    reviewNoiBat: "Đi bộ ra biển Mỹ Khê đúng ba phút. Hồ bơi tầng thượng ngắm hoàng hôn trên Sơn Trà rất đáng tiền.",
    fanpage: "",
    hinhAnh: "",
    giaThamKhao: "Từ 1.200.000đ / đêm"
  },

  /* -------------------------- HỘI AN · ĂN UỐNG -------------------------- */
  {
    id: 14,
    ten: "Bánh mì Phượng",
    thanhPho: "Hội An",
    danhMuc: "Ăn uống",
    diaChi: "2B Phan Châu Trinh, Minh An, Hội An",
    googleMaps: "https://www.google.com/maps/search/?api=1&query=B%C3%A1nh%20m%C3%AC%20Ph%C6%B0%E1%BB%A3ng%20H%E1%BB%99i%20An",
    gioHoatDong: "06:30 – 21:30",
    diemDanhGia: 4.6,
    reviewNoiBat: "Pate nhà làm, rau thơm tươi, vỏ bánh nướng lại nên giòn tan. Xếp hàng mười phút vẫn thấy xứng đáng.",
    fanpage: "",
    hinhAnh: "",
    giaThamKhao: "30.000 – 45.000đ / ổ"
  },
  {
    id: 15,
    ten: "Cao lầu Thanh",
    thanhPho: "Hội An",
    danhMuc: "Ăn uống",
    diaChi: "26 Thái Phiên, Minh An, Hội An",
    googleMaps: "https://www.google.com/maps/search/?api=1&query=Cao%20l%E1%BA%A7u%20Thanh%20Th%C3%A1i%20Phi%C3%AAn%20H%E1%BB%99i%20An",
    gioHoatDong: "08:00 – 21:00",
    diemDanhGia: 4.4,
    reviewNoiBat: "Sợi cao lầu dai đúng kiểu, thịt xá xíu ướp vừa miệng, tóp mỡ giòn rắc trên cùng. Quán nhỏ, bàn gỗ, rất Hội An.",
    fanpage: "",
    hinhAnh: "",
    giaThamKhao: "35.000 – 50.000đ / tô"
  },
  {
    id: 16,
    ten: "Cơm gà Bà Buội",
    thanhPho: "Hội An",
    danhMuc: "Ăn uống",
    diaChi: "22 Phan Châu Trinh, Minh An, Hội An",
    googleMaps: "https://www.google.com/maps/search/?api=1&query=C%C6%A1m%20g%C3%A0%20B%C3%A0%20Bu%E1%BB%99i%20H%E1%BB%99i%20An",
    gioHoatDong: "10:30 – 21:00",
    diemDanhGia: 4.3,
    reviewNoiBat: "Cơm vàng óng nấu nước luộc gà, gà xé trộn hành rau răm. Ăn kèm chén súp lòng nóng cho tròn vị.",
    fanpage: "",
    hinhAnh: "",
    giaThamKhao: "50.000 – 80.000đ / phần"
  },

  /* --------------------------- HỘI AN · CÀ PHÊ --------------------------- */
  {
    id: 17,
    ten: "Reaching Out Tea House",
    thanhPho: "Hội An",
    danhMuc: "Cà phê",
    diaChi: "131 Trần Phú, Minh An, Hội An",
    googleMaps: "https://www.google.com/maps/search/?api=1&query=Reaching%20Out%20Tea%20House%20H%E1%BB%99i%20An",
    gioHoatDong: "08:00 – 21:00",
    diemDanhGia: 4.8,
    reviewNoiBat: "Quán do người khiếm thính phục vụ, gọi món bằng khối gỗ khắc chữ. Giữa phố cổ ồn ào mà bên trong tĩnh lặng lạ thường.",
    fanpage: "",
    hinhAnh: "",
    giaThamKhao: "60.000 – 110.000đ / phần trà"
  },
  {
    id: 18,
    ten: "Faifo Coffee",
    thanhPho: "Hội An",
    danhMuc: "Cà phê",
    diaChi: "130 Trần Phú, Minh An, Hội An",
    googleMaps: "https://www.google.com/maps/search/?api=1&query=Faifo%20Coffee%20Tr%E1%BA%A7n%20Ph%C3%BA%20H%E1%BB%99i%20An",
    gioHoatDong: "07:30 – 22:00",
    diemDanhGia: 4.5,
    reviewNoiBat: "Sân thượng nhìn thẳng xuống mái ngói rêu của phố cổ — góc chụp nổi tiếng nhất Hội An. Lên lúc 16h30 ánh sáng đẹp nhất.",
    fanpage: "",
    hinhAnh: "",
    giaThamKhao: "55.000 – 90.000đ / ly"
  },
  {
    id: 19,
    ten: "Mót Hội An",
    thanhPho: "Hội An",
    danhMuc: "Cà phê",
    diaChi: "150 Trần Phú, Minh An, Hội An",
    googleMaps: "https://www.google.com/maps/search/?api=1&query=M%C3%B3t%20H%E1%BB%99i%20An%20Tr%E1%BA%A7n%20Ph%C3%BA",
    gioHoatDong: "08:00 – 22:00",
    diemDanhGia: 4.5,
    reviewNoiBat: "Ly trà thảo mộc hoa nhài mát lạnh giá hai mươi nghìn, uống đứng ngay vỉa hè. Món giải khát rẻ và đúng chất phố cổ nhất.",
    fanpage: "",
    hinhAnh: "",
    giaThamKhao: "20.000 – 30.000đ / ly"
  },

  /* -------------------------- HỘI AN · THAM QUAN -------------------------- */
  {
    id: 20,
    ten: "Chùa Cầu",
    thanhPho: "Hội An",
    danhMuc: "Tham quan",
    diaChi: "186 Trần Phú, Minh An, Hội An",
    googleMaps: "https://www.google.com/maps/search/?api=1&query=Ch%C3%B9a%20C%E1%BA%A7u%20H%E1%BB%99i%20An",
    gioHoatDong: "07:00 – 21:00",
    diemDanhGia: 4.6,
    reviewNoiBat: "Biểu tượng bốn trăm năm của Hội An, nhỏ hơn hình dung nhưng đứng trước nó vẫn thấy xúc động. Sáng sớm gần như không có ai.",
    fanpage: "",
    hinhAnh: "",
    giaThamKhao: "Vé phố cổ 120.000đ / 5 điểm"
  },
  {
    id: 21,
    ten: "Rừng dừa Bảy Mẫu",
    thanhPho: "Hội An",
    danhMuc: "Tham quan",
    diaChi: "Thôn Vạn Lăng, Cẩm Thanh, Hội An",
    googleMaps: "https://www.google.com/maps/search/?api=1&query=R%E1%BB%ABng%20d%E1%BB%ABa%20B%E1%BA%A3y%20M%E1%BA%ABu%20C%E1%BA%A9m%20Thanh",
    gioHoatDong: "07:00 – 17:30",
    diemDanhGia: 4.4,
    reviewNoiBat: "Ngồi thúng chai luồn giữa rặng dừa nước, bác lái còn múa thúng và gấp nhẫn lá dừa tặng khách. Nên đi buổi sáng cho mát.",
    fanpage: "",
    hinhAnh: "",
    giaThamKhao: "Vé 30.000đ + thúng 150.000đ / 2 khách"
  },
  {
    id: 22,
    ten: "Biển An Bàng",
    thanhPho: "Hội An",
    danhMuc: "Tham quan",
    diaChi: "Hai Bà Trưng, Cẩm An, Hội An",
    googleMaps: "https://www.google.com/maps/search/?api=1&query=Bi%E1%BB%83n%20An%20B%C3%A0ng%20H%E1%BB%99i%20An",
    gioHoatDong: "Tự do (24/24)",
    diemDanhGia: 4.6,
    reviewNoiBat: "Vắng và mộc hơn Mỹ Khê, hàng quán ghế gỗ nhìn thẳng ra sóng. Cách phố cổ chừng bốn cây số, đạp xe là tới.",
    fanpage: "",
    hinhAnh: "",
    giaThamKhao: ""
  },

  /* -------------------------- HỘI AN · KHÁCH SẠN -------------------------- */
  {
    id: 23,
    ten: "Anantara Hoi An Resort",
    thanhPho: "Hội An",
    danhMuc: "Khách sạn",
    diaChi: "1 Phạm Hồng Thái, Cẩm Châu, Hội An",
    googleMaps: "https://www.google.com/maps/search/?api=1&query=Anantara%20Hoi%20An%20Resort",
    gioHoatDong: "Nhận phòng 14:00 – Trả phòng 12:00",
    diemDanhGia: 4.7,
    reviewNoiBat: "Nằm bên sông Thu Bồn, đi bộ mười phút vào phố cổ. Kiến trúc thuộc địa vàng nghệ, sáng ăn sáng ngoài vườn nghe chim.",
    fanpage: "",
    hinhAnh: "",
    giaThamKhao: "Từ 4.200.000đ / đêm"
  },
  {
    id: 24,
    ten: "Vĩnh Hưng Riverside Resort",
    thanhPho: "Hội An",
    danhMuc: "Khách sạn",
    diaChi: "111 Ngô Quyền, Minh An, Hội An",
    googleMaps: "https://www.google.com/maps/search/?api=1&query=Vinh%20Hung%20Riverside%20Resort%20Hoi%20An",
    gioHoatDong: "Lễ tân 24/7",
    diemDanhGia: 4.4,
    reviewNoiBat: "Ban công nhìn ra sông Hoài, đêm thấy đèn lồng trôi dưới nước. Giá mềm mà vị trí gần như sát phố đi bộ.",
    fanpage: "",
    hinhAnh: "",
    giaThamKhao: "Từ 1.100.000đ / đêm"
  }

];
