/**
 * Dữ liệu lý thuyết trọng tâm (Tab 1) cho toàn bộ 10 bài học Lớp 6
 * (8 bài KHTN 6 + 2 bài Toán 6).
 * Cấu trúc thuần dữ liệu giúp dễ dàng đồng bộ sang Backend API / Database sau này.
 */

export const GRADE_6_THEORY = {
  // ===== 1. KHTN 6 — PHÉP ĐO CƠ BẢN =====
  "khtn6-phep-do": {
    theory: [
      {
        heading: "1. Kiến thức trọng tâm & Quy tắc đo chuẩn",
        type: "concept",
        body: "Để kết quả đo các đại lượng vật lý đạt độ chính xác cao, trước khi đo cần ước lượng đại lượng cần đo để chọn dụng cụ có Giới hạn đo (GHĐ) và Độ chia nhỏ nhất (ĐCNN) phù hợp.",
        points: [
          {
            label: "Giới hạn đo (GHĐ)",
            text: "Là giá trị lớn nhất ghi trên dụng cụ đo (ví dụ thước kẻ 30 cm có GHĐ là 30 cm).",
          },
          {
            label: "Độ chia nhỏ nhất (ĐCNN)",
            text: "Là giá trị của khoảng cách giữa hai vạch chia liên tiếp trên dụng cụ đo (ví dụ thước chia mm có ĐCNN là 1 mm = 0,1 cm).",
          },
          {
            label: "5 bước thực hiện phép đo",
            text: "Ước lượng giá trị cần đo → Chọn dụng cụ đo phù hợp → Hiệu chỉnh dụng cụ về vạch 0 → Thực hiện đo & đặt mắt nhìn vuông góc với vạch chia → Đọc và ghi kết quả kèm đơn vị.",
          },
        ],
      },
      {
        heading: "2. Đơn vị đo chuẩn & Công thức đổi đơn vị",
        type: "formula",
        formulas: [
          {
            expression: "1 m = 100 cm = 1 000 mm   |   1 km = 1 000 m",
            meaning: "Đo chiều dài (đơn vị chuẩn trong hệ SI: mét — ký hiệu m)",
            units: "Dụng cụ: thước thẳng, thước dây, thước cuộn",
          },
          {
            expression: "1 kg = 1 000 g   |   1 tấn = 1 000 kg",
            meaning: "Đo khối lượng (đơn vị chuẩn SI: kilôgam — ký hiệu kg)",
            units: "Dụng cụ: cân điện tử, cân đồng hồ, cân đòn",
          },
          {
            expression: "1 giờ = 60 phút = 3 600 s   |   1 phút = 60 s",
            meaning: "Đo thời gian (đơn vị chuẩn SI: giây — ký hiệu s)",
            units: "Dụng cụ: đồng hồ bấm giây, đồng hồ điện tử",
          },
          {
            expression: "T (K) = t (°C) + 273,15",
            meaning: "Đo nhiệt độ (thông dụng: độ C — °C; đơn vị SI: Kelvin — K)",
            units: "Nước đá đang tan: 0 °C; nước đang sôi (1 atm): 100 °C",
          },
        ],
      },
      {
        heading: "3. Điểm dễ nhầm lẫn & Ứng dụng thực tế",
        type: "pitfall",
        points: [
          {
            label: "Nhiệt kế y tế ≠ Nhiệt kế phòng thí nghiệm",
            text: "Nhiệt kế y tế chỉ có thang đo hẹp từ 35 °C đến 42 °C và có chỗ thắt giữ cột chất lỏng để đo thân nhiệt; tuyệt đối không dùng để đo nước nóng vì sẽ làm vỡ bầu nhiệt kế. Trong thí nghiệm phải dùng nhiệt kế phòng thí nghiệm (-10 °C đến 110 °C).",
          },
          {
            label: "Sai số thị sai khi đọc thước",
            text: "Đặt mắt nhìn xiên sang trái hoặc sang phải vạch chia sẽ làm kết quả đo bị lệch so với thực tế; luôn đặt mắt theo hướng vuông góc với cạnh thước.",
          },
          {
            label: "Ứng dụng trừ bì (Tare)",
            text: "Khi cân chất lỏng hoặc bột đựng trong cốc, nhấn nút Tare để đưa số chỉ cân về 0 trước khi đổ mẫu vào giúp đọc trực tiếp khối lượng chất cần cân.",
          },
        ],
      },
    ],
  },

  // ===== 2. KHTN 6 — SỰ CHUYỂN THỂ CỦA CHẤT =====
  "khtn6-chuyen-the": {
    theory: [
      {
        heading: "1. Đặc điểm ba thể của chất & Các quá trình chuyển thể",
        type: "concept",
        body: "Các chất trong tự nhiên tồn tại chủ yếu ở ba thể: rắn, lỏng và khí (hơi). Khi nhận thêm nhiệt hoặc tỏa bớt nhiệt, chất có thể chuyển từ thể này sang thể khác.",
        points: [
          {
            label: "Thể rắn",
            text: "Các hạt sắp xếp chặt chẽ, dao động quanh vị trí cố định → có hình dạng và thể tích xác định, rất khó bị nén.",
          },
          {
            label: "Thể lỏng",
            text: "Các hạt ở gần nhau nhưng trượt lên nhau tự do → có thể tích xác định, hình dạng phụ thuộc vào vật chứa, khó bị nén.",
          },
          {
            label: "Thể khí (hơi)",
            text: "Các hạt ở xa nhau và chuyển động hỗn loạn về mọi phía → không có hình dạng và thể tích riêng (chiếm toàn bộ bình chứa), dễ bị nén.",
          },
          {
            label: "Các cặp quá trình ngược nhau",
            text: "Nóng chảy (rắn → lỏng) ↔ Đông đặc (lỏng → rắn); Hóa hơi gồm bay hơi & sôi (lỏng → khí) ↔ Ngưng tụ (khí → lỏng).",
          },
        ],
      },
      {
        heading: "2. Nhiệt độ đặc trưng của nước tinh khiết (ở áp suất 1 atm)",
        type: "formula",
        formulas: [
          {
            expression: "t_nóng chảy = t_đông đặc = 0 °C",
            meaning: "Nhiệt độ nóng chảy và đông đặc của nước đá tinh khiết",
            condition:
              "Trong suốt quá trình đang nóng chảy (hoặc đông đặc), nhiệt độ của nước tinh khiết GIỮ KHÔNG ĐỔI dù vẫn tiếp tục đun (đoạn nằm ngang trên đồ thị).",
          },
          {
            expression: "t_sôi = 100 °C",
            meaning: "Nhiệt độ sôi của nước tinh khiết ở áp suất khí quyển tiêu chuẩn (1 atm)",
            condition:
              "Trong suốt quá trình nước đang sôi, nhiệt độ giữ nguyên ở 100 °C cho đến khi nước hóa hơi hết.",
          },
        ],
      },
      {
        heading: "3. Điểm dễ nhầm lẫn & Ứng dụng thực tế",
        type: "pitfall",
        points: [
          {
            label: "Phân biệt Bay hơi và Sôi",
            text: "Bay hơi xảy ra ở MỌI nhiệt độ và chỉ diễn ra trên bề mặt thoáng (ví dụ phơi quần áo khô). Sôi chỉ xảy ra ở một nhiệt độ xác định (nhiệt độ sôi) và diễn ra đồng thời cả trong lòng chất lỏng (sủi bọt khí) lẫn trên mặt thoáng.",
          },
          {
            label: "Hiện tượng đọng giọt nước ngoài ly nước đá",
            text: "Các giọt nước đọng bên ngoài thành ly không phải do nước thấm qua thủy tinh, mà là hơi nước trong không khí gặp lạnh nên NGƯNG TỤ thành nước lỏng.",
          },
          {
            label: "Ứng dụng thực tế",
            text: "Vòng tuần hoàn nước trong tự nhiên (bay hơi → ngưng tụ tạo mây → mưa), sản xuất muối ăn từ nước biển bằng bay hơi, đúc kim loại bằng nóng chảy – đông đặc.",
          },
        ],
      },
    ],
  },

  // ===== 3. KHTN 6 — BIẾN DẠNG LÒ XO, LỰC MA SÁT & CHUYỂN HÓA NĂNG LƯỢNG =====
  "khtn6-luc-nang-luong": {
    theory: [
      {
        heading: "1. Kiến thức trọng tâm (3 nội dung tách biệt)",
        type: "concept",
        body: "Lực là tác dụng đẩy hoặc kéo của vật này lên vật khác, có thể làm biến đổi chuyển động hoặc làm biến dạng vật. Trong bài này khảo sát ba hiện tượng vật lý cơ bản:",
        points: [
          {
            label: "Lực đàn hồi & Biến dạng lò xo",
            text: "Khi treo quả nặng vào lò xo, lò xo bị dãn ra và xuất hiện lực đàn hồi chống lại sự biến dạng. Trong giới hạn đàn hồi, độ dãn của lò xo tỉ lệ thuận với trọng lượng vật treo.",
          },
          {
            label: "Lực ma sát nghỉ & Ma sát trượt",
            text: "Lực ma sát nghỉ giữ cho vật đứng yên khi chịu lực kéo/đẩy nhỏ. Khi lực kéo vượt quá ngưỡng ma sát nghỉ cực đại, vật bắt đầu trượt và xuất hiện lực ma sát trượt ngược chiều chuyển động; mặt càng nhám thì lực ma sát càng lớn.",
          },
          {
            label: "Sự chuyển hóa & Bảo toàn năng lượng",
            text: "Năng lượng không tự sinh ra và không tự mất đi mà chỉ chuyển hóa từ dạng này sang dạng khác (ví dụ: thế năng hấp dẫn → động năng → nhiệt năng do ma sát).",
          },
        ],
      },
      {
        heading: "2. Công thức & Đơn vị chuẩn",
        type: "formula",
        formulas: [
          {
            expression: "Δl = l − l₀",
            meaning: "Độ biến dạng (độ dãn) của lò xo",
            units: "l₀: chiều dài tự nhiên; l: chiều dài khi treo vật (cm hoặc m)",
            condition: "Áp dụng khi lò xo làm việc trong giới hạn đàn hồi",
          },
          {
            expression: "P ≈ 10 · m",
            meaning: "Trọng lượng của vật (công thức gần đúng ở cấp THCS)",
            units: "P: trọng lượng (N); m: khối lượng (kg). Ví dụ 100 g = 0,1 kg → P ≈ 1 N",
          },
          {
            expression: "W_tổng = W_t + W_đ + Q = hằng số",
            meaning: "Bảo toàn năng lượng khi vật trượt có ma sát",
            units: "Năng lượng đo bằng Jun (J); Q là nhiệt năng sinh ra do ma sát",
          },
        ],
      },
      {
        heading: "3. Điểm dễ nhầm lẫn & Ứng dụng thực tế",
        type: "pitfall",
        points: [
          {
            label: "Giới hạn đàn hồi của lò xo",
            text: "Nếu treo vật nặng vượt quá giới hạn đàn hồi, lò xo bị biến dạng dẻo (hỏng lò xo), không thể tự co lại chiều dài tự nhiên l₀ ban đầu và không còn tuân theo quy luật tỉ lệ thuận.",
          },
          {
            label: "Cơ năng KHÔNG 'biến mất' khi vật dừng lại",
            text: "Khi khối gỗ trượt chậm dần rồi dừng trên mặt nhám, động năng không mất đi mà đã chuyển hóa thành nhiệt năng làm nóng nhẹ bề mặt tiếp xúc và không khí xung quanh.",
          },
          {
            label: "Ứng dụng lực ma sát",
            text: "Tăng ma sát có ích (khía rãnh đế giày, lốp xe, má phanh) và giảm ma sát có hại (dùng ổ bi, tra dầu mỡ bôi trơn xích xe đạp).",
          },
        ],
      },
    ],
  },

  // ===== 4. KHTN 6 — TỈ LỆ THỂ TÍCH OXYGEN TRONG KHÔNG KHÍ =====
  "khtn6-oxygen-khong-khi": {
    theory: [
      {
        heading: "1. Thành phần không khí & Vai trò của Oxygen",
        type: "concept",
        body: "Không khí là một hỗn hợp khí đồng nhất bao quanh Trái Đất, có vai trò thiết yếu trong việc duy trì sự sống và sự cháy.",
        points: [
          {
            label: "Thành phần thể tích không khí khô",
            text: "Khoảng 78% nitrogen (N₂), khoảng 21% oxygen (O₂) và khoảng 1% các khí khác (argon, hơi nước, carbon dioxide CO₂...).",
          },
          {
            label: "Tính chất của Oxygen (O₂)",
            text: "Là chất khí không màu, không mùi, không vị, ít tan trong nước, nặng hơn không khí một chút; oxygen duy trì sự hô hấp và sự cháy (bản thân O₂ không tự cháy).",
          },
          {
            label: "Nguyên lý thí nghiệm úp ống lên nến",
            text: "Khi nến cháy trong ống úp ngược, lượng O₂ giảm dần làm ngọn lửa yếu rồi tắt; khi khí nguội về nhiệt độ phòng, áp suất trong ống giảm hơn áp suất khí quyển bên ngoài nên chất lỏng dâng lên chiếm xấp xỉ 1/5 thể tích không khí ban đầu.",
          },
        ],
      },
      {
        heading: "2. Tỉ lệ ước lượng & Điều kiện thí nghiệm",
        type: "formula",
        formulas: [
          {
            expression: "V(O₂) ≈ 1/5 · V(không khí)   (khoảng 21% thể tích)",
            meaning: "Tỉ lệ thể tích oxygen trong không khí khô ngoài tự nhiên",
            condition:
              "Cần để hệ nguội hoàn toàn về nhiệt độ phòng trước khi đọc mực chất lỏng dâng lên trong ống chia 5 vạch.",
          },
        ],
      },
      {
        heading: "3. Điểm dễ nhầm lẫn & Giới hạn khoa học của thí nghiệm",
        type: "pitfall",
        points: [
          {
            label: "Thí nghiệm đốt nến chỉ cho kết quả GẦN ĐÚNG",
            text: "Không dùng thí nghiệm úp cốc lên nến để khẳng định đo được chính xác 21,0% O₂, vì: (1) Nến cháy sinh ra khí CO₂ chiếm lại một phần thể tích (nên trong thí nghiệm chuẩn dùng dung dịch kiềm loãng để hấp thụ CO₂); (2) Nến tắt khi O₂ giảm xuống còn ~14–16% chứ chưa hết hoàn toàn; (3) Không khí giãn nở khi nóng và co lại khi nguội ảnh hưởng mạnh đến mực nước.",
          },
          {
            label: "Bảo vệ bầu không khí",
            text: "Trồng nhiều cây xanh (quang hợp giải phóng O₂ và hấp thụ CO₂), hạn chế đốt rác thải và giảm khí thải động cơ để phòng chống ô nhiễm không khí.",
          },
        ],
      },
    ],
  },

  // ===== 5. KHTN 6 — HÒA TAN CHẤT RẮN & TÁCH CHẤT KHỎI HỖN HỢP =====
  "khtn6-hoa-tan-tach-chat": {
    theory: [
      {
        heading: "1. Hỗn hợp, Dung dịch & Nguyên tắc tách chất",
        type: "concept",
        body: "Hai hay nhiều chất trộn lẫn vào nhau tạo thành hỗn hợp. Muốn tách riêng từng chất khỏi hỗn hợp, ta dựa vào sự khác nhau về tính chất vật lý của chúng (tính tan, kích thước hạt, nhiệt độ bay hơi...).",
        points: [
          {
            label: "Hỗn hợp đồng nhất (Dung dịch)",
            text: "Có thành phần giống nhau tại mọi vị trí trong toàn bộ hỗn hợp (ví dụ: muối ăn tan hoàn toàn trong nước tạo dung dịch nước muối trong suốt).",
          },
          {
            label: "Hỗn hợp không đồng nhất",
            text: "Thành phần không giống nhau ở các vị trí khác nhau (ví dụ: hỗn hợp cát lẫn nước tạo huyền phù đục rồi lắng xuống đáy).",
          },
          {
            label: "Quy trình tách hỗn hợp muối ăn và cát",
            text: "Bước 1: Hòa tan hỗn hợp vào nước (muối tan, cát không tan) → Bước 2: Lọc qua giấy lọc giữ lại cát trên phễu, thu nước muối đi qua → Bước 3: Cô cạn dung dịch nước muối làm nước bay hơi, thu lại muối ăn kết tinh.",
          },
        ],
      },
      {
        heading: "2. Chọn phương pháp tách chất theo tính chất vật lý",
        type: "formula",
        formulas: [
          {
            expression: "Phương pháp Lọc",
            meaning: "Tách chất rắn KHÔNG TAN ra khỏi chất lỏng",
            condition: "Rót chất lỏng dọc theo đũa thủy tinh, không đổ quá mép giấy lọc.",
          },
          {
            expression: "Phương pháp Cô cạn",
            meaning: "Tách chất rắn TAN (khó bay hơi) ra khỏi dung môi lỏng dễ bay hơi",
            condition: "Đun nhẹ trong bát sứ, khuấy đều lúc gần cạn và ngừng đun khi muối vừa kết tinh ẩm.",
          },
          {
            expression: "Phương pháp Chiết",
            meaning: "Tách hai chất lỏng không tan vào nhau và có khối lượng riêng khác nhau (ví dụ: dầu ăn và nước)",
            condition: "Sử dụng phễu chiết có khóa vặn xả lớp chất lỏng nặng hơn ở phía dưới.",
          },
        ],
      },
      {
        heading: "3. Điểm dễ nhầm lẫn & Ứng dụng thực tế",
        type: "pitfall",
        points: [
          {
            label: "Lọc không tách được muối tan trong nước",
            text: "Các hạt muối khi đã hòa tan có kích thước cực nhỏ nên đi xuyên qua lỗ giấy lọc cùng nước; chỉ có thể tách muối khỏi nước bằng phương pháp cô cạn (hoặc chưng cất).",
          },
          {
            label: "Phân biệt sản phẩm sau cô cạn",
            text: "Muối thu được sau khi lọc và cô cạn hỗn hợp cát – muối là muối ăn kết tinh (không khẳng định là 'muối tinh khiết 100%' vì vẫn có thể lẫn lượng vết tạp chất tan trong cát hoặc nước).",
          },
          {
            label: "Ứng dụng đời sống",
            text: "Lọc nước giếng khoan qua bể cát – than hoạt tính, phơi nước biển trên ruộng muối để làm bay hơi nước thu muối hạt.",
          },
        ],
      },
    ],
  },

  // ===== 6. KHTN 6 — KÍNH LÚP & KÍNH HIỂN VI QUANG HỌC =====
  "khtn6-kinh-hien-vi": {
    theory: [
      {
        heading: "1. Phân biệt chức năng Kính lúp và Kính hiển vi quang học",
        type: "concept",
        body: "Mắt thường không thể nhìn rõ các chi tiết quá nhỏ (như tế bào, vi khuẩn). Tùy kích thước mẫu vật mà ta chọn kính lúp hay kính hiển vi quang học.",
        points: [
          {
            label: "Kính lúp cầm tay (3x – 20x)",
            text: "Gồm một thấu kính hội tụ dùng quan sát bề mặt ngoài của vật nhỏ (gân lá, côn trùng nhỏ, chữ in nhỏ). Thao tác lấy nét: đặt kính sát mẫu rồi từ từ dịch chuyển kính ra xa đến khi thấy ảnh rõ nét.",
          },
          {
            label: "Kính hiển vi quang học (40x – 1000x)",
            text: "Gồm hệ thống chiếu sáng, bàn kính có kẹp giữ tiêu bản, mâm xoay gắn các vật kính (4x, 10x, 40x...), thị kính (10x) và hai cặp ốc điều chỉnh: ốc sơ cấp (di chuyển nhanh) và ốc vi cấp (tinh chỉnh sắc nét).",
          },
          {
            label: "Nguyên tắc vàng khi dùng kính hiển vi",
            text: "Luôn bắt đầu bằng vật kính có độ phóng đại NHỎ NHẤT (4x hoặc 10x), mắt nhìn từ bên ngoài khi hạ vật kính xuống sát tiêu bản rồi mới nhìn vào thị kính vặn nâng dần lên để tìm ảnh.",
          },
        ],
      },
      {
        heading: "2. Công thức tính độ phóng đại của kính hiển vi quang học",
        type: "formula",
        formulas: [
          {
            expression: "Độ phóng đại tổng = Độ phóng đại thị kính × Độ phóng đại vật kính",
            meaning: "Xác định số lần ảnh được phóng to so với kích thước thật của mẫu vật",
            units: "Ví dụ: Thị kính 10x × Vật kính 4x = 40x; Thị kính 10x × Vật kính 40x = 400x",
            condition: "Ảnh nhìn thấy qua kính hiển vi quang học bị đảo ngược (trên–dưới, trái–phải) so với tiêu bản đặt trên bàn kính.",
          },
        ],
      },
      {
        heading: "3. Điểm dễ nhầm lẫn & Bảo quản dụng cụ",
        type: "pitfall",
        points: [
          {
            label: "Không vặn ốc sơ cấp mạnh khi đang ở vật kính 40x",
            text: "Vật kính 40x có chiều dài ống lớn nên khoảng cách tới tiêu bản rất hẹp. Nếu vặn ốc sơ cấp hạ xuống mà không nhìn từ bên hông sẽ đâm vỡ lamen và trầy thấu kính vật kính; ở vật kính 40x chỉ tinh chỉnh nhẹ bằng ốc vi cấp.",
          },
          {
            label: "Không hướng gương vào trực tiếp Mặt Trời",
            text: "Với kính hiển vi dùng gương phản chiếu ánh sáng tự nhiên, tuyệt đối không hứng ánh nắng chói trực tiếp vào mắt vì có thể gây hỏng võng mạc.",
          },
        ],
      },
    ],
  },

  // ===== 7. KHTN 6 — QUAN SÁT TẾ BÀO THỰC VẬT & ĐỘNG VẬT =====
  "khtn6-quan-sat-te-bao": {
    theory: [
      {
        heading: "1. Tế bào — Đơn vị cơ bản của sự sống",
        type: "concept",
        body: "Mọi cơ thể sống đều được cấu tạo từ tế bào. Dưới kính hiển vi quang học (100x – 400x), ta có thể nhận diện các thành phần chính của tế bào nhân thực ở thực vật và động vật.",
        points: [
          {
            label: "Ba thành phần chung của cả tế bào thực vật & động vật",
            text: "Màng tế bào (bao bọc, kiểm soát trao đổi chất), Tế bào chất (chứa các bào quan, nơi diễn ra hoạt động sống) và Nhân tế bào (điều khiển mọi hoạt động sống của tế bào).",
          },
          {
            label: "Điểm khác biệt đặc trưng ở tế bào thực vật",
            text: "Có THÀNH TẾ BÀO bằng cellulose bao bên ngoài màng tế bào giúp tế bào thực vật có hình dạng đa giác cứng cáp, ổn định (trong khi tế bào động vật không có thành tế bào nên hình dạng mềm, thay đổi linh hoạt). Các tế bào xanh ở lá còn có lục lạp chứa diệp lục để quang hợp.",
          },
          {
            label: "Kỹ thuật nhuộm tiêu bản",
            text: "Tế bào sống thường trong suốt khó thấy nhân; dùng dung dịch iodine loãng (nhuộm nâu vàng tế bào biểu bì hành) hoặc xanh methylene (nhuộm xanh đậm nhân tế bào niêm mạc miệng) để tăng độ tương phản.",
          },
        ],
      },
      {
        heading: "2. Quy trình chuẩn làm tiêu bản tạm thời",
        type: "formula",
        formulas: [
          {
            expression: "Tách lớp biểu bì mỏng → Trải phẳng trong giọt nước → Đậy lamen nghiêng 45° → Nhuộm màu",
            meaning: "4 bước chuẩn hạn chế chồng lớp tế bào và tránh bọt khí che khuất thị trường kính",
            condition: "Hạ lamen từ từ theo góc nghiêng khoảng 45° chạm mép giọt nước rồi mới buông nhẹ; dùng giấy thấm hút dung dịch dư ở mép đối diện.",
          },
        ],
      },
      {
        heading: "3. Điểm dễ nhầm lẫn & Lưu ý sinh học",
        type: "pitfall",
        points: [
          {
            label: "Tế bào biểu bì vảy hành tây KHÔNG có lục lạp",
            text: "Nhiều học sinh nhầm tưởng mọi tế bào thực vật đều có lục lạp màu xanh. Thực tế củ hành nằm dưới đất không quang hợp nên tế bào biểu bì vảy hành không chứa lục lạp (muốn xem lục lạp cần quan sát tế bào thịt lá hoặc lá rong đuôi chó).",
          },
          {
            label: "Phân biệt bọt khí với tế bào",
            text: "Bọt khí do đậy lamen thả thẳng 0° thường có dạng hình tròn viền đen rất dày, bên trong trống rỗng và không có nhân.",
          },
        ],
      },
    ],
  },

  // ===== 8. KHTN 6 — QUAN SÁT NGUYÊN SINH VẬT & VI KHUẨN SỮA CHUA =====
  "khtn6-vi-khuan-nguyen-sinh": {
    theory: [
      {
        heading: "1. Phân biệt Nguyên sinh vật và Vi khuẩn",
        type: "concept",
        body: "Cả nguyên sinh vật và vi khuẩn đều có kích thước hiển vi, nhưng thuộc hai giới sinh vật rất khác nhau về cấu tạo tế bào và kích thước.",
        points: [
          {
            label: "Nguyên sinh vật (Sinh vật nhân thực, đa số đơn bào)",
            text: "Gồm trùng giày (di chuyển bằng lông bơi), trùng roi xanh (di chuyển bằng roi bơi, có diệp lục tự tổng hợp chất hữu cơ), trùng biến hình... Kích thước khoảng vài chục đến vài trăm μm, sống nhiều ở nước ao hồ.",
          },
          {
            label: "Vi khuẩn (Sinh vật nhân sơ, đơn bào)",
            text: "Chưa có màng nhân hoàn chỉnh, kích thước siêu nhỏ chỉ khoảng 1 – 5 μm. Có 3 hình dạng phổ biến: hình que (trực khuẩn), hình cầu (cầu khuẩn) và hình xoắn (xoắn khuẩn).",
          },
          {
            label: "Vi khuẩn lactic trong sữa chua",
            text: "Quá trình lên men sữa chua nhờ các vi khuẩn có lợi như trực khuẩn Lactobacillus (hình que) và liên cầu khuẩn Streptococcus thermophilus (chuỗi hình cầu) chuyển hóa đường sữa thành lactic acid.",
          },
        ],
      },
      {
        heading: "2. Tỉ lệ kích thước & Yêu cầu độ phóng đại quan sát",
        type: "formula",
        formulas: [
          {
            expression: "1 mm = 1 000 μm   |   Nguyên sinh vật: 30 – 300 μm   |   Vi khuẩn: 1 – 5 μm",
            meaning: "Nguyên sinh vật lớn gấp hàng chục đến hàng trăm lần vi khuẩn",
            units: "μm (micrômét): đơn vị đo kích thước tế bào và vi sinh vật",
            condition:
              "Quan sát nguyên sinh vật sống ở 100x – 400x (có thể thêm vài sợi bông để làm chậm tốc độ bơi). Quan sát hình dạng vi khuẩn cần làm tiêu bản cố định, nhuộm xanh methylene và phóng đại lớn (400x – 1000x vật kính dầu).",
          },
        ],
      },
      {
        heading: "3. Điểm dễ nhầm lẫn & Vai trò trong đời sống",
        type: "pitfall",
        points: [
          {
            label: "Giới hạn của kính hiển vi quang học phổ thông",
            text: "Với kính hiển vi quang học ở trường THCS (400x), chỉ thấy được hình dạng ngoài chấm/que nhỏ của vi khuẩn sau khi nhuộm màu — KHÔNG thể nhìn rõ các bào quan hay cấu trúc bên trong tế bào vi khuẩn (cần kính hiển vi điện tử).",
          },
          {
            label: "Không phải mọi vi khuẩn đều có hại",
            text: "Phần lớn vi khuẩn có ích cho tự nhiên và con người: phân giải xác sinh vật làm giàu đất, cố định đạm, lên men thực phẩm (sữa chua, dưa muối, nước mắm) và hỗ trợ tiêu hóa trong đường ruột.",
          },
        ],
      },
    ],
  },

  // ===== 9. TOÁN 6 — TRỤC ĐỐI XỨNG & TÂM ĐỐI XỨNG CỦA HÌNH PHẲNG =====
  "toan6-tinh-doi-xung": {
    theory: [
      {
        heading: "1. Khái niệm Trục đối xứng và Tâm đối xứng",
        type: "concept",
        body: "Tính đối xứng xuất hiện phổ biến trong hình học, kiến trúc và thiên nhiên, được nhận biết trực quan qua hai phép biến hình cơ bản: gấp đôi hình và quay hình 180°.",
        points: [
          {
            label: "Hình có trục đối xứng",
            text: "Một đường thẳng d là trục đối xứng của hình (H) nếu khi gấp đôi hình (H) theo đường thẳng d thì hai phần của hình chồng khít lên nhau.",
          },
          {
            label: "Hình có tâm đối xứng",
            text: "Một điểm O là tâm đối xứng của hình (H) nếu khi quay hình (H) quanh điểm O đúng nửa vòng (góc 180°) thì hình thu được chồng khít với chính hình ban đầu.",
          },
        ],
      },
      {
        heading: "2. Bảng tổng hợp tính đối xứng của 8 hình phẳng cơ bản",
        type: "formula",
        formulas: [
          {
            expression: "Hình vuông: 4 trục ĐX   |   Lục giác đều: 6 trục ĐX   |   Hình tròn: Vô số trục ĐX",
            meaning: "Nhóm vừa có trục đối xứng vừa có tâm đối xứng (giao điểm các đường chéo / tâm hình tròn)",
          },
          {
            expression: "Hình chữ nhật (a ≠ b): 2 trục ĐX   |   Hình thoi (không vuông): 2 trục ĐX",
            meaning: "Vừa có 2 trục đối xứng, vừa có tâm đối xứng O là giao điểm hai đường chéo",
          },
          {
            expression: "Tam giác đều: 3 trục ĐX (KHÔNG có tâm ĐX)   |   Hình thang cân: 1 trục ĐX (KHÔNG có tâm ĐX)",
            meaning: "Nhóm CHỈ có trục đối xứng, khi quay 180° bị lộn ngược không chồng khít",
          },
          {
            expression: "Hình bình hành tổng quát: 0 trục ĐX (CÓ tâm ĐX O)",
            meaning: "Nhóm CHỈ có tâm đối xứng (giao điểm hai đường chéo), gấp theo hướng nào cũng lệch",
          },
        ],
      },
      {
        heading: "3. Điểm dễ nhầm lẫn & Ứng dụng thực tế",
        type: "pitfall",
        points: [
          {
            label: "Đường chéo hình chữ nhật KHÔNG phải trục đối xứng",
            text: "Chỉ khi hình chữ nhật là hình vuông (a = b) thì hai đường chéo mới là trục đối xứng. Với hình chữ nhật có chiều dài khác chiều rộng, gấp theo đường chéo hai nửa sẽ bị lệch nhau.",
          },
          {
            label: "Đừng nhầm Hình bình hành và Tam giác đều",
            text: "Tam giác đều có 3 trục đối xứng nhưng không có tâm đối xứng; ngược lại hình bình hành tổng quát không có trục đối xứng nhưng lại có tâm đối xứng.",
          },
          {
            label: "Ứng dụng thực tế",
            text: "Cắt giấy thủ công, thiết kế hoa văn, kiến trúc công trình cân đối, chế tạo cánh quạt, bánh xe và logo thương hiệu.",
          },
        ],
      },
    ],
  },

  // ===== 10. TOÁN 6 — PHÉP THỬ NGHIỆM, SỰ KIỆN & XÁC SUẤT THỰC NGHIỆM =====
  "toan6-xac-suat-thuc-nghiem": {
    theory: [
      {
        heading: "1. Phép thử nghiệm, Kết quả có thể và Sự kiện",
        type: "concept",
        body: "Trong đời sống có nhiều hoạt động lặp lại nhiều lần nhưng không đoán trước chắc chắn kết quả từng lần (như tung đồng xu, gieo xúc xắc, rút thăm). Toán học gọi đó là các phép thử nghiệm ngẫu nhiên.",
        points: [
          {
            label: "Tập hợp các kết quả có thể xảy ra",
            text: "Khi tung đồng xu cân đối, đồng chất: {S, N} (2 kết quả có thể). Khi gieo xúc xắc 6 mặt cân đối, đồng chất: {1, 2, 3, 4, 5, 6} (6 kết quả có thể).",
          },
          {
            label: "Sự kiện (biến cố)",
            text: "Là một hiện tượng gắn với kết quả của phép thử (ví dụ: sự kiện 'Xuất hiện mặt chẵn chấm' xảy ra khi xúc xắc ra 2, 4 hoặc 6; không xảy ra khi ra 1, 3 hoặc 5).",
          },
          {
            label: "Xu hướng ổn định khi số lần thử lớn",
            text: "Khi số lần thử N còn nhỏ (5–10 lần), tỉ số k/N có thể lệch nhiều; nhưng khi N tăng lên rất lớn (200, 1 000 lần), xác suất thực nghiệm có xu hướng dao động ổn định quanh một giá trị đặc trưng (ví dụ gần 0,5 với mặt Sấp của đồng xu cân đối).",
          },
        ],
      },
      {
        heading: "2. Công thức tính Xác suất thực nghiệm",
        type: "formula",
        formulas: [
          {
            expression: "Xác suất thực nghiệm của sự kiện A = k / N",
            meaning: "Tỉ số giữa số lần sự kiện A xảy ra (k) và tổng số lần thực hiện phép thử (N)",
            units: "Có thể viết dưới dạng phân số tối giản, số thập phân hoặc tỉ số phần trăm (%)",
            condition: "Luôn thỏa mãn 0 ≤ k ≤ N nên xác suất thực nghiệm luôn nằm trong đoạn từ 0 (0%) đến 1 (100%).",
          },
        ],
      },
      {
        heading: "3. Điểm dễ nhầm lẫn & Ứng dụng thực tế",
        type: "pitfall",
        points: [
          {
            label: "Xác suất thực nghiệm phụ thuộc vào từng đợt thử",
            text: "Cùng tung đồng xu 20 lần nhưng bạn A có thể ra 9 mặt Sấp (9/20 = 45%) còn bạn B ra 12 mặt Sấp (12/20 = 60%). Điều này hoàn toàn bình thường vì mỗi đợt thử là ngẫu nhiên.",
          },
          {
            label: "Mỗi lần tung là độc lập",
            text: "Nếu tung đồng xu cân đối 3 lần liên tiếp đều ra mặt Sấp, thì lần tung thứ 4 khả năng ra Sấp hay Ngửa vẫn cân bằng như nhau, không có chuyện 'chắc chắn phải ra Ngửa'.",
          },
          {
            label: "Ứng dụng thực tế",
            text: "Kiểm tra tỉ lệ sản phẩm đạt chuẩn trong nhà máy, dự báo thời tiết, khảo sát thói quen giao thông và phân tích dữ liệu thống kê.",
          },
        ],
      },
    ],
  },
};
