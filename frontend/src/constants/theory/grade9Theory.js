/**
 * Dữ liệu lý thuyết trọng tâm (Tab 1) cho toàn bộ 14 bài học Lớp 9
 * (9 bài KHTN 9 + 5 bài Toán 9).
 */

export const GRADE_9_THEORY = {
  // ===== 1. KHTN 9 — ĐỘNG NĂNG, THẾ NĂNG & CƠ NĂNG =====
  "khtn9-co-nang": {
    theory: [
      {
        heading: "1. Khái niệm Động năng, Thế năng trọng trường & Cơ năng",
        type: "concept",
        body: "Cơ năng của một vật bằng tổng động năng và thế năng của vật đó. Trong quá trình chuyển động, động năng và thế năng có thể chuyển hóa qua lại cho nhau.",
        points: [
          {
            label: "Động năng (W_đ)",
            text: "Là năng lượng mà vật có được do chuyển động; phụ thuộc vào khối lượng m và bình phương tốc độ v của vật.",
          },
          {
            label: "Thế năng trọng trường (W_t)",
            text: "Là năng lượng vật có được khi ở độ cao h so với mốc thế năng đã chọn (thường chọn mặt đất); phụ thuộc vào trọng lượng P và độ cao h.",
          },
          {
            label: "Bảo toàn cơ năng & Ảnh hưởng của lực cản/ma sát",
            text: "Khi bỏ qua ma sát và lực cản không khí, cơ năng W = W_đ + W_t được bảo toàn. Khi có ma sát, cơ năng giảm dần nhưng KHÔNG biến mất mà chuyển hóa một phần thành nội năng (nhiệt năng) làm nóng vật và môi trường.",
          },
        ],
      },
      {
        heading: "2. Công thức Động năng, Thế năng, Cơ năng & Công cơ học",
        type: "formula",
        formulas: [
          {
            expression: "W_đ = (1/2) · m · v²",
            meaning: "Động năng của vật khối lượng m chuyển động với tốc độ v",
            units: "m: kg; v: m/s → W_đ: Jun (J)",
          },
          {
            expression: "W_t = P · h = 10 · m · h   |   W = W_đ + W_t",
            meaning: "Thế năng trọng trường (W_t) và Cơ năng (W) của vật",
            units: "P: trọng lượng (N); h: độ cao so với mốc thế năng (m) → W_t, W: Jun (J)",
          },
          {
            expression: "A = F · s   |   P_công suất = A / t",
            meaning: "Công cơ học A (J) khi lực F không đổi cùng hướng chuyển dời s (m) và công suất P (W = J/s)",
          },
        ],
      },
      {
        heading: "3. Điểm dễ nhầm lẫn & Ứng dụng thực tế",
        type: "pitfall",
        points: [
          {
            label: "Cơ năng không 'biến mất' khi có ma sát",
            text: "Khi con lắc dao động tắt dần trong không khí hoặc xe trượt dừng lại, tổng năng lượng toàn phần vẫn bảo toàn: phần cơ năng giảm đi đúng bằng phần năng lượng chuyển hóa thành nội năng (nhiệt năng) do ma sát.",
          },
          {
            label: "Ứng dụng thực tế",
            text: "Nhà máy thủy điện (thế năng nước hồ chứa → động năng dòng chảy quay tua-bin → điện năng), tàu lượn siêu tốc, búa máy đóng cọc.",
          },
        ],
      },
    ],
  },

  // ===== 2. KHTN 9 — ĐỊNH LUẬT OHM, MẠCH NỐI TIẾP – SONG SONG, CÔNG SUẤT & ĐIỆN NĂNG =====
  "khtn9-dinh-luat-ohm": {
    theory: [
      {
        heading: "1. Điện trở, Định luật Ohm & Hai cách mắc đoạn mạch",
        type: "concept",
        body: "Điện trở R đặc trưng cho mức độ cản trở dòng điện của dây dẫn (R = ρ · l / S). Định luật Ohm cho biết mối liên hệ tỉ lệ giữa cường độ dòng điện, hiệu điện thế và điện trở.",
        points: [
          {
            label: "Định luật Ohm",
            text: "Cường độ dòng điện chạy qua dây dẫn tỉ lệ thuận với hiệu điện thế đặt vào hai đầu dây dẫn và tỉ lệ nghịch với điện trở của dây.",
          },
          {
            label: "Đoạn mạch mắc NỐI TIẾP",
            text: "Cường độ dòng điện như nhau tại mọi điểm (I = I₁ = I₂); hiệu điện thế tổng bằng tổng các hiệu điện thế thành phần (U = U₁ + U₂); điện trở tương đương R_tđ = R₁ + R₂ (lớn hơn từng điện trở thành phần).",
          },
          {
            label: "Đoạn mạch mắc SONG SONG",
            text: "Hiệu điện thế hai đầu các nhánh bằng nhau (U = U₁ = U₂); dòng điện mạch chính bằng tổng các dòng điện nhánh (I = I₁ + I₂); điện trở tương đương 1/R_tđ = 1/R₁ + 1/R₂ (nhỏ hơn từng điện trở thành phần).",
          },
        ],
      },
      {
        heading: "2. Hệ thống công thức Định luật Ohm, Công suất & Điện năng",
        type: "formula",
        formulas: [
          {
            expression: "I = U / R   ⇔   U = I · R   |   R = ρ · (l / S)",
            meaning: "Định luật Ohm và công thức điện trở của dây dẫn hình trụ đồng chất",
            units: "U (V), I (A), R (Ω); ρ: điện trở suất (Ω·m); l: chiều dài (m); S: tiết diện (m²)",
            condition: "Áp dụng cho đoạn mạch chỉ chứa điện trở thuần ở nhiệt độ không đổi (R = hằng số).",
          },
          {
            expression: "P = U · I = I² · R = U² / R   (W)",
            meaning: "Công suất điện (P): đặc trưng cho tốc độ tiêu thụ điện năng trong 1 giây",
          },
          {
            expression: "W = P · t = U · I · t   (J hoặc kWh)",
            meaning: "Năng lượng điện tiêu thụ (điện năng) trong thời gian t",
            units: "1 kWh (1 'số điện') = 1 000 W × 3 600 s = 3 600 000 J = 3,6 MJ",
          },
        ],
      },
      {
        heading: "3. Điểm dễ nhầm lẫn & Ứng dụng thực tế",
        type: "pitfall",
        points: [
          {
            label: "Phân biệt Công suất điện (W) và Điện năng tiêu thụ (kWh / J)",
            text: "Công suất P ghi trên thiết bị (ví dụ bóng đèn 220V – 20W) cho biết tốc độ tiêu thụ điện; còn tiền điện hàng tháng tính theo ĐIỆN NĂNG W = P · t (số kWh sử dụng).",
          },
          {
            label: "Mạch điện gia đình mắc SONG SONG",
            text: "Các thiết bị trong nhà (đèn, quạt, tivi) đều mắc song song vào mạng điện 220V để mỗi thiết bị hoạt động đúng hiệu điện thế định mức và bật/tắt độc lập nhau.",
          },
        ],
      },
    ],
  },

  // ===== 3. KHTN 9 — CẢM ỨNG ĐIỆN TỪ & DÒNG ĐIỆN XOAY CHIỀU =====
  "khtn9-cam-ung-dien-tu": {
    theory: [
      {
        heading: "1. Hiện tượng Cảm ứng điện từ & Dòng điện xoay chiều",
        type: "concept",
        body: "Hiện tượng xuất hiện dòng điện cảm ứng trong cuộn dây dẫn kín khi số đường sức từ xuyên qua tiết diện S của cuộn dây (từ thông) biến thiên gọi là hiện tượng cảm ứng điện từ (Faraday).",
        points: [
          {
            label: "Điều kiện xuất hiện dòng điện cảm ứng",
            text: "CHỈ xuất hiện khi số đường sức từ xuyên qua tiết diện cuộn dây dẫn kín BIẾN THIÊN (tăng lên hoặc giảm xuống) — ví dụ khi đưa nam châm lại gần/ra xa cuộn dây hoặc quay cuộn dây trong từ trường.",
          },
          {
            label: "Nguyên tắc tạo dòng điện xoay chiều (AC)",
            text: "Khi quay khung dây dẫn kín liên tục trong từ trường (hoặc quay nam châm trước cuộn dây cố định), số đường sức từ xuyên qua cuộn dây luân phiên tăng rồi giảm đều đặn → dòng điện cảm ứng luân phiên đổi chiều tạo ra dòng điện xoay chiều.",
          },
          {
            label: "Tác dụng của dòng điện xoay chiều",
            text: "Gồm tác dụng nhiệt, tác dụng phát sáng, tác dụng từ và tác dụng sinh lý; có ưu thế lớn là dễ dàng tăng/hạ điện áp bằng máy biến áp để truyền tải điện năng đi xa ít hao phí.",
          },
        ],
      },
      {
        heading: "2. Điều kiện định tính & Chiều dòng điện cảm ứng",
        type: "formula",
        formulas: [
          {
            expression: "Số đường sức từ xuyên qua mạch kín BIẾN THIÊN  ⇒  Xuất hiện dòng điện cảm ứng",
            meaning: "Tốc độ biến thiên càng nhanh (đưa nam châm nhanh hơn / quay nhanh hơn) thì cường độ dòng điện cảm ứng càng lớn",
            condition: "Nếu nam châm đứng yên so với cuộn dây (không có sự biến thiên số đường sức từ) thì I_cảm ứng = 0.",
          },
        ],
      },
      {
        heading: "3. Điểm dễ nhầm lẫn & Ứng dụng thực tế",
        type: "pitfall",
        points: [
          {
            label: "Đặt nam châm rất mạnh đứng yên cạnh cuộn dây KHÔNG tạo ra dòng điện",
            text: "Dòng điện cảm ứng phụ thuộc vào SỰ BIẾN THIÊN của từ trường xuyên qua mạch kín, không phải chỉ có nam châm đặt gần là có điện.",
          },
          {
            label: "Ứng dụng thực tế",
            text: "Máy phát điện xoay chiều (đinamô xe đạp, nhà máy thủy điện – nhiệt điện – điện gió), bếp từ, sạc không dây và máy biến áp.",
          },
        ],
      },
    ],
  },

  // ===== 4. KHTN 9 — KHÚC XẠ, PHẢN XẠ TOÀN PHẦN, TÁN SẮC & THẤU KÍNH =====
  "khtn9-quang-hoc-thau-kinh": {
    theory: [
      {
        heading: "1. Bốn hiện tượng quang học cốt lõi ở Lớp 9",
        type: "concept",
        body: "Ánh sáng truyền thẳng trong một môi trường trong suốt và đồng tính, nhưng khi gặp mặt phân cách giữa hai môi trường khác nhau hoặc đi qua lăng kính, thấu kính sẽ tuân theo các định luật quang học riêng.",
        points: [
          {
            label: "1. Khúc xạ ánh sáng",
            text: "Tia sáng truyền xiên góc qua mặt phân cách hai môi trường trong suốt khác nhau bị gãy khúc tại mặt phân cách (định luật Snell: n₁·sin i = n₂·sin r).",
          },
          {
            label: "2. Phản xạ toàn phần",
            text: "Xảy ra khi ánh sáng truyền từ môi trường chiết suất LỚN sang môi trường chiết suất NHỎ (n₁ > n₂) với góc tới i ≥ i_gh (sin i_gh = n₂/n₁): toàn bộ tia sáng bị phản xạ trở lại môi trường cũ, không còn tia khúc xạ.",
          },
          {
            label: "3. Tán sắc ánh sáng trắng qua lăng kính",
            text: "Ánh sáng trắng là hỗn hợp của vô số ánh sáng đơn sắc có màu biến thiên liên tục từ đỏ đến tím (tia đỏ lệch ít nhất, tia tím lệch nhiều nhất qua lăng kính).",
          },
          {
            label: "4. Thấu kính hội tụ & Thấu kính phân kì",
            text: "Thấu kính hội tụ (rìa mỏng) cho ảnh thật ngược chiều khi d > f và ảnh ảo cùng chiều lớn hơn vật khi d < f. Thấu kính phân kì (rìa dày) luôn cho ảnh ảo cùng chiều, nhỏ hơn vật và nằm trong khoảng tiêu cự.",
          },
        ],
      },
      {
        heading: "2. Các công thức Quang học chuẩn",
        type: "formula",
        formulas: [
          {
            expression: "n₁ · sin i = n₂ · sin r   |   sin i_gh = n₂ / n₁  (khi n₁ > n₂)",
            meaning: "Định luật khúc xạ ánh sáng và góc tới hạn phản xạ toàn phần i_gh",
            units: "n: chiết suất tuyệt đối của môi trường (không khí n ≈ 1; nước n ≈ 1,33; thủy tinh n ≈ 1,5)",
          },
          {
            expression: "Ba tia sáng đặc biệt qua thấu kính hội tụ: Qua quang tâm O truyền thẳng • Song song trục chính cho tia ló qua F' • Qua F cho tia ló song song trục chính",
            meaning: "Quy tắc dựng ảnh sắc nét của vật sáng đặt vuông góc trục chính qua thấu kính",
          },
        ],
      },
      {
        heading: "3. Điểm dễ nhầm lẫn & Ứng dụng thực tế",
        type: "pitfall",
        points: [
          {
            label: "Quang phổ ánh sáng trắng là dải màu LIÊN TỤC, không chỉ có 7 màu rời rạc",
            text: "7 màu 'đỏ – cam – vàng – lục – lam – chàm – tím' chỉ là 7 vùng màu chính quen gọi; thực tế ánh sáng trắng chứa vô số màu đơn sắc chuyển tiếp mượt mà liên tục.",
          },
          {
            label: "Phân biệt ảnh thật và ảnh ảo",
            text: "Ảnh thật hứng được trên màn chắn (do các tia ló thực sự hội tụ), còn ảnh ảo không hứng được trên màn chắn (do đường kéo dài của các tia ló cắt nhau).",
          },
          {
            label: "Ứng dụng thực tế",
            text: "Cáp quang truyền dữ liệu Internet tốc độ cao (phản xạ toàn phần), kính cận (thấu kính phân kì), kính lão & kính lúp (thấu kính hội tụ), máy ảnh và cầu vồng tự nhiên.",
          },
        ],
      },
    ],
  },

  // ===== 5. KHTN 9 — DÃY HOẠT ĐỘNG HÓA HỌC CỦA KIM LOẠI =====
  "khtn9-day-hoat-dong-kim-loai": {
    theory: [
      {
        heading: "1. Dãy hoạt động hóa học của kim loại & Ý nghĩa",
        type: "concept",
        body: "Dựa trên mức độ phản ứng của kim loại với nước, dung dịch acid và dung dịch muối, người ta sắp xếp các kim loại thành dãy hoạt động hóa học theo chiều mức độ hoạt động hóa học GIẢM DẦN từ trái sang phải.",
        points: [
          {
            label: "Thứ tự chuẩn của dãy hoạt động hóa học",
            text: "K, Na, Ca, Mg, Al, Zn, Fe, Pb, (H), Cu, Ag, Au.",
          },
          {
            label: "Ý nghĩa thực nghiệm của dãy",
            text: "(1) Kim loại kiềm/kiềm thổ (K, Na, Ca) phản ứng mạnh với nước ở nhiệt độ thường giải phóng H₂. (2) Kim loại đứng TRƯỚC (H) tác dụng với dung dịch HCl / H₂SO₄ loãng giải phóng khí H₂; kim loại đứng SAU (H) như Cu, Ag, Au không phản ứng. (3) Từ Mg trở đi, kim loại đứng trước đẩy được kim loại đứng sau ra khỏi dung dịch muối của nó.",
          },
        ],
      },
      {
        heading: "2. Các phản ứng đối chứng chuẩn an toàn trong phòng thí nghiệm",
        type: "formula",
        formulas: [
          {
            expression: "Mg + 2HCl → MgCl₂ + H₂↑  (mạnh)   >   Zn + 2HCl  (vừa)   >   Fe + 2HCl  (chậm)   |   Cu + HCl → không phản ứng",
            meaning: "So sánh tốc độ thoát bọt khí H₂ giúp sắp xếp thứ tự hoạt động Mg > Zn > Fe > (H) > Cu",
          },
          {
            expression: "Fe + CuSO₄ (xanh lam)  →  FeSO₄ (lục nhạt) + Cu ↓ (đỏ gạch)",
            meaning: "Sắt đẩy đồng ra khỏi dung dịch muối đồng(II) sulfate → chứng tỏ Fe hoạt động mạnh hơn Cu",
            condition: "Ngược lại, thả dây Cu vào dung dịch FeSO₄ thì KHÔNG xảy ra phản ứng.",
          },
        ],
      },
      {
        heading: "3. Điểm dễ nhầm lẫn & An toàn hóa chất",
        type: "pitfall",
        points: [
          {
            label: "Không đưa Sodium (Na) vào thí nghiệm cơ bản với HCl",
            text: "Kim loại kiềm Na phản ứng cực mạnh, tỏa nhiệt lớn dễ gây bắn dung dịch và nổ khí H₂ với nước và dung dịch acid; trong thí nghiệm thực hành cơ bản chỉ dùng Mg, Zn, Fe, Cu.",
          },
          {
            label: "Không dùng kim loại phản ứng với nước (K, Na, Ca) để đẩy kim loại trong dung dịch muối",
            text: "Khi cho Na vào dung dịch CuSO₄, Na tác dụng với nước trước tạo NaOH, sau đó NaOH mới tác dụng với CuSO₄ tạo kết tủa xanh Cu(OH)₂ chứ không tạo ra kim loại Cu.",
          },
        ],
      },
    ],
  },

  // ===== 6. KHTN 9 — CÁC HỢP CHẤT HỮU CƠ TIÊU BIỂU =====
  "khtn9-hop-chat-huu-co": {
    theory: [
      {
        heading: "1. Năm nhóm hợp chất hữu cơ trọng tâm Lớp 9",
        type: "concept",
        body: "Hợp chất hữu cơ là hợp chất của carbon (trừ CO, CO₂, muối carbonate, muối cyanide...). Trong phân tử hữu cơ, carbon luôn có hóa trị IV, hydrogen hóa trị I và oxygen hóa trị II.",
        points: [
          {
            label: "1. Alkane (Methane CH₄) & Alkene (Ethylene C₂H₄)",
            text: "Alkane chỉ chứa liên kết đơn C–C bền (phản ứng cháy, thế Cl₂). Alkene chứa liên kết đôi C=C nên có phản ứng cộng đặc trưng: LÀM MẤT MÀU dung dịch nước bromine màu da cam (phản ứng nhận biết alkene).",
          },
          {
            label: "2. Ethylic alcohol / Ethanol (C₂H₅OH)",
            text: "Chứa nhóm –OH đặc trưng; tan vô hạn trong nước, cháy tỏa nhiều nhiệt với ngọn lửa xanh nhạt (C₂H₅OH + 3O₂ → 2CO₂ + 3H₂O); tác dụng với kim loại Na giải phóng H₂.",
          },
          {
            label: "3. Acetic acid (CH₃COOH)",
            text: "Chứa nhóm –COOH; có đầy đủ tính chất của một acid yếu: làm quỳ tím hóa đỏ, tác dụng với base, oxide base, kim loại trước H và muối carbonate (tác dụng đá vôi CaCO₃ sủi bọt khí CO₂).",
          },
          {
            label: "4. Phản ứng Ester hóa",
            text: "Acetic acid tác dụng với Ethanol khi đun nóng có mặt H₂SO₄ đặc làm xúc tác tạo ra ester Ethyl acetate (CH₃COOC₂H₅) có mùi thơm dễ chịu, ít tan trong nước và nổi lên trên.",
          },
          {
            label: "5. Glucose (C₆H₁₂O₆)",
            text: "Chất rắn vị ngọt dễ tan trong nước; tham gia phản ứng tráng bạc với dung dịch AgNO₃ trong NH₃ tạo lớp bạc kim loại sáng bóng bám trên thành ống nghiệm và phản ứng lên men rượu.",
          },
        ],
      },
      {
        heading: "2. Các phương trình phản ứng đặc trưng cần nhớ",
        type: "formula",
        formulas: [
          {
            expression: "C₂H₄ + Br₂ (da cam)  →  C₂H₄Br₂ (không màu)",
            meaning: "Phản ứng cộng nhận biết Alkene (ethylene) với nước bromine",
          },
          {
            expression: "2CH₃COOH + CaCO₃  →  (CH₃COO)₂Ca + H₂O + CO₂↑",
            meaning: "Tính acid đặc trưng của giấm ăn (acetic acid 2–5%) hòa tan cặn đá vôi",
          },
          {
            expression: "CH₃COOH + C₂H₅OH  ⇌(H₂SO₄ đặc, t°)  CH₃COOC₂H₅ + H₂O",
            meaning: "Phản ứng Ester hóa thuận nghịch tạo Ethyl acetate thơm mùi trái cây",
            condition: "Cần xúc tác H₂SO₄ đặc và đun nóng nhẹ (cách thủy).",
          },
        ],
      },
      {
        heading: "3. Điểm dễ nhầm lẫn & An toàn thực nghiệm",
        type: "pitfall",
        points: [
          {
            label: "Không gán phản ứng tráng bạc cho mọi hợp chất hữu cơ",
            text: "Trong các chất học ở lớp 9, chỉ Glucose (chứa nhóm chức aldehyde) tham gia phản ứng tráng bạc; saccharose, tinh bột, ethanol hay acetic acid KHÔNG có phản ứng tráng bạc.",
          },
          {
            label: "An toàn hóa chất hữu cơ",
            text: "Hơi bromine rất độc, ethanol dễ cháy và H₂SO₄ đặc gây bỏng nặng; học sinh quan sát các thí nghiệm này trên mô phỏng số an toàn.",
          },
        ],
      },
    ],
  },

  // ===== 7. KHTN 9 — DI TRUYỀN MENDEL =====
  "khtn9-di-truyen-mendel": {
    theory: [
      {
        heading: "1. Phương pháp lai phân tích & Hai quy luật di truyền Mendel",
        type: "concept",
        body: "Gregor Mendel sử dụng đậu Hà Lan (tự thụ phấn nghiêm ngặt, có nhiều cặp tính trạng tương phản rõ rệt) để khám phá quy luật truyền đạt tính trạng từ thế hệ bố mẹ (P) sang các thế hệ con (F₁, F₂).",
        points: [
          {
            label: "Phân biệt Kiểu gene và Kiểu hình",
            text: "Kiểu gene là tổ hợp toàn bộ các allele trong tế bào (ví dụ AA, Aa, aa); Kiểu hình là tập hợp các tính trạng biểu hiện ra bên ngoài (ví dụ hạt vàng, hạt xanh). Trội hoàn toàn: cả AA và Aa đều biểu hiện kiểu hình trội.",
          },
          {
            label: "Quy luật phân li (Lai một cặp tính trạng)",
            text: "Mỗi tính trạng do một cặp nhân tố di truyền (allele) quy định. Khi giảm phân tạo giao tử, các thành viên của cặp allele phân li đồng đều về các giao tử (50% mang A, 50% mang a). Khi lai F₁ dị hợp Aa × Aa (trội hoàn toàn) cho F₂ tỉ lệ kiểu gene 1 AA : 2 Aa : 1 aa và kiểu hình 3 trội : 1 lặn.",
          },
          {
            label: "Quy luật phân li độc lập (Lai hai cặp tính trạng)",
            text: "Các cặp nhân tố di truyền (gene) nằm trên các cặp NST tương đồng khác nhau phân li độc lập với nhau trong quá trình phát sinh giao tử. Lai F₁: AaBb × AaBb (trội hoàn toàn) cho F₂ tỉ lệ kiểu hình 9 : 3 : 3 : 1 và xuất hiện biến dị tổ hợp.",
          },
        ],
      },
      {
        heading: "2. Sơ đồ lai & Điều kiện nghiệm đúng tỉ lệ Mendel",
        type: "formula",
        formulas: [
          {
            expression: "Lai 1 cặp tính trạng (P: AA × aa → F₁: Aa → F₂):   KG 1 : 2 : 1   |   KH 3 : 1",
            meaning: "Tỉ lệ chuẩn của quy luật phân li khi trội hoàn toàn",
          },
          {
            expression: "Lai 2 cặp tính trạng (AaBb × AaBb):   KH (3 : 1) × (3 : 1) = 9 : 3 : 3 : 1",
            meaning: "Tỉ lệ kiểu hình ở F₂ bằng tích các tỉ lệ của từng cặp tính trạng riêng rẽ",
            condition:
              "Điều kiện nghiệm đúng: bố mẹ thuần chủng, mỗi gene quy định một tính trạng, trội hoàn toàn, hai gene nằm trên hai cặp NST khác nhau và số lượng cá thể con thống kê đủ lớn.",
          },
        ],
      },
      {
        heading: "3. Điểm dễ nhầm lẫn & Ứng dụng chọn giống",
        type: "pitfall",
        points: [
          {
            label: "Tỉ lệ 3:1 và 9:3:3:1 là tỉ lệ THỐNG KÊ ở cỡ mẫu lớn",
            text: "Nếu chỉ gieo 4 hạt F₂ thì thực tế có thể không ra đúng 3 vàng : 1 xanh do sự ngẫu nhiên khi thụ tinh; chỉ khi số lượng cá thể con đủ lớn thì tỉ lệ thực nghiệm mới xấp xỉ 3:1 hoặc 9:3:3:1.",
          },
          {
            label: "Lai phân tích để kiểm tra kiểu gene thuần chủng",
            text: "Lai cá thể mang tính trạng trội (A_) với cá thể mang tính trạng lặn (aa): nếu đời con đồng tính (100% trội) thì cá thể trội là thuần chủng AA; nếu phân tính 1:1 thì là dị hợp Aa.",
          },
        ],
      },
    ],
  },

  // ===== 8. KHTN 9 — DNA, TÁI BẢN, PHIÊN MÃ, DỊCH MÃ & ĐỘT BIẾN GENE =====
  "khtn9-dna-phien-ma-dich-ma": {
    theory: [
      {
        heading: "1. Cấu trúc DNA & Dòng thông tin di truyền (DNA → mRNA → Protein)",
        type: "concept",
        body: "DNA (Deoxyribonucleic acid) là vật chất di truyền mang thông tin quy định mọi tính trạng của cơ thể, cấu tạo theo nguyên tắc đa phân từ 4 loại đơn phân nucleotide: A, T, G, C.",
        points: [
          {
            label: "Cấu trúc xoắn kép của DNA",
            text: "Gồm hai mạch polynucleotide xoắn đều song song ngược chiều nhau (5'→3' và 3'→5'), liên kết giữa hai mạch theo Nguyên tắc bổ sung (NTBS): A liên kết với T bằng 2 liên kết hydrogen; G liên kết với C bằng 3 liên kết hydrogen.",
          },
          {
            label: "Tái bản DNA (Nhân đôi DNA)",
            text: "Diễn ra trong nhân tế bào theo nguyên tắc bổ sung và nguyên tắc BÁN BẢO TOÀN (mỗi DNA con gồm 1 mạch cũ của mẹ và 1 mạch mới tổng hợp), tạo ra 2 phân tử DNA con giống hệt nhau và giống DNA mẹ.",
          },
          {
            label: "Phiên mã (Tổng hợp RNA) & Dịch mã (Tổng hợp chuỗi polypeptide)",
            text: "Phiên mã sử dụng MẠCH KHUÔN 3'→5' của gene để tổng hợp phân tử mRNA theo chiều 5'→3' (A_khuôn–U, T_khuôn–A, G–C, C–G). Dịch mã diễn ra tại RIBOSOME: cứ 3 nucleotide liên tiếp trên mRNA (1 bộ ba mã sao — codon) quy định 1 amino acid trong chuỗi polypeptide.",
          },
          {
            label: "Đột biến gene",
            text: "Là những biến đổi trong cấu trúc của gene liên quan tới một hoặc một số cặp nucleotide (mất, thêm hoặc thay thế cặp nucleotide), có thể làm thay đổi chuỗi amino acid và biểu hiện thành biến dị (có lợi, có hại hoặc trung tính).",
          },
        ],
      },
      {
        heading: "2. Nguyên tắc bổ sung & Hệ thức tính nhanh về DNA",
        type: "formula",
        formulas: [
          {
            expression: "Trong DNA:  A = T,  G = C   |   Tổng số nucleotide:  N = 2A + 2G",
            meaning: "Nguyên tắc bổ sung trên phân tử DNA mạch kép",
          },
          {
            expression: "Phiên mã (từ mạch khuôn DNA 3'→5' sang mRNA 5'→3'):  A → U  |  T → A  |  G → C  |  C → G",
            meaning: "Lưu ý trong RNA có đơn phân Uracil (U) thay cho Thymine (T)",
          },
        ],
      },
      {
        heading: "3. Điểm dễ nhầm lẫn & Ứng dụng thực tế",
        type: "pitfall",
        points: [
          {
            label: "Phân biệt Mạch khuôn (3'→5') và Mạch mã hóa (5'→3') của DNA",
            text: "Phân tử mRNA tổng hợp luôn có chiều 5'→3' bổ sung với mạch khuôn 3'→5', do đó trình tự nucleotide trên mRNA giống với MẠCH MÃ HÓA (chỉ thay T bằng U).",
          },
          {
            label: "Ứng dụng công nghệ sinh học",
            text: "Xét nghiệm DNA xác định huyết thống và pháp y, chẩn đoán bệnh di truyền sớm, tạo giống cây trồng biến đổi gene năng suất cao.",
          },
        ],
      },
    ],
  },

  // ===== 9. KHTN 9 — NHIỄM SẮC THỂ, NGUYÊN PHÂN & GIẢM PHÂN =====
  "khtn9-nguyen-phan-giam-phan": {
    theory: [
      {
        heading: "1. Bộ Nhiễm sắc thể (2n, n) & Hai hình thức phân bào",
        type: "concept",
        body: "Nhiễm sắc thể (NST) là cấu trúc mang gene nằm trong nhân tế bào. Mỗi loài sinh vật có một bộ NST đặc trưng về số lượng và hình dạng (ở người 2n = 46).",
        points: [
          {
            label: "Tế bào lưỡng bội (2n) vs Tế bào đơn bội (n)",
            text: "Tế bào sinh dưỡng (tế bào soma) chứa bộ NST lưỡng bội 2n (tồn tại thành từng cặp tương đồng). Giao tử (tinh trùng, trứng) chỉ chứa bộ NST đơn bội n (một chiếc của mỗi cặp).",
          },
          {
            label: "Nguyên phân (Phân bào nguyên nhiễm)",
            text: "Gồm 1 lần nhân đôi DNA và 1 lần phân bào (4 kì: Kì đầu → Kì giữa → Kì sau → Kì cuối). Từ 1 tế bào mẹ (2n) tạo ra 2 tế bào con có bộ NST GIỐNG HỆT NHAU và giống mẹ (2n) — giúp cơ thể lớn lên và thay thế tế bào già/tổn thương.",
          },
          {
            label: "Giảm phân (Phân bào giảm nhiễm)",
            text: "Gồm 1 lần nhân đôi DNA và 2 lần phân bào liên tiếp (Giảm phân I và Giảm phân II). Từ 1 tế bào sinh dục chín (2n) tạo ra 4 tế bào con có bộ NST giảm đi một nửa (đơn bội n) — tạo ra các giao tử khác nhau về nguồn gốc NST.",
          },
        ],
      },
      {
        heading: "2. So sánh kết quả Nguyên phân & Giảm phân",
        type: "formula",
        formulas: [
          {
            expression: "Nguyên phân:  1 tế bào (2n)  →  2 tế bào con (2n)   |   Sau k lần: 2ᵏ tế bào con",
            meaning: "Duy trì ổn định bộ NST lưỡng bội 2n qua các thế hệ tế bào sinh dưỡng",
          },
          {
            expression: "Giảm phân:  1 tế bào (2n)  →  4 tế bào con đơn bội (n)   |   Thụ tinh: n + n → Hợp tử (2n)",
            meaning: "Sự kết hợp Nguyên phân – Giảm phân – Thụ tinh duy trì ổn định bộ NST 2n đặc trưng của loài qua các thế hệ",
          },
        ],
      },
      {
        heading: "3. Điểm dễ nhầm lẫn & Ý nghĩa sinh học",
        type: "pitfall",
        points: [
          {
            label: "Giảm phân KHÔNG phải lúc nào cũng tạo ra 4 giao tử chức năng như nhau",
            text: "Ở động vật: 1 tế bào sinh tinh (2n) giảm phân tạo ra 4 tinh trùng (n) có chức năng thụ tinh; nhưng 1 tế bào sinh trứng (2n) giảm phân chỉ tạo ra 1 tế bào trứng (n) lớn có khả năng thụ tinh và 3 thể cực kích thước nhỏ bị tiêu biến.",
          },
          {
            label: "Vai trò tạo đa dạng di truyền",
            text: "Sự phân li độc lập của các cặp NST tương đồng ở Kì sau I (và trao đổi chéo ở Kì đầu I) cùng thụ tinh ngẫu nhiên tạo ra vô số tổ hợp biến dị phong phú trong tự nhiên.",
          },
        ],
      },
    ],
  },

  // ===== 10. TOÁN 9 — TỈ SỐ LƯỢNG GIÁC CỦA GÓC NHỌN =====
  "toan9-he-thuc-luong-tam-giac": {
    theory: [
      {
        heading: "1. Định nghĩa Tỉ số lượng giác của góc nhọn trong tam giác vuông",
        type: "concept",
        body: "Trong một tam giác vuông, khi xác định một góc nhọn α (0° < α < 90°), ba cạnh của tam giác được gọi tên tương đối theo góc α là: cạnh huyền (đối diện góc vuông), cạnh đối (đối diện góc α) và cạnh kề (cạnh góc vuông còn lại kề với góc α).",
        points: [
          {
            label: "Tính bất biến theo độ lớn tam giác",
            text: "Các tỉ số lượng giác sin α, cos α, tan α, cot α chỉ phụ thuộc vào số đo góc nhọn α (do mọi tam giác vuông có cùng góc nhọn α đều đồng dạng với nhau), không phụ thuộc độ lớn cạnh.",
          },
          {
            label: "Hai góc phụ nhau (α + β = 90°)",
            text: "Nếu hai góc nhọn phụ nhau thì sin góc này bằng cos góc kia và tan góc này bằng cot góc kia: sin α = cos(90° − α), tan α = cot(90° − α).",
          },
        ],
      },
      {
        heading: "2. Công thức sin, cos, tan, cot & Hệ thức cạnh – góc",
        type: "formula",
        formulas: [
          {
            expression: "sin α = Đối / Huyền   |   cos α = Kề / Huyền   |   tan α = Đối / Kề   |   cot α = Kề / Đối",
            meaning: "Bốn tỉ số lượng giác cơ bản của góc nhọn α trong tam giác vuông",
            condition: "Áp dụng cho góc nhọn (0° < α < 90°) trong TAM GIÁC VUÔNG; luôn có 0 < sin α < 1 và 0 < cos α < 1.",
          },
          {
            expression: "sin²α + cos²α = 1   |   tan α = sin α / cos α   |   tan α · cot α = 1",
            meaning: "Các hệ thức lượng giác cơ bản liên hệ giữa sin, cos, tan và cot",
          },
          {
            expression: "Cạnh góc vuông = Huyền · sin(góc đối) = Huyền · cos(góc kề) = Cạnh góc vuông kia · tan(góc đối)",
            meaning: "Hệ thức giải tam giác vuông và tính chiều cao h = d · tan α + h_mắt",
          },
        ],
      },
      {
        heading: "3. Điểm dễ nhầm lẫn & Ứng dụng thực tế",
        type: "pitfall",
        points: [
          {
            label: "Đừng nhầm cạnh ĐỐI và cạnh KỀ khi đổi góc nhọn",
            text: "Trong ΔABC vuông tại A: với góc B thì AC là cạnh đối và AB là cạnh kề; nhưng khi chuyển sang góc C thì AB lại là cạnh đối và AC là cạnh kề!",
          },
          {
            label: "Ứng dụng đo chiều cao không cần trèo",
            text: "Đứng cách chân tháp khoảng cách d, dùng giác kế đo góc nâng α tới đỉnh tháp rồi tính chiều cao tháp H = d · tan α + chiều cao mắt giác kế.",
          },
        ],
      },
    ],
  },

  // ===== 11. TOÁN 9 — ĐƯỜNG TRÒN, GÓC Ở TÂM, GÓC NỘI TIẾP & TỨ GIÁC NỘI TIẾP =====
  "toan9-duong-tron-goc-noi-tiep": {
    theory: [
      {
        heading: "1. Góc ở tâm, Góc nội tiếp và Tứ giác nội tiếp đường tròn",
        type: "concept",
        body: "Đường tròn (O; R) là tập hợp tất cả các điểm cách tâm O một khoảng bằng R. Số đo góc ở tâm và góc nội tiếp gắn chặt với số đo cung bị chắn.",
        points: [
          {
            label: "Góc ở tâm & Số đo cung",
            text: "Góc ở tâm có đỉnh trùng với tâm O; số đo cung nhỏ bằng số đo góc ở tâm chắn cung đó; số đo cung lớn bằng 360° trừ số đo cung nhỏ.",
          },
          {
            label: "Góc nội tiếp",
            text: "Là góc có đỉnh nằm TRÊN đường tròn và hai cạnh chứa hai dây cung của đường tròn đó. Trong một đường tròn, số đo góc nội tiếp bằng MỘT NỬA số đo cung bị chắn.",
          },
          {
            label: "Tứ giác nội tiếp đường tròn",
            text: "Là tứ giác có cả 4 đỉnh nằm trên cùng một đường tròn; có tính chất đặc trưng là tổng số đo hai góc đối diện bằng 180°.",
          },
        ],
      },
      {
        heading: "2. Định lí & Hệ quả quan trọng của Góc nội tiếp",
        type: "formula",
        formulas: [
          {
            expression: "∠AMB = (1/2) · ∠AOB = (1/2) · sđ(cung AB)",
            meaning: "Góc nội tiếp bằng nửa góc ở tâm CÙNG CHẮN MỘT CUNG",
            condition: "Hai góc phải cùng chắn đúng một cung AB (cùng cung nhỏ hoặc cùng cung lớn).",
          },
          {
            expression: "Góc nội tiếp chắn nửa đường tròn (đường kính AB) = 90°",
            meaning: "Hệ quả cực kỳ phổ biến dùng để chứng minh vuông góc trong hình học",
          },
          {
            expression: "Tứ giác ABCD nội tiếp  ⇔  ∠A + ∠C = 180°  (và ∠B + ∠D = 180°)",
            meaning: "Tính chất tổng hai góc đối của tứ giác nội tiếp",
          },
        ],
      },
      {
        heading: "3. Điểm dễ nhầm lẫn & Ứng dụng thực tế",
        type: "pitfall",
        points: [
          {
            label: "Kiểm tra đúng điều kiện 'cùng chắn một cung'",
            text: "Nếu điểm M nằm trên cung nhỏ AB còn góc ở tâm ∠AOB chắn cung nhỏ AB, thì góc nội tiếp ∠AMB lúc này chắn CUNG LỚN AB nên ∠AMB = 180° − (1/2)·∠AOB (không bằng nửa ∠AOB!).",
          },
          {
            label: "Ứng dụng kỹ thuật",
            text: "Kiểm tra góc vuông bằng ê-ke nửa đường tròn, tính tầm nhìn và góc quan sát trong thiết kế sân khấu, rạp chiếu phim.",
          },
        ],
      },
    ],
  },

  // ===== 12. TOÁN 9 — HÀM SỐ y = ax² (a ≠ 0) & PHƯƠNG TRÌNH BẬC HAI =====
  "toan9-parabol-phuong-trinh": {
    theory: [
      {
        heading: "1. Phân biệt Hàm số y = ax² (a ≠ 0) và Phương trình bậc hai ax² + bx + c = 0",
        type: "concept",
        body: "Đây là hai đối tượng đại số liên hệ chặt chẽ nhưng có bản chất khác nhau: một bên là hàm số biểu diễn bởi đường cong Parabol, một bên là phương trình tìm giá trị ẩn x.",
        points: [
          {
            label: "Đồ thị hàm số y = ax² (a ≠ 0)",
            text: "Là một đường cong Parabol đi qua gốc tọa độ O(0; 0) và nhận trục tung Oy làm trục đối xứng. Nếu a > 0: đồ thị nằm phía trên trục Ox, bề lõm hướng LÊN TRÊN (O là điểm thấp nhất). Nếu a < 0: đồ thị nằm phía dưới trục Ox, bề lõm hướng XUỐNG DƯỚI (O là điểm cao nhất).",
          },
          {
            label: "Phương trình bậc hai một ẩn ax² + bx + c = 0 (a ≠ 0)",
            text: "Số nghiệm của phương trình phụ thuộc vào dấu của biệt thức Delta (Δ = b² − 4ac). Trên mặt phẳng tọa độ, nghiệm của ax² + bx + c = 0 chính là hoành độ giao điểm của parabol y = ax² với đường thẳng y = −bx − c (hoặc giao điểm của y = ax² + bx + c với trục Ox).",
          },
        ],
      },
      {
        heading: "2. Công thức nghiệm & Định lí Viète",
        type: "formula",
        formulas: [
          {
            expression: "Δ = b² − 4ac   (với ax² + bx + c = 0,  a ≠ 0)",
            meaning: "Biệt thức Delta quyết định số nghiệm thực của phương trình bậc hai",
            condition: "Δ > 0: 2 nghiệm phân biệt x₁,₂ = (−b ± √Δ) / (2a)  •  Δ = 0: nghiệm kép x = −b / (2a)  •  Δ < 0: vô nghiệm thực.",
          },
          {
            expression: "Định lí Viète (khi Δ ≥ 0):   x₁ + x₂ = −b / a   |   x₁ · x₂ = c / a",
            meaning: "Tổng và tích hai nghiệm của phương trình bậc hai",
          },
        ],
      },
      {
        heading: "3. Điểm dễ nhầm lẫn & Ứng dụng thực tế",
        type: "pitfall",
        points: [
          {
            label: "Đừng nhầm lẫn đồ thị y = ax² với y = ax² + bx + c",
            text: "Hàm số y = ax² (b = 0, c = 0) luôn có đỉnh tại gốc O(0; 0) và đối xứng qua Oy; khi thêm b, c ≠ 0 thì đỉnh Parabol bị dịch chuyển khỏi gốc tọa độ O.",
          },
          {
            label: "Ứng dụng thực tế",
            text: "Quỹ đạo ném vật trong trọng trường, chảo ăng-ten parabol thu sóng vệ tinh, pha đèn ô tô và thiết kế vòm cầu chịu lực.",
          },
        ],
      },
    ],
  },

  // ===== 13. TOÁN 9 — KHÔNG GIAN MẪU & XÁC SUẤT CỦA BIẾN CỐ =====
  "toan9-xac-suat-khong-gian-mau": {
    theory: [
      {
        heading: "1. Phép thử ngẫu nhiên, Không gian mẫu (Ω) & Xác suất biến cố",
        type: "concept",
        body: "Khi thực hiện phép thử có nhiều bước (như gieo 2 xúc xắc hoặc rút 2 quả cầu), việc liệt kê chính xác không gian mẫu Ω là bước quyết định để tính đúng xác suất.",
        points: [
          {
            label: "Không gian mẫu Ω",
            text: "Là tập hợp tất cả các kết quả có thể xảy ra của phép thử ngẫu nhiên; số phần tử của không gian mẫu ký hiệu là n(Ω).",
          },
          {
            label: "Gieo hai xúc xắc cân đối",
            text: "Kết quả là cặp có thứ tự (i; j) với i, j ∈ {1; 2; 3; 4; 5; 6}. Không gian mẫu có đúng n(Ω) = 6 × 6 = 36 kết quả đồng khả năng (ví dụ cặp (1; 2) và (2; 1) là HAI kết quả khác nhau).",
          },
          {
            label: "Phân biệt 3 cách rút 2 quả cầu từ hộp n quả cầu",
            text: "(1) Rút có hoàn lại (có thứ tự): n(Ω) = n × n. (2) Rút lần lượt KHÔNG hoàn lại (có thứ tự): n(Ω) = n × (n − 1). (3) Lấy đồng thời 2 quả (không xét thứ tự): n(Ω) = n(n − 1) / 2.",
          },
        ],
      },
      {
        heading: "2. Công thức tính Xác suất cổ điển của biến cố A",
        type: "formula",
        formulas: [
          {
            expression: "P(A) = n(A) / n(Ω)",
            meaning: "Tỉ số giữa số kết quả thuận lợi cho biến cố A và tổng số phần tử của không gian mẫu",
            condition: "Các kết quả trong không gian mẫu Ω phải ĐỒNG KHẢ NĂNG; luôn thỏa mãn 0 ≤ P(A) ≤ 1.",
          },
        ],
      },
      {
        heading: "3. Điểm dễ nhầm lẫn & Cách tránh sai sót",
        type: "pitfall",
        points: [
          {
            label: "Sai lầm kinh điển: đếm thiếu cặp (1; 2) và (2; 1) khi gieo 2 xúc xắc",
            text: "Khi gieo 2 xúc xắc cân đối, tổng số chấm bằng 3 có 2 kết quả thuận lợi là (1; 2) và (2; 1) nên P = 2/36 = 1/18, KHÔNG phải 1/36. Hãy lập bảng 6×6 hoặc sơ đồ cây để không bao giờ bỏ sót.",
          },
          {
            label: "Luôn đọc kỹ 'có hoàn lại' hay 'không hoàn lại'",
            text: "Chỉ khác nhau một cụm từ 'có hoàn lại' hay 'không hoàn lại' sẽ làm thay đổi hoàn toàn kích thước không gian mẫu n(Ω) và kết quả xác suất.",
          },
        ],
      },
    ],
  },

  // ===== 14. TOÁN 9 — HÌNH TRỤ, HÌNH NÓN & HÌNH CẦU =====
  "toan9-hinh-tru-non-cau": {
    theory: [
      {
        heading: "1. Ba hình khối tròn xoay cơ bản trong không gian",
        type: "concept",
        body: "Hình trụ, hình nón và hình cầu là ba hình khối tròn xoay quen thuộc tạo thành khi quay hình phẳng quanh một trục cố định.",
        points: [
          {
            label: "Hình trụ (bán kính đáy R, chiều cao h)",
            text: "Tạo ra khi quay hình chữ nhật quanh một cạnh cố định. Khi khai triển phẳng: mặt xung quanh mở ra thành một HÌNH CHỮ NHẬT (kích thước 2πR × h) và hai đáy là hai hình tròn bán kính R.",
          },
          {
            label: "Hình nón (bán kính đáy R, chiều cao h, đường sinh l)",
            text: "Tạo ra khi quay tam giác vuông quanh một cạnh góc vuông (liên hệ Pythagore: l² = R² + h²). Khi khai triển phẳng: mặt xung quanh mở ra thành một HÌNH QUẠT TRÒN bán kính l và độ dài cung bằng 2πR.",
          },
          {
            label: "Hình cầu (tâm O, bán kính R)",
            text: "Tạo ra khi quay nửa hình tròn quanh đường kính cố định. Mọi mặt phẳng cắt hình cầu đều cho thiết diện là hình tròn (đi qua tâm O là đường tròn lớn bán kính R).",
          },
        ],
      },
      {
        heading: "2. Bảng công thức Diện tích & Thể tích chuẩn (π ≈ 3,14)",
        type: "formula",
        formulas: [
          {
            expression: "Hình trụ:   S_xq = 2πRh   |   S_tp = 2πRh + 2πR²   |   V = πR²h",
            meaning: "Diện tích xung quanh, toàn phần và thể tích hình trụ",
          },
          {
            expression: "Hình nón:   l = √(R² + h²)   |   S_xq = πRl   |   S_tp = πRl + πR²   |   V = (1/3)πR²h",
            meaning: "Thể tích hình nón bằng đúng 1/3 thể tích hình trụ có cùng bán kính đáy R và chiều cao h",
          },
          {
            expression: "Hình cầu:   S_mặt cầu = 4πR²   |   V_hình cầu = (4/3)πR³",
            meaning: "Diện tích mặt cầu (bằng 4 lần diện tích hình tròn lớn) và thể tích hình cầu",
            units: "R, h, l cùng đơn vị (cm, m) → diện tích (cm², m²), thể tích (cm³, m³)",
          },
        ],
      },
      {
        heading: "3. Điểm dễ nhầm lẫn & Ứng dụng thực tế",
        type: "pitfall",
        points: [
          {
            label: "Mặt cầu KHÔNG thể trải phẳng chính xác ra mặt giấy 2D",
            text: "Khác với hình trụ và hình nón, mặt cong của hình cầu không thể cắt trải phẳng hoàn toàn mà không bị rách hay biến dạng (đó là lý do mọi bản đồ thế giới phẳng đều bị méo tỉ lệ diện tích ở vùng cực).",
          },
          {
            label: "Đừng nhầm đường sinh l với chiều cao h của hình nón",
            text: "Trong hình nón, công thức S_xq = πRl dùng ĐƯỜNG SINH l, còn công thức thể tích V = (1/3)πR²h dùng CHIỀU CAO h (với l > h và l² = R² + h²).",
          },
        ],
      },
    ],
  },
};
