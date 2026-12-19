/* =====================================================================
   DỮ LIỆU ĐỊA ĐIỂM — Cao Nguyên Chậm (Bảo Lộc & Đà Lạt)
   =====================================================================

   >>> CÁCH TỰ THÊM MỘT QUÁN / ĐIỂM MỚI (rất dễ, không cần biết lập trình):

   1. Sao chép NGUYÊN một khối { ... } bên dưới (từ dấu { tới dấu } ,).
   2. Dán vào trong mảng, ngay trước dấu  ];  ở cuối file.
   3. Sửa lại thông tin bên trong. Nhớ giữ nguyên các dấu:
        - Mỗi dòng có dạng:   tenTruong: "giá trị",
        - Chuỗi chữ phải nằm trong cặp nháy kép "..."
        - Giữa các khối phải có dấu phẩy ,  ngăn cách.
   4. Lưu file lại và tải lên GitHub — xong, không cần server hay database.

   >>> Ý NGHĨA TỪNG TRƯỜNG (field):

     id          : Số thứ tự duy nhất (1, 2, 3...). Mỗi địa điểm một số khác nhau.
     ten         : Tên địa điểm.                       VD: "La Viet Coffee"
     thanhPho    : Bắt buộc là "Bảo Lộc" HOẶC "Đà Lạt" (viết y hệt, có dấu).
     danhMuc     : Bắt buộc là MỘT trong 3 giá trị chính (viết y hệt, có dấu):
                     • "Cà phê"    — quán cà phê, trà, bánh ngọt.
                     • "Ăn uống"   — quán ăn, nhà hàng, món đặc sản.
                     • "Khách sạn" — nơi lưu trú: khách sạn, resort, villa, homestay, glamping.
                   (Ngoài ra trang vẫn hiểu giá trị "Tham quan" dành cho điểm check-in,
                    đang dùng cho các địa điểm tham quan sẵn có trong file này.)
     diaChi      : Địa chỉ cụ thể để hiển thị.
     googleMaps  : Dán link Google Maps của địa điểm vào đây.
                   (Mẹo: mở Google Maps -> tìm -> bấm "Chia sẻ" -> "Sao chép liên kết".)
     gioHoatDong : Giờ mở - đóng cửa. Nên viết đúng dạng "07:00 – 22:00" để trang tự
                   hiện nhãn "Đang mở cửa / Đã đóng cửa". Nơi mở suốt có thể ghi
                   "Mở cửa 24/24" hoặc "Tự do (24/24)" — khi đó sẽ không hiện nhãn này.
                   Với danhMuc "Khách sạn" hãy ghi giờ nhận / trả phòng, ví dụ
                   "Check-in 14:00 – Check-out 12:00" hoặc "Lễ tân 24/7".
     diemDanhGia : Số sao, dạng số (KHÔNG có nháy). VD: 4.8
     reviewNoiBat: Một câu cảm nhận ngắn, chân thực của khách.
     fanpage     : Link Facebook / Instagram của địa điểm.
                   -> Nếu KHÔNG có thì để chuỗi rỗng "" — nút Fanpage sẽ tự ẩn đi.
     hinhAnh     : Link ảnh minh hoạ chất lượng cao (dán link ảnh bất kỳ trên mạng).
     giaThamKhao : Giá / vé tham khảo (để trống "" nếu miễn phí hoặc không rõ — dòng giá sẽ tự ẩn).

   >>> MẪU TRỐNG ĐỂ COPY NHANH (xoá dấu // ở đầu mỗi dòng khi dùng):
     // {
     //   id: 99,
     //   ten: "Tên địa điểm của bạn",
     //   thanhPho: "Đà Lạt",
     //   danhMuc: "Khách sạn",   // "Cà phê" | "Ăn uống" | "Khách sạn"
     //   diaChi: "Số nhà, đường, phường, thành phố",
     //   googleMaps: "https://maps.google.com/?q=...",
     //   gioHoatDong: "07:00 – 22:00",
     //   diemDanhGia: 4.7,
     //   reviewNoiBat: "Cảm nhận ngắn gọn về địa điểm.",
     //   fanpage: "",
     //   hinhAnh: "https://link-anh-cua-ban.jpg",
     //   giaThamKhao: "Vé 50.000đ / người"
     // },
   ===================================================================== */

const DIA_DIEM_DU_LICH = [

  /* ------------------------- BẢO LỘC · ĂN UỐNG ------------------------- */
  {
    id: 1,
    ten: "Nem Nướng B'Lao",
    thanhPho: "Bảo Lộc",
    danhMuc: "Ăn uống",
    diaChi: "48 Lê Thị Pha, P. Lộc Tiến, TP. Bảo Lộc, Lâm Đồng",
    googleMaps: "https://www.google.com/maps/search/?api=1&query=Nem%20N%C6%B0%E1%BB%9Bng%20B%27Lao%2C%2048%20L%C3%AA%20Th%E1%BB%8B%20Pha%2C%20P.%20L%E1%BB%99c%20Ti%E1%BA%BFn%2C%20TP.%20B%E1%BA%A3o%20L%E1%BB%99c%2C%20L%C3%A2m%20%C4%90%E1%BB%93ng",
    gioHoatDong: "15:00 – 21:30",
    diemDanhGia: 4.6,
    reviewNoiBat: "Nem nướng thơm than, rau sống tươi roi rói, nước chấm đậm vị hơi cay — ăn ở xứ lạnh càng hợp.",
    fanpage: "",
    hinhAnh: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=800&q=70",
    giaThamKhao: "40.000 – 80.000đ"
  },
  {
    id: 2,
    ten: "Bánh Canh Cô Hai",
    thanhPho: "Bảo Lộc",
    danhMuc: "Ăn uống",
    diaChi: "215 Trần Phú, P. B'Lao, TP. Bảo Lộc, Lâm Đồng",
    googleMaps: "https://www.google.com/maps/search/?api=1&query=B%C3%A1nh%20Canh%20C%C3%B4%20Hai%2C%20215%20Tr%E1%BA%A7n%20Ph%C3%BA%2C%20P.%20B%27Lao%2C%20TP.%20B%E1%BA%A3o%20L%E1%BB%99c%2C%20L%C3%A2m%20%C4%90%E1%BB%93ng",
    gioHoatDong: "06:00 – 11:00",
    diemDanhGia: 4.7,
    reviewNoiBat: "Nước dùng ngọt xương, sợi bánh canh bột lọc dai vừa. Buổi sáng trời lạnh húp một tô là ấm tới trưa.",
    fanpage: "",
    hinhAnh: "https://images.unsplash.com/photo-1569718212165-3a8278d5f624?auto=format&fit=crop&w=800&q=70",
    giaThamKhao: "35.000 – 55.000đ"
  },
  {
    id: 3,
    ten: "Lẩu Gà Lá É Sáu Thuận",
    thanhPho: "Bảo Lộc",
    danhMuc: "Ăn uống",
    diaChi: "76 Nguyễn Văn Cừ, P. Lộc Phát, TP. Bảo Lộc, Lâm Đồng",
    googleMaps: "https://www.google.com/maps/search/?api=1&query=L%E1%BA%A9u%20G%C3%A0%20L%C3%A1%20%C3%89%20S%C3%A1u%20Thu%E1%BA%ADn%2C%2076%20Nguy%E1%BB%85n%20V%C4%83n%20C%E1%BB%AB%2C%20P.%20L%E1%BB%99c%20Ph%C3%A1t%2C%20TP.%20B%E1%BA%A3o%20L%E1%BB%99c%2C%20L%C3%A2m%20%C4%90%E1%BB%93ng",
    gioHoatDong: "10:00 – 21:00",
    diemDanhGia: 4.5,
    reviewNoiBat: "Gà thả vườn chắc thịt, lá é hái vườn nên thơm gắt rất đã. Nhóm 4 người gọi một nồi là vừa.",
    fanpage: "",
    hinhAnh: "https://images.unsplash.com/photo-1534080564583-6be75777b70a?auto=format&fit=crop&w=800&q=70",
    giaThamKhao: "150.000 – 300.000đ"
  },
  {
    id: 4,
    ten: "Cơm Gà Xối Mỡ Phố Núi",
    thanhPho: "Bảo Lộc",
    danhMuc: "Ăn uống",
    diaChi: "32 Lý Thường Kiệt, P. 1, TP. Bảo Lộc, Lâm Đồng",
    googleMaps: "https://www.google.com/maps/search/?api=1&query=C%C6%A1m%20G%C3%A0%20X%E1%BB%91i%20M%E1%BB%A1%20Ph%E1%BB%91%20N%C3%BAi%2C%2032%20L%C3%BD%20Th%C6%B0%E1%BB%9Dng%20Ki%E1%BB%87t%2C%20P.%201%2C%20TP.%20B%E1%BA%A3o%20L%E1%BB%99c%2C%20L%C3%A2m%20%C4%90%E1%BB%93ng",
    gioHoatDong: "09:30 – 20:00",
    diemDanhGia: 4.4,
    reviewNoiBat: "Da gà giòn rụm, cơm chiên vừa miệng, giá dễ chịu. Trưa đi làm ghé nhanh, 10 phút là có đồ ăn.",
    fanpage: "",
    hinhAnh: "https://images.unsplash.com/photo-1562967914-608f82629710?auto=format&fit=crop&w=800&q=70",
    giaThamKhao: "45.000 – 70.000đ"
  },
  {
    id: 15,
    ten: "Cơm Niêu Thuận Thành",
    thanhPho: "Bảo Lộc",
    danhMuc: "Ăn uống",
    diaChi: "86 Lý Tự Trọng, P. 2, TP. Bảo Lộc, Lâm Đồng",
    googleMaps: "https://www.google.com/maps/search/?api=1&query=C%C6%A1m%20Ni%C3%AAu%20Thu%E1%BA%ADn%20Th%C3%A0nh%2C%2086%20L%C3%BD%20T%E1%BB%B1%20Tr%E1%BB%8Dng%2C%20P.%202%2C%20TP.%20B%E1%BA%A3o%20L%E1%BB%99c%2C%20L%C3%A2m%20%C4%90%E1%BB%93ng",
    gioHoatDong: "10:00 – 20:00",
    diemDanhGia: 4.5,
    reviewNoiBat: "Cơm niêu nóng hổi, cá kho tộ, canh chua, rau luộc kho quẹt đậm chất Việt — hợp bữa trưa gia đình.",
    fanpage: "",
    hinhAnh: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=800&q=70",
    giaThamKhao: "60.000 – 150.000đ/người"
  },
  {
    id: 16,
    ten: "Quán Ăn Bách Hỷ An",
    thanhPho: "Bảo Lộc",
    danhMuc: "Ăn uống",
    diaChi: "147–149 Trần Quốc Toản, P. B'Lao, TP. Bảo Lộc, Lâm Đồng",
    googleMaps: "https://www.google.com/maps/search/?api=1&query=Qu%C3%A1n%20%C4%82n%20B%C3%A1ch%20H%E1%BB%B7%20An%2C%20147%E2%80%93149%20Tr%E1%BA%A7n%20Qu%E1%BB%91c%20To%E1%BA%A3n%2C%20P.%20B%27Lao%2C%20TP.%20B%E1%BA%A3o%20L%E1%BB%99c%2C%20L%C3%A2m%20%C4%90%E1%BB%93ng",
    gioHoatDong: "09:00 – 22:00",
    diemDanhGia: 4.3,
    reviewNoiBat: "Không gian rộng rãi, chuyên món ăn gia đình, hải sản và đặc sản địa phương, phục vụ chu đáo.",
    fanpage: "",
    hinhAnh: "https://images.unsplash.com/photo-1534080564583-6be75777b70a?auto=format&fit=crop&w=800&q=70",
    giaThamKhao: "50.000 – 250.000đ/món"
  },
  {
    id: 17,
    ten: "Làng Nướng Bò Lạc Cảnh",
    thanhPho: "Bảo Lộc",
    danhMuc: "Ăn uống",
    diaChi: "Hẻm 206 Huỳnh Thúc Kháng, P. 2, TP. Bảo Lộc, Lâm Đồng",
    googleMaps: "https://www.google.com/maps/search/?api=1&query=L%C3%A0ng%20N%C6%B0%E1%BB%9Bng%20B%C3%B2%20L%E1%BA%A1c%20C%E1%BA%A3nh%2C%20H%E1%BA%BBm%20206%20Hu%E1%BB%B3nh%20Th%C3%BAc%20Kh%C3%A1ng%2C%20P.%202%2C%20TP.%20B%E1%BA%A3o%20L%E1%BB%99c%2C%20L%C3%A2m%20%C4%90%E1%BB%93ng",
    gioHoatDong: "09:00 – 23:59",
    diemDanhGia: 4.6,
    reviewNoiBat: "Món nướng tại bàn cho buổi tối se lạnh, bò tẩm ướp đậm đà, ngồi nhâm nhi rất hợp cao nguyên.",
    fanpage: "",
    hinhAnh: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=800&q=70",
    giaThamKhao: "70.000 – 250.000đ/món"
  },
  {
    id: 18,
    ten: "Quán Ăn Thanh Tú",
    thanhPho: "Bảo Lộc",
    danhMuc: "Ăn uống",
    diaChi: "36B Lý Tự Trọng, P. 2, TP. Bảo Lộc, Lâm Đồng",
    googleMaps: "https://www.google.com/maps/search/?api=1&query=Qu%C3%A1n%20%C4%82n%20Thanh%20T%C3%BA%2C%2036B%20L%C3%BD%20T%E1%BB%B1%20Tr%E1%BB%8Dng%2C%20P.%202%2C%20TP.%20B%E1%BA%A3o%20L%E1%BB%99c%2C%20L%C3%A2m%20%C4%90%E1%BB%93ng",
    gioHoatDong: "10:00 – 22:00",
    diemDanhGia: 4.5,
    reviewNoiBat: "Chuyên đặc sản dê — lẩu dê, dê nướng, dê hấp — thịt mềm thơm, hợp để tụ tập bạn bè.",
    fanpage: "",
    hinhAnh: "https://images.unsplash.com/photo-1585032226651-759b368d7246?auto=format&fit=crop&w=800&q=70",
    giaThamKhao: "30.000 – 200.000đ/món"
  },

  /* ------------------------- BẢO LỘC · CÀ PHÊ ------------------------- */
  {
    id: 5,
    ten: "Tâm Châu Coffee & Tea",
    thanhPho: "Bảo Lộc",
    danhMuc: "Cà phê",
    diaChi: "294 Trần Phú, P. Lộc Tiến, TP. Bảo Lộc, Lâm Đồng",
    googleMaps: "https://www.google.com/maps/search/?api=1&query=T%C3%A2m%20Ch%C3%A2u%20Coffee%20%26%20Tea%2C%20294%20Tr%E1%BA%A7n%20Ph%C3%BA%2C%20P.%20L%E1%BB%99c%20Ti%E1%BA%BFn%2C%20TP.%20B%E1%BA%A3o%20L%E1%BB%99c%2C%20L%C3%A2m%20%C4%90%E1%BB%93ng",
    gioHoatDong: "06:30 – 21:30",
    diemDanhGia: 4.6,
    reviewNoiBat: "Không gian rộng, trần cao, mùi trà và cà phê quyện nhau. Ngồi tầng hai nhìn xuống Trần Phú rất yên.",
    fanpage: "https://www.facebook.com/tramtamchau",
    hinhAnh: "https://images.unsplash.com/photo-1564890369478-c89ca6d9cde9?auto=format&fit=crop&w=800&q=70",
    giaThamKhao: "35.000 – 75.000đ"
  },
  {
    id: 6,
    ten: "Cà Phê Đồi Chè B'Lao",
    thanhPho: "Bảo Lộc",
    danhMuc: "Cà phê",
    diaChi: "Thôn 14, xã Đại Lào, TP. Bảo Lộc, Lâm Đồng",
    googleMaps: "https://www.google.com/maps/search/?api=1&query=C%C3%A0%20Ph%C3%AA%20%C4%90%E1%BB%93i%20Ch%C3%A8%20B%27Lao%2C%20Th%C3%B4n%2014%2C%20x%C3%A3%20%C4%90%E1%BA%A1i%20L%C3%A0o%2C%20TP.%20B%E1%BA%A3o%20L%E1%BB%99c%2C%20L%C3%A2m%20%C4%90%E1%BB%93ng",
    gioHoatDong: "05:30 – 18:00",
    diemDanhGia: 4.7,
    reviewNoiBat: "Sáng sớm mây phủ kín đồi chè, cầm ly cà phê đứng ngắm thôi cũng hết nửa tiếng. Đi sớm trước 7h.",
    fanpage: "",
    hinhAnh: "https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?auto=format&fit=crop&w=800&q=70",
    giaThamKhao: "40.000 – 80.000đ"
  },
  {
    id: 7,
    ten: "Hoa Sơn Điền Trang",
    thanhPho: "Bảo Lộc",
    danhMuc: "Cà phê",
    diaChi: "Đèo Bảo Lộc, xã Đại Lào, TP. Bảo Lộc, Lâm Đồng",
    googleMaps: "https://www.google.com/maps/search/?api=1&query=Hoa%20S%C6%A1n%20%C4%90i%E1%BB%81n%20Trang%2C%20%C4%90%C3%A8o%20B%E1%BA%A3o%20L%E1%BB%99c%2C%20x%C3%A3%20%C4%90%E1%BA%A1i%20L%C3%A0o%2C%20TP.%20B%E1%BA%A3o%20L%E1%BB%99c%2C%20L%C3%A2m%20%C4%90%E1%BB%93ng",
    gioHoatDong: "07:00 – 21:00",
    diemDanhGia: 4.5,
    reviewNoiBat: "Vườn rộng, nhiều góc ngồi giữa thông và hoa. Cái đáng tiền là sự yên tĩnh và không khí mát lạnh.",
    fanpage: "",
    hinhAnh: "https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=800&q=70",
    giaThamKhao: "45.000 – 95.000đ"
  },
  {
    id: 19,
    ten: "Sunset Chill Coffee",
    thanhPho: "Bảo Lộc",
    danhMuc: "Cà phê",
    diaChi: "963/4 Trần Phú, P. B'Lao, TP. Bảo Lộc, Lâm Đồng",
    googleMaps: "https://www.google.com/maps/search/?api=1&query=Sunset%20Chill%20Coffee%2C%20963/4%20Tr%E1%BA%A7n%20Ph%C3%BA%2C%20P.%20B%27Lao%2C%20TP.%20B%E1%BA%A3o%20L%E1%BB%99c%2C%20L%C3%A2m%20%C4%90%E1%BB%93ng",
    gioHoatDong: "06:30 – 22:00",
    diemDanhGia: 4.6,
    reviewNoiBat: "Tầm nhìn trên cao thoáng đãng, lý tưởng ngắm hoàng hôn và săn mây sáng sớm.",
    fanpage: "",
    hinhAnh: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?auto=format&fit=crop&w=800&q=70",
    giaThamKhao: "28.000 – 55.000đ/món"
  },
  {
    id: 20,
    ten: "Đen Cafe",
    thanhPho: "Bảo Lộc",
    danhMuc: "Cà phê",
    diaChi: "76/4 Lam Sơn, TP. Bảo Lộc, Lâm Đồng",
    googleMaps: "https://www.google.com/maps/search/?api=1&query=%C4%90en%20Cafe%2C%2076/4%20Lam%20S%C6%A1n%2C%20TP.%20B%E1%BA%A3o%20L%E1%BB%99c%2C%20L%C3%A2m%20%C4%90%E1%BB%93ng",
    gioHoatDong: "08:00 – 22:00",
    diemDanhGia: 4.5,
    reviewNoiBat: "Không gian mộc mạc, yên tĩnh, nhiều góc chụp ảnh mang phong cách hoài cổ.",
    fanpage: "",
    hinhAnh: "https://images.unsplash.com/photo-1564890369478-c89ca6d9cde9?auto=format&fit=crop&w=800&q=70",
    giaThamKhao: "25.000 – 45.000đ/ly"
  },
  {
    id: 21,
    ten: "Orico Coffee",
    thanhPho: "Bảo Lộc",
    danhMuc: "Cà phê",
    diaChi: "13 Lý Tự Trọng, P. 1, TP. Bảo Lộc, Lâm Đồng",
    googleMaps: "https://www.google.com/maps/search/?api=1&query=Orico%20Coffee%2C%2013%20L%C3%BD%20T%E1%BB%B1%20Tr%E1%BB%8Dng%2C%20P.%201%2C%20TP.%20B%E1%BA%A3o%20L%E1%BB%99c%2C%20L%C3%A2m%20%C4%90%E1%BB%93ng",
    gioHoatDong: "06:00 – 22:00",
    diemDanhGia: 4.4,
    reviewNoiBat: "Quán hiện đại ngay trung tâm, đồ uống đa dạng, tiện ghé nghỉ chân.",
    fanpage: "",
    hinhAnh: "https://images.unsplash.com/photo-1442512595331-e89e73853f31?auto=format&fit=crop&w=800&q=70",
    giaThamKhao: "20.000 – 45.000đ/ly"
  },

  /* ------------------------- BẢO LỘC · THAM QUAN & CHECK-IN ------------------------- */
  {
    id: 22,
    ten: "KDL Thác Đamb'ri",
    thanhPho: "Bảo Lộc",
    danhMuc: "Tham quan",
    diaChi: "Tổ 37, P. 2, TP. Bảo Lộc, Lâm Đồng",
    googleMaps: "https://www.google.com/maps/search/?api=1&query=KDL%20Th%C3%A1c%20%C4%90amb%27ri%2C%20T%E1%BB%95%2037%2C%20P.%202%2C%20TP.%20B%E1%BA%A3o%20L%E1%BB%99c%2C%20L%C3%A2m%20%C4%90%E1%BB%93ng",
    gioHoatDong: "08:00 – 17:00",
    diemDanhGia: 4.6,
    reviewNoiBat: "Ngọn thác hùng vĩ bậc nhất Lâm Đồng, có máng trượt, đạp vịt và rừng nguyên sinh để khám phá.",
    fanpage: "",
    hinhAnh: "https://images.unsplash.com/photo-1433086966358-54859d0ed716?auto=format&fit=crop&w=800&q=70",
    giaThamKhao: "Vé trọn gói 200.000 – 250.000đ (trẻ em 100.000 – 150.000đ)"
  },
  {
    id: 23,
    ten: "Đồi Chè Bảo Lộc",
    thanhPho: "Bảo Lộc",
    danhMuc: "Tham quan",
    diaChi: "P. 2, TP. Bảo Lộc, Lâm Đồng",
    googleMaps: "https://www.google.com/maps/search/?api=1&query=%C4%90%E1%BB%93i%20Ch%C3%A8%20B%E1%BA%A3o%20L%E1%BB%99c%2C%20P.%202%2C%20TP.%20B%E1%BA%A3o%20L%E1%BB%99c%2C%20L%C3%A2m%20%C4%90%E1%BB%93ng",
    gioHoatDong: "07:00 – 17:00",
    diemDanhGia: 4.7,
    reviewNoiBat: "Dạo giữa những luống chè xanh mướt trải dài, hít căng không khí trong lành đặc trưng xứ trà.",
    fanpage: "",
    hinhAnh: "https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?auto=format&fit=crop&w=800&q=70",
    giaThamKhao: "Miễn phí tham quan"
  },
  {
    id: 24,
    ten: "Đồi Bát Úp",
    thanhPho: "Bảo Lộc",
    danhMuc: "Tham quan",
    diaChi: "P. 3, TP. Bảo Lộc, Lâm Đồng",
    googleMaps: "https://www.google.com/maps/search/?api=1&query=%C4%90%E1%BB%93i%20B%C3%A1t%20%C3%9Ap%2C%20P.%203%2C%20TP.%20B%E1%BA%A3o%20L%E1%BB%99c%2C%20L%C3%A2m%20%C4%90%E1%BB%93ng",
    gioHoatDong: "Tự do (24/24)",
    diemDanhGia: 4.5,
    reviewNoiBat: "Điểm cắm trại và săn mây hoang sơ, đồi núi trập trùng được nhiều bạn trẻ yêu thích.",
    fanpage: "",
    hinhAnh: "https://images.unsplash.com/photo-1504280390367-361c6d9f38f4?auto=format&fit=crop&w=800&q=70",
    giaThamKhao: "Miễn phí (tự túc cắm trại)"
  },

  /* ------------------------- ĐÀ LẠT · ĂN UỐNG ------------------------- */
  {
    id: 8,
    ten: "Bánh Ướt Lòng Gà Trang",
    thanhPho: "Đà Lạt",
    danhMuc: "Ăn uống",
    diaChi: "15F Tăng Bạt Hổ, P. 1, TP. Đà Lạt, Lâm Đồng",
    googleMaps: "https://www.google.com/maps/search/?api=1&query=B%C3%A1nh%20%C6%AF%E1%BB%9Bt%20L%C3%B2ng%20G%C3%A0%20Trang%2C%2015F%20T%C4%83ng%20B%E1%BA%A1t%20H%E1%BB%95%2C%20P.%201%2C%20TP.%20%C4%90%C3%A0%20L%E1%BA%A1t%2C%20L%C3%A2m%20%C4%90%E1%BB%93ng",
    gioHoatDong: "07:00 – 21:00",
    diemDanhGia: 4.7,
    reviewNoiBat: "Bánh ướt mềm, lòng gà sạch và thơm, nước mắm pha rất khéo. Món sáng đặc trưng Đà Lạt phải thử một lần.",
    fanpage: "",
    hinhAnh: "https://images.unsplash.com/photo-1582878826629-29b7ad1cdc43?auto=format&fit=crop&w=800&q=70",
    giaThamKhao: "35.000 – 60.000đ"
  },
  {
    id: 9,
    ten: "Nem Nướng Bà Hùng",
    thanhPho: "Đà Lạt",
    danhMuc: "Ăn uống",
    diaChi: "328 Phan Đình Phùng, P. 2, TP. Đà Lạt, Lâm Đồng",
    googleMaps: "https://www.google.com/maps/search/?api=1&query=Nem%20N%C6%B0%E1%BB%9Bng%20B%C3%A0%20H%C3%B9ng%2C%20328%20Phan%20%C4%90%C3%ACnh%20Ph%C3%B9ng%2C%20P.%202%2C%20TP.%20%C4%90%C3%A0%20L%E1%BA%A1t%2C%20L%C3%A2m%20%C4%90%E1%BB%93ng",
    gioHoatDong: "08:00 – 21:00",
    diemDanhGia: 4.5,
    reviewNoiBat: "Cuốn sẵn từng phần, bánh tráng giòn, nước chấm sánh béo. Vị thì đúng chuẩn xưa.",
    fanpage: "",
    hinhAnh: "https://images.unsplash.com/photo-1585032226651-759b368d7246?auto=format&fit=crop&w=800&q=70",
    giaThamKhao: "50.000 – 90.000đ"
  },
  {
    id: 10,
    ten: "Lẩu Gà Lá É Tao Ngộ",
    thanhPho: "Đà Lạt",
    danhMuc: "Ăn uống",
    diaChi: "5A/1 Hoàng Văn Thụ, P. 4, TP. Đà Lạt, Lâm Đồng",
    googleMaps: "https://www.google.com/maps/search/?api=1&query=L%E1%BA%A9u%20G%C3%A0%20L%C3%A1%20%C3%89%20Tao%20Ng%E1%BB%99%2C%205A/1%20Ho%C3%A0ng%20V%C4%83n%20Th%E1%BB%A5%2C%20P.%204%2C%20TP.%20%C4%90%C3%A0%20L%E1%BA%A1t%2C%20L%C3%A2m%20%C4%90%E1%BB%93ng",
    gioHoatDong: "10:00 – 22:00",
    diemDanhGia: 4.6,
    reviewNoiBat: "Nồi lẩu nghi ngút giữa trời 16°C, lá é dậy mùi, gà dai ngọt. Nên đặt bàn trước vào tối cuối tuần.",
    fanpage: "",
    hinhAnh: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=800&q=70",
    giaThamKhao: "180.000 – 350.000đ"
  },
  {
    id: 11,
    ten: "Bánh Căn Nhà Chung",
    thanhPho: "Đà Lạt",
    danhMuc: "Ăn uống",
    diaChi: "1 Nhà Chung, P. 3, TP. Đà Lạt, Lâm Đồng",
    googleMaps: "https://www.google.com/maps/search/?api=1&query=B%C3%A1nh%20C%C4%83n%20Nh%C3%A0%20Chung%2C%201%20Nh%C3%A0%20Chung%2C%20P.%203%2C%20TP.%20%C4%90%C3%A0%20L%E1%BA%A1t%2C%20L%C3%A2m%20%C4%90%E1%BB%93ng",
    gioHoatDong: "14:00 – 20:30",
    diemDanhGia: 4.5,
    reviewNoiBat: "Bánh căn nóng hổi đổ tại chỗ, chấm với mắm nêm và xíu mại béo. Vỉa hè đơn sơ mà ngồi mãi không muốn về.",
    fanpage: "",
    hinhAnh: "https://images.unsplash.com/photo-1553163147-622ab57be1c7?auto=format&fit=crop&w=800&q=70",
    giaThamKhao: "30.000 – 55.000đ"
  },
  {
    id: 25,
    ten: "Tiệm ăn Đà Lạt Phố",
    thanhPho: "Đà Lạt",
    danhMuc: "Ăn uống",
    diaChi: "38 Tăng Bạt Hổ, P. 1, TP. Đà Lạt, Lâm Đồng",
    googleMaps: "https://www.google.com/maps/search/?api=1&query=Ti%E1%BB%87m%20%C4%83n%20%C4%90%C3%A0%20L%E1%BA%A1t%20Ph%E1%BB%91%2C%2038%20T%C4%83ng%20B%E1%BA%A1t%20H%E1%BB%95%2C%20P.%201%2C%20TP.%20%C4%90%C3%A0%20L%E1%BA%A1t%2C%20L%C3%A2m%20%C4%90%E1%BB%93ng",
    gioHoatDong: "09:30 – 20:45",
    diemDanhGia: 4.4,
    reviewNoiBat: "Ngay trung tâm, đa dạng đặc sản Đà Lạt và món truyền thống trong không gian ấm cúng.",
    fanpage: "",
    hinhAnh: "https://images.unsplash.com/photo-1582878826629-29b7ad1cdc43?auto=format&fit=crop&w=800&q=70",
    giaThamKhao: "35.000 – 150.000đ/món"
  },
  {
    id: 26,
    ten: "Nam Anh Phát – Lẩu & Nướng",
    thanhPho: "Đà Lạt",
    danhMuc: "Ăn uống",
    diaChi: "72/10 Ngô Thì Sỹ, TP. Đà Lạt, Lâm Đồng",
    googleMaps: "https://www.google.com/maps/search/?api=1&query=Nam%20Anh%20Ph%C3%A1t%20%E2%80%93%20L%E1%BA%A9u%20%26%20N%C6%B0%E1%BB%9Bng%2C%2072/10%20Ng%C3%B4%20Th%C3%AC%20S%E1%BB%B9%2C%20TP.%20%C4%90%C3%A0%20L%E1%BA%A1t%2C%20L%C3%A2m%20%C4%90%E1%BB%93ng",
    gioHoatDong: "06:30 – 23:00",
    diemDanhGia: 4.5,
    reviewNoiBat: "Chuyên lẩu gà lá é, lẩu bò và đồ nướng Tây Nguyên, không gian rộng rãi thoáng mát.",
    fanpage: "",
    hinhAnh: "https://images.unsplash.com/photo-1534080564583-6be75777b70a?auto=format&fit=crop&w=800&q=70",
    giaThamKhao: "50.000 – 280.000đ/món (lẩu ~250.000đ/nồi)"
  },
  {
    id: 27,
    ten: "Phở Ân Đà Lạt",
    thanhPho: "Đà Lạt",
    danhMuc: "Ăn uống",
    diaChi: "23/5 Trần Phú, TP. Đà Lạt, Lâm Đồng",
    googleMaps: "https://www.google.com/maps/search/?api=1&query=Ph%E1%BB%9F%20%C3%82n%20%C4%90%C3%A0%20L%E1%BA%A1t%2C%2023/5%20Tr%E1%BA%A7n%20Ph%C3%BA%2C%20TP.%20%C4%90%C3%A0%20L%E1%BA%A1t%2C%20L%C3%A2m%20%C4%90%E1%BB%93ng",
    gioHoatDong: "06:00 – 12:00",
    diemDanhGia: 4.6,
    reviewNoiBat: "Bữa sáng chất lượng với nước dùng thanh ngọt và thịt bò mềm.",
    fanpage: "",
    hinhAnh: "https://images.unsplash.com/photo-1569718212165-3a8278d5f624?auto=format&fit=crop&w=800&q=70",
    giaThamKhao: "40.000 – 65.000đ/tô"
  },
  {
    id: 28,
    ten: "Đặc sản Ngon Lạ Đà Lạt 3/2",
    thanhPho: "Đà Lạt",
    danhMuc: "Ăn uống",
    diaChi: "14 Ba Tháng Hai, TP. Đà Lạt, Lâm Đồng",
    googleMaps: "https://www.google.com/maps/search/?api=1&query=%C4%90%E1%BA%B7c%20s%E1%BA%A3n%20Ngon%20L%E1%BA%A1%20%C4%90%C3%A0%20L%E1%BA%A1t%203/2%2C%2014%20Ba%20Th%C3%A1ng%20Hai%2C%20TP.%20%C4%90%C3%A0%20L%E1%BA%A1t%2C%20L%C3%A2m%20%C4%90%E1%BB%93ng",
    gioHoatDong: "07:30 – 22:00",
    diemDanhGia: 4.3,
    reviewNoiBat: "Thiên đường ăn vặt và đặc sản — mứt, trái cây sấy, các loại hạt — tiện mua quà mang về.",
    fanpage: "",
    hinhAnh: "https://images.unsplash.com/photo-1553163147-622ab57be1c7?auto=format&fit=crop&w=800&q=70",
    giaThamKhao: "25.000 – 280.000đ/sản phẩm"
  },

  /* ------------------------- ĐÀ LẠT · CÀ PHÊ ------------------------- */
  {
    id: 12,
    ten: "La Viet Coffee",
    thanhPho: "Đà Lạt",
    danhMuc: "Cà phê",
    diaChi: "200 Nguyễn Công Trứ, P. 8, TP. Đà Lạt, Lâm Đồng",
    googleMaps: "https://www.google.com/maps/search/?api=1&query=La%20Viet%20Coffee%2C%20200%20Nguy%E1%BB%85n%20C%C3%B4ng%20Tr%E1%BB%A9%2C%20P.%208%2C%20TP.%20%C4%90%C3%A0%20L%E1%BA%A1t%2C%20L%C3%A2m%20%C4%90%E1%BB%93ng",
    gioHoatDong: "07:00 – 22:00",
    diemDanhGia: 4.7,
    reviewNoiBat: "Xưởng rang ngay trong quán, nhìn hạt cà phê từ lúc phơi tới lúc ra ly. Espresso sạch vị, nhân viên có nghề.",
    fanpage: "https://www.facebook.com/LaVietCoffee",
    hinhAnh: "https://images.unsplash.com/photo-1442512595331-e89e73853f31?auto=format&fit=crop&w=800&q=70",
    giaThamKhao: "45.000 – 95.000đ"
  },
  {
    id: 13,
    ten: "Mê Linh Coffee Garden",
    thanhPho: "Đà Lạt",
    danhMuc: "Cà phê",
    diaChi: "Thôn 4, xã Tà Nung, TP. Đà Lạt, Lâm Đồng",
    googleMaps: "https://www.google.com/maps/search/?api=1&query=M%C3%AA%20Linh%20Coffee%20Garden%2C%20Th%C3%B4n%204%2C%20x%C3%A3%20T%C3%A0%20Nung%2C%20TP.%20%C4%90%C3%A0%20L%E1%BA%A1t%2C%20L%C3%A2m%20%C4%90%E1%BB%93ng",
    gioHoatDong: "06:30 – 18:00",
    diemDanhGia: 4.6,
    reviewNoiBat: "View thung lũng Tà Nung đẹp nghẹt thở, sáng sớm mây trôi ngay dưới chân. Đường đi hơi xa nhưng rất xứng.",
    fanpage: "https://www.facebook.com/MelinhCoffeeGarden",
    hinhAnh: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?auto=format&fit=crop&w=800&q=70",
    giaThamKhao: "50.000 – 110.000đ"
  },
  {
    id: 14,
    ten: "An Cafe",
    thanhPho: "Đà Lạt",
    danhMuc: "Cà phê",
    diaChi: "63/10 Nguyễn Chí Thanh, P. 1, TP. Đà Lạt, Lâm Đồng",
    googleMaps: "https://www.google.com/maps/search/?api=1&query=An%20Cafe%2C%2063/10%20Nguy%E1%BB%85n%20Ch%C3%AD%20Thanh%2C%20P.%201%2C%20TP.%20%C4%90%C3%A0%20L%E1%BA%A1t%2C%20L%C3%A2m%20%C4%90%E1%BB%93ng",
    gioHoatDong: "07:00 – 22:00",
    diemDanhGia: 4.6,
    reviewNoiBat: "Ban công nhìn ra thung lũng rau, nhạc nhẹ, nhiều cây xanh. Hợp để ngồi viết lách hay đọc sách cả buổi chiều.",
    fanpage: "",
    hinhAnh: "https://images.unsplash.com/photo-1600093463592-8e36ae95ef56?auto=format&fit=crop&w=800&q=70",
    giaThamKhao: "40.000 – 85.000đ"
  },
  {
    id: 29,
    ten: "Tiệm Cà Phê Túi Mơ To",
    thanhPho: "Đà Lạt",
    danhMuc: "Cà phê",
    diaChi: "Hẻm 31 Sào Nam, TP. Đà Lạt, Lâm Đồng",
    googleMaps: "https://www.google.com/maps/search/?api=1&query=Ti%E1%BB%87m%20C%C3%A0%20Ph%C3%AA%20T%C3%BAi%20M%C6%A1%20To%2C%20H%E1%BA%BBm%2031%20S%C3%A0o%20Nam%2C%20TP.%20%C4%90%C3%A0%20L%E1%BA%A1t%2C%20L%C3%A2m%20%C4%90%E1%BB%93ng",
    gioHoatDong: "07:30 – 21:30",
    diemDanhGia: 4.6,
    reviewNoiBat: "Nổi tiếng với vườn cúc họa mi và tầm nhìn thẳng ra thung lũng nhà lồng lung linh khi lên đèn.",
    fanpage: "",
    hinhAnh: "https://images.unsplash.com/photo-1600093463592-8e36ae95ef56?auto=format&fit=crop&w=800&q=70",
    giaThamKhao: "40.000 – 70.000đ/món (không thu vé cổng)"
  },
  {
    id: 30,
    ten: "Horizon Coffee Da Lat",
    thanhPho: "Đà Lạt",
    danhMuc: "Cà phê",
    diaChi: "31/6 Đường 3/4, TP. Đà Lạt, Lâm Đồng",
    googleMaps: "https://www.google.com/maps/search/?api=1&query=Horizon%20Coffee%20Da%20Lat%2C%2031/6%20%C4%90%C6%B0%E1%BB%9Dng%203/4%2C%20TP.%20%C4%90%C3%A0%20L%E1%BA%A1t%2C%20L%C3%A2m%20%C4%90%E1%BB%93ng",
    gioHoatDong: "07:00 – 19:00",
    diemDanhGia: 4.5,
    reviewNoiBat: "Những cột đèn rực rỡ sắc màu giữa rừng thông, tạo cảm giác như lạc giữa khu vườn trên mây.",
    fanpage: "",
    hinhAnh: "https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?auto=format&fit=crop&w=800&q=70",
    giaThamKhao: "50.000 – 80.000đ/món"
  },
  {
    id: 31,
    ten: "Đà Lạt View",
    thanhPho: "Đà Lạt",
    danhMuc: "Cà phê",
    diaChi: "49 Khe Sanh, TP. Đà Lạt, Lâm Đồng",
    googleMaps: "https://www.google.com/maps/search/?api=1&query=%C4%90%C3%A0%20L%E1%BA%A1t%20View%2C%2049%20Khe%20Sanh%2C%20TP.%20%C4%90%C3%A0%20L%E1%BA%A1t%2C%20L%C3%A2m%20%C4%90%E1%BB%93ng",
    gioHoatDong: "07:00 – 21:00",
    diemDanhGia: 4.5,
    reviewNoiBat: "Có chiếc cổng trời nổi tiếng và không gian ngắm đồi thông từ trên cao.",
    fanpage: "",
    hinhAnh: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?auto=format&fit=crop&w=800&q=70",
    giaThamKhao: "30.000 – 120.000đ/món (miễn vé khi gọi nước)"
  },
  {
    id: 32,
    ten: "Cafe Lặng Art",
    thanhPho: "Đà Lạt",
    danhMuc: "Cà phê",
    diaChi: "19 Nguyễn Khuyến, TP. Đà Lạt, Lâm Đồng",
    googleMaps: "https://www.google.com/maps/search/?api=1&query=Cafe%20L%E1%BA%B7ng%20Art%2C%2019%20Nguy%E1%BB%85n%20Khuy%E1%BA%BFn%2C%20TP.%20%C4%90%C3%A0%20L%E1%BA%A1t%2C%20L%C3%A2m%20%C4%90%E1%BB%93ng",
    gioHoatDong: "07:30 – 18:00",
    diemDanhGia: 4.6,
    reviewNoiBat: "Quán yên bình với không gian nghệ thuật nhẹ nhàng, mang lại trải nghiệm thư giãn đúng nghĩa.",
    fanpage: "",
    hinhAnh: "https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=800&q=70",
    giaThamKhao: "20.000 – 50.000đ/ly"
  },

  /* ------------------------- ĐÀ LẠT · THAM QUAN & CHECK-IN ------------------------- */
  {
    id: 33,
    ten: "KDL Thác Datanla",
    thanhPho: "Đà Lạt",
    danhMuc: "Tham quan",
    diaChi: "QL20, Đèo Prenn, TP. Đà Lạt, Lâm Đồng",
    googleMaps: "https://www.google.com/maps/search/?api=1&query=KDL%20Th%C3%A1c%20Datanla%2C%20QL20%2C%20%C4%90%C3%A8o%20Prenn%2C%20TP.%20%C4%90%C3%A0%20L%E1%BA%A1t%2C%20L%C3%A2m%20%C4%90%E1%BB%93ng",
    gioHoatDong: "07:30 – 16:30",
    diemDanhGia: 4.5,
    reviewNoiBat: "Ngoài ngắm thác còn có xe trượt thác xuyên rừng, đu dây mạo hiểm (High Rope Course) và cáp treo.",
    fanpage: "",
    hinhAnh: "https://images.unsplash.com/photo-1432405972618-c60b0225b8f9?auto=format&fit=crop&w=800&q=70",
    giaThamKhao: "Vé cổng 80.000đ (trẻ em 50.000đ); xe trượt 130.000 – 250.000đ; High Rope 360.000đ"
  },
  {
    id: 34,
    ten: "Thung lũng Tình Yêu",
    thanhPho: "Đà Lạt",
    danhMuc: "Tham quan",
    diaChi: "3-5-7 Mai Anh Đào, TP. Đà Lạt, Lâm Đồng",
    googleMaps: "https://www.google.com/maps/search/?api=1&query=Thung%20l%C5%A9ng%20T%C3%ACnh%20Y%C3%AAu%2C%203-5-7%20Mai%20Anh%20%C4%90%C3%A0o%2C%20TP.%20%C4%90%C3%A0%20L%E1%BA%A1t%2C%20L%C3%A2m%20%C4%90%E1%BB%93ng",
    gioHoatDong: "07:30 – 17:00",
    diemDanhGia: 4.4,
    reviewNoiBat: "Khu sinh thái kinh điển với hồ nước, đồi thông, vườn hoa và nhiều tiểu cảnh check-in.",
    fanpage: "",
    hinhAnh: "https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=800&q=70",
    giaThamKhao: "Vé 250.000đ/người lớn (trẻ em 125.000 – 150.000đ); kèm cầu kính 400.000 – 420.000đ"
  },
  {
    id: 35,
    ten: "Quảng trường Lâm Viên",
    thanhPho: "Đà Lạt",
    danhMuc: "Tham quan",
    diaChi: "Đường Trần Quốc Toản, TP. Đà Lạt, Lâm Đồng",
    googleMaps: "https://www.google.com/maps/search/?api=1&query=Qu%E1%BA%A3ng%20tr%C6%B0%E1%BB%9Dng%20L%C3%A2m%20Vi%C3%AAn%2C%20%C4%90%C6%B0%E1%BB%9Dng%20Tr%E1%BA%A7n%20Qu%E1%BB%91c%20To%E1%BA%A3n%2C%20TP.%20%C4%90%C3%A0%20L%E1%BA%A1t%2C%20L%C3%A2m%20%C4%90%E1%BB%93ng",
    gioHoatDong: "Mở cửa 24/24",
    diemDanhGia: 4.6,
    reviewNoiBat: "Biểu tượng thành phố với nụ Atiso và bông Dã Quỳ khổng lồ bên hồ Xuân Hương, nhộn nhịp về đêm.",
    fanpage: "",
    hinhAnh: "https://images.unsplash.com/photo-1480714378408-67cf0d13bc1b?auto=format&fit=crop&w=800&q=70",
    giaThamKhao: "Miễn phí (ăn vặt 15.000 – 40.000đ)"
  },
  {
    id: 36,
    ten: "Ga Đà Lạt",
    thanhPho: "Đà Lạt",
    danhMuc: "Tham quan",
    diaChi: "1 Quang Trung, P. 9, TP. Đà Lạt, Lâm Đồng",
    googleMaps: "https://www.google.com/maps/search/?api=1&query=Ga%20%C4%90%C3%A0%20L%E1%BA%A1t%2C%201%20Quang%20Trung%2C%20P.%209%2C%20TP.%20%C4%90%C3%A0%20L%E1%BA%A1t%2C%20L%C3%A2m%20%C4%90%E1%BB%93ng",
    gioHoatDong: "06:00 – 18:00",
    diemDanhGia: 4.7,
    reviewNoiBat: "Nhà ga cổ kính mang kiến trúc Đông Dương độc đáo, điểm chụp ảnh đậm dấu ấn thời gian.",
    fanpage: "",
    hinhAnh: "https://images.unsplash.com/photo-1474487548417-781cb71495f3?auto=format&fit=crop&w=800&q=70",
    giaThamKhao: "Vé tham quan 50.000đ; tàu đi Trại Mát 70.000 – 220.000đ/chiều"
  },

  /* ------------------------- BẢO LỘC · KHÁCH SẠN / LƯU TRÚ ------------------------- */
  {
    id: 52,
    ten: "Maian Farm",
    thanhPho: "Bảo Lộc",
    danhMuc: "Khách sạn",
    diaChi: "Hồ Mai Thành, P. 3, TP. Bảo Lộc, Lâm Đồng",
    googleMaps: "https://www.google.com/maps/search/?api=1&query=Maian%20Farm%2C%20H%E1%BB%93%20Mai%20Th%C3%A0nh%2C%20P.%203%2C%20TP.%20B%E1%BA%A3o%20L%E1%BB%99c%2C%20L%C3%A2m%20%C4%90%E1%BB%93ng",
    gioHoatDong: "Check-in 14:00 – Check-out 12:00",
    diemDanhGia: 4.6,
    reviewNoiBat: "Nằm ngay cạnh hồ Mai Thành yên bình, không gian nông trại xanh mát, nhiều góc chụp ảnh thơ mộng.",
    fanpage: "",
    hinhAnh: "https://images.unsplash.com/photo-1587061949409-02df41d5e562?auto=format&fit=crop&w=800&q=70",
    giaThamKhao: "800.000 – 1.800.000đ/đêm"
  },
  {
    id: 37,
    ten: "Je T'aime Villa",
    thanhPho: "Bảo Lộc",
    danhMuc: "Khách sạn",
    diaChi: "Xóm 2, Thôn 14, P. 2, TP. Bảo Lộc, Lâm Đồng",
    googleMaps: "https://www.google.com/maps/search/?api=1&query=Je%20T%27aime%20Villa%2C%20X%C3%B3m%202%2C%20Th%C3%B4n%2014%2C%20P.%202%2C%20TP.%20B%E1%BA%A3o%20L%E1%BB%99c%2C%20L%C3%A2m%20%C4%90%E1%BB%93ng",
    gioHoatDong: "Check-in 14:00 – Check-out 12:00",
    diemDanhGia: 4.7,
    reviewNoiBat: "Biệt thự phong cách châu Âu giữa vườn cây xanh mát, yên tĩnh và riêng tư.",
    fanpage: "",
    hinhAnh: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=800&q=70",
    giaThamKhao: "1.500.000 – 3.500.000đ/đêm"
  },
  {
    id: 38,
    ten: "Bảo Uyên Retreat",
    thanhPho: "Bảo Lộc",
    danhMuc: "Khách sạn",
    diaChi: "Hẻm 36 Nguyễn An Ninh, P. 2, TP. Bảo Lộc, Lâm Đồng",
    googleMaps: "https://www.google.com/maps/search/?api=1&query=B%E1%BA%A3o%20Uy%C3%AAn%20Retreat%2C%20H%E1%BA%BBm%2036%20Nguy%E1%BB%85n%20An%20Ninh%2C%20P.%202%2C%20TP.%20B%E1%BA%A3o%20L%E1%BB%99c%2C%20L%C3%A2m%20%C4%90%E1%BB%93ng",
    gioHoatDong: "Check-in 14:00 – Check-out 12:00",
    diemDanhGia: 4.5,
    reviewNoiBat: "Khu nghỉ dưỡng nhỏ xinh, gần trung tâm nhưng vẫn tách biệt, nhiều cây xanh.",
    fanpage: "",
    hinhAnh: "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?auto=format&fit=crop&w=800&q=70",
    giaThamKhao: "900.000 – 2.000.000đ/đêm"
  },
  {
    id: 39,
    ten: "OLALA Retreat",
    thanhPho: "Bảo Lộc",
    danhMuc: "Khách sạn",
    diaChi: "Đường số 17, Thôn 11, H. Bảo Lâm (giáp Bảo Lộc), Lâm Đồng",
    googleMaps: "https://www.google.com/maps/search/?api=1&query=OLALA%20Retreat%2C%20%C4%90%C6%B0%E1%BB%9Dng%20s%E1%BB%91%2017%2C%20Th%C3%B4n%2011%2C%20H.%20B%E1%BA%A3o%20L%C3%A2m%20%28gi%C3%A1p%20B%E1%BA%A3o%20L%E1%BB%99c%29%2C%20L%C3%A2m%20%C4%90%E1%BB%93ng",
    gioHoatDong: "Check-in 14:00 – Check-out 12:00",
    diemDanhGia: 4.6,
    reviewNoiBat: "Bungalow và lều nghỉ dưỡng view đồi núi thoáng đãng, săn mây buổi sáng rất đẹp.",
    fanpage: "",
    hinhAnh: "https://images.unsplash.com/photo-1537905569824-f89f14cceb68?auto=format&fit=crop&w=800&q=70",
    giaThamKhao: "1.200.000 – 2.800.000đ/đêm"
  },
  {
    id: 40,
    ten: "Samdomland Glamping",
    thanhPho: "Bảo Lộc",
    danhMuc: "Khách sạn",
    diaChi: "Đ. Mây Lộc Thành, H. Bảo Lâm, Lâm Đồng",
    googleMaps: "https://www.google.com/maps/search/?api=1&query=Samdomland%20Glamping%2C%20%C4%90.%20M%C3%A2y%20L%E1%BB%99c%20Th%C3%A0nh%2C%20H.%20B%E1%BA%A3o%20L%C3%A2m%2C%20L%C3%A2m%20%C4%90%E1%BB%93ng",
    gioHoatDong: "Check-in 14:00 – Check-out 12:00",
    diemDanhGia: 4.6,
    reviewNoiBat: "Cắm trại cao cấp trên đồi cao, nổi tiếng với tầm nhìn săn mây và tiệc BBQ buổi tối.",
    fanpage: "",
    hinhAnh: "https://images.unsplash.com/photo-1504280390367-361c6d9f38f4?auto=format&fit=crop&w=800&q=70",
    giaThamKhao: "1.500.000 – 3.000.000đ/đêm"
  },
  {
    id: 41,
    ten: "Suri Villa & Glamping",
    thanhPho: "Bảo Lộc",
    danhMuc: "Khách sạn",
    diaChi: "Thôn 14, Lý Thái Tổ, P. 2, TP. Bảo Lộc, Lâm Đồng",
    googleMaps: "https://www.google.com/maps/search/?api=1&query=Suri%20Villa%20%26%20Glamping%2C%20Th%C3%B4n%2014%2C%20L%C3%BD%20Th%C3%A1i%20T%E1%BB%95%2C%20P.%202%2C%20TP.%20B%E1%BA%A3o%20L%E1%BB%99c%2C%20L%C3%A2m%20%C4%90%E1%BB%93ng",
    gioHoatDong: "Check-in 14:00 – Check-out 12:00",
    diemDanhGia: 4.5,
    reviewNoiBat: "Kết hợp villa tiện nghi và khu glamping ngoài trời, hợp cả gia đình lẫn nhóm bạn.",
    fanpage: "",
    hinhAnh: "https://images.unsplash.com/photo-1540541338287-41700207dee6?auto=format&fit=crop&w=800&q=70",
    giaThamKhao: "1.000.000 – 2.500.000đ/đêm"
  },
  {
    id: 42,
    ten: "GoCamping Bảo Lộc",
    thanhPho: "Bảo Lộc",
    danhMuc: "Khách sạn",
    diaChi: "Tổ 8, Thôn 2, P. 3, TP. Bảo Lộc, Lâm Đồng",
    googleMaps: "https://www.google.com/maps/search/?api=1&query=GoCamping%20B%E1%BA%A3o%20L%E1%BB%99c%2C%20T%E1%BB%95%208%2C%20Th%C3%B4n%202%2C%20P.%203%2C%20TP.%20B%E1%BA%A3o%20L%E1%BB%99c%2C%20L%C3%A2m%20%C4%90%E1%BB%93ng",
    gioHoatDong: "Check-in 14:00 – Check-out 12:00",
    diemDanhGia: 4.4,
    reviewNoiBat: "Không gian gần gũi thiên nhiên, chi phí mềm, thích hợp nghỉ ngơi cuối tuần.",
    fanpage: "",
    hinhAnh: "https://images.unsplash.com/photo-1486915309851-b0cc1f8a0084?auto=format&fit=crop&w=800&q=70",
    giaThamKhao: "600.000 – 1.500.000đ/đêm"
  },
  {
    id: 43,
    ten: "Nhiên Glamping",
    thanhPho: "Bảo Lộc",
    danhMuc: "Khách sạn",
    diaChi: "P. B'Lao, TP. Bảo Lộc, Lâm Đồng",
    googleMaps: "https://www.google.com/maps/search/?api=1&query=Nhi%C3%AAn%20Glamping%2C%20P.%20B%27Lao%2C%20TP.%20B%E1%BA%A3o%20L%E1%BB%99c%2C%20L%C3%A2m%20%C4%90%E1%BB%93ng",
    gioHoatDong: "Check-in 14:00 – Check-out 12:00",
    diemDanhGia: 4.5,
    reviewNoiBat: "Lều trại sạch sẽ, không khí mát mẻ đặc trưng của Bảo Lộc, yên bình.",
    fanpage: "",
    hinhAnh: "https://images.unsplash.com/photo-1478131143081-80f7f84ca84d?auto=format&fit=crop&w=800&q=70",
    giaThamKhao: "800.000 – 1.800.000đ/đêm"
  },

  /* ------------------------- ĐÀ LẠT · KHÁCH SẠN / LƯU TRÚ ------------------------- */
  {
    id: 44,
    ten: "Dalat Palace Heritage Hotel",
    thanhPho: "Đà Lạt",
    danhMuc: "Khách sạn",
    diaChi: "2 Trần Phú, P. 3, TP. Đà Lạt, Lâm Đồng",
    googleMaps: "https://www.google.com/maps/search/?api=1&query=Dalat%20Palace%20Heritage%20Hotel%2C%202%20Tr%E1%BA%A7n%20Ph%C3%BA%2C%20P.%203%2C%20TP.%20%C4%90%C3%A0%20L%E1%BA%A1t%2C%20L%C3%A2m%20%C4%90%E1%BB%93ng",
    gioHoatDong: "Check-in 14:00 – Check-out 12:00",
    diemDanhGia: 4.7,
    reviewNoiBat: "Biểu tượng sang trọng bậc nhất Đà Lạt, kiến trúc Pháp thập niên 1920, nhìn thẳng ra hồ Xuân Hương.",
    fanpage: "",
    hinhAnh: "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=800&q=70",
    giaThamKhao: "4.500.000 – 12.000.000đ+/đêm"
  },
  {
    id: 45,
    ten: "Ana Mandara Villas Dalat Resort & Spa",
    thanhPho: "Đà Lạt",
    danhMuc: "Khách sạn",
    diaChi: "2 Lê Lai, P. 5, TP. Đà Lạt, Lâm Đồng",
    googleMaps: "https://www.google.com/maps/search/?api=1&query=Ana%20Mandara%20Villas%20Dalat%20Resort%20%26%20Spa%2C%202%20L%C3%AA%20Lai%2C%20P.%205%2C%20TP.%20%C4%90%C3%A0%20L%E1%BA%A1t%2C%20L%C3%A2m%20%C4%90%E1%BB%93ng",
    gioHoatDong: "Check-in 14:00 – Check-out 12:00",
    diemDanhGia: 4.7,
    reviewNoiBat: "Quần thể 17 biệt thự Pháp cổ nguyên bản dưới rừng thông, có hồ bơi nước ấm và spa cao cấp.",
    fanpage: "",
    hinhAnh: "https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?auto=format&fit=crop&w=800&q=70",
    giaThamKhao: "3.800.000 – 10.000.000đ+/đêm"
  },
  {
    id: 46,
    ten: "Dalat Edensee Lake Resort & Spa",
    thanhPho: "Đà Lạt",
    danhMuc: "Khách sạn",
    diaChi: "Khu chức năng VII.2, Hồ Tuyền Lâm, P. 4, TP. Đà Lạt, Lâm Đồng",
    googleMaps: "https://www.google.com/maps/search/?api=1&query=Dalat%20Edensee%20Lake%20Resort%20%26%20Spa%2C%20Khu%20ch%E1%BB%A9c%20n%C4%83ng%20VII.2%2C%20H%E1%BB%93%20Tuy%E1%BB%81n%20L%C3%A2m%2C%20P.%204%2C%20TP.%20%C4%90%C3%A0%20L%E1%BA%A1t%2C%20L%C3%A2m%20%C4%90%E1%BB%93ng",
    gioHoatDong: "Check-in 14:00 – Check-out 12:00",
    diemDanhGia: 4.6,
    reviewNoiBat: "Như một ngôi làng châu Âu bên hồ Tuyền Lâm, biệt lập hoàn toàn, có spa và bến du thuyền.",
    fanpage: "",
    hinhAnh: "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=800&q=70",
    giaThamKhao: "2.800.000 – 7.500.000đ/đêm"
  },
  {
    id: 47,
    ten: "Terracotta Hotel & Resort Dalat",
    thanhPho: "Đà Lạt",
    danhMuc: "Khách sạn",
    diaChi: "Phân khu 7.9, KDL Hồ Tuyền Lâm, TP. Đà Lạt, Lâm Đồng",
    googleMaps: "https://www.google.com/maps/search/?api=1&query=Terracotta%20Hotel%20%26%20Resort%20Dalat%2C%20Ph%C3%A2n%20khu%207.9%2C%20KDL%20H%E1%BB%93%20Tuy%E1%BB%81n%20L%C3%A2m%2C%20TP.%20%C4%90%C3%A0%20L%E1%BA%A1t%2C%20L%C3%A2m%20%C4%90%E1%BB%93ng",
    gioHoatDong: "Check-in 14:00 – Check-out 12:00",
    diemDanhGia: 4.5,
    reviewNoiBat: "Nằm trên bán đảo xanh mướt bên hồ Tuyền Lâm, nhiều villa gia đình rộng rãi, tiện ích đầy đủ.",
    fanpage: "",
    hinhAnh: "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?auto=format&fit=crop&w=800&q=70",
    giaThamKhao: "1.600.000 – 4.500.000đ/đêm"
  },
  {
    id: 48,
    ten: "SAM Tuyền Lâm Resort",
    thanhPho: "Đà Lạt",
    danhMuc: "Khách sạn",
    diaChi: "KDL Hồ Tuyền Lâm, TP. Đà Lạt, Lâm Đồng",
    googleMaps: "https://www.google.com/maps/search/?api=1&query=SAM%20Tuy%E1%BB%81n%20L%C3%A2m%20Resort%2C%20KDL%20H%E1%BB%93%20Tuy%E1%BB%81n%20L%C3%A2m%2C%20TP.%20%C4%90%C3%A0%20L%E1%BA%A1t%2C%20L%C3%A2m%20%C4%90%E1%BB%93ng",
    gioHoatDong: "Check-in 14:00 – Check-out 12:00",
    diemDanhGia: 4.5,
    reviewNoiBat: "Kiến trúc lâu đài Pháp giữa thung lũng cỏ xanh và rừng thông, yên tĩnh, hợp nghỉ dưỡng.",
    fanpage: "",
    hinhAnh: "https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&w=800&q=70",
    giaThamKhao: "1.500.000 – 3.500.000đ/đêm"
  },
  {
    id: 49,
    ten: "D House Dalat",
    thanhPho: "Đà Lạt",
    danhMuc: "Khách sạn",
    diaChi: "131 Hoàng Hoa Thám, P. 10, TP. Đà Lạt, Lâm Đồng",
    googleMaps: "https://www.google.com/maps/search/?api=1&query=D%20House%20Dalat%2C%20131%20Ho%C3%A0ng%20Hoa%20Th%C3%A1m%2C%20P.%2010%2C%20TP.%20%C4%90%C3%A0%20L%E1%BA%A1t%2C%20L%C3%A2m%20%C4%90%E1%BB%93ng",
    gioHoatDong: "Check-in 14:00 – Check-out 12:00",
    diemDanhGia: 4.5,
    reviewNoiBat: "Trên cung đường nhiều biệt thự đẹp và quán cà phê nổi tiếng, thuận tiện di chuyển.",
    fanpage: "",
    hinhAnh: "https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?auto=format&fit=crop&w=800&q=70",
    giaThamKhao: "1.200.000 – 3.500.000đ/đêm"
  },
  {
    id: 50,
    ten: "Tía Dú Villa Homestay",
    thanhPho: "Đà Lạt",
    danhMuc: "Khách sạn",
    diaChi: "60 Đống Đa, P. 3, TP. Đà Lạt, Lâm Đồng",
    googleMaps: "https://www.google.com/maps/search/?api=1&query=T%C3%ADa%20D%C3%BA%20Villa%20Homestay%2C%2060%20%C4%90%E1%BB%91ng%20%C4%90a%2C%20P.%203%2C%20TP.%20%C4%90%C3%A0%20L%E1%BA%A1t%2C%20L%C3%A2m%20%C4%90%E1%BB%93ng",
    gioHoatDong: "Check-in 14:00 – Check-out 12:00",
    diemDanhGia: 4.4,
    reviewNoiBat: "Trên đồi cao đầu đèo Prenn, tầm nhìn hướng rừng thông và thung lũng thoáng đãng.",
    fanpage: "",
    hinhAnh: "https://images.unsplash.com/photo-1618773928121-c32242e63f39?auto=format&fit=crop&w=800&q=70",
    giaThamKhao: "700.000 – 1.800.000đ/đêm"
  },
  {
    id: 51,
    ten: "DaLat TruLy Home",
    thanhPho: "Đà Lạt",
    danhMuc: "Khách sạn",
    diaChi: "Số 5 Đống Đa, P. 3, TP. Đà Lạt, Lâm Đồng",
    googleMaps: "https://www.google.com/maps/search/?api=1&query=DaLat%20TruLy%20Home%2C%20S%E1%BB%91%205%20%C4%90%E1%BB%91ng%20%C4%90a%2C%20P.%203%2C%20TP.%20%C4%90%C3%A0%20L%E1%BA%A1t%2C%20L%C3%A2m%20%C4%90%E1%BB%93ng",
    gioHoatDong: "Check-in 14:00 – Check-out 12:00",
    diemDanhGia: 4.4,
    reviewNoiBat: "Phòng ấm cúng, ban công ngắm toàn cảnh đồi thông và thành phố lên đèn về đêm.",
    fanpage: "",
    hinhAnh: "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=800&q=70",
    giaThamKhao: "650.000 – 1.600.000đ/đêm"
  }

]; // <-- Thêm địa điểm mới NGAY TRƯỚC dấu ngoặc vuông này.
