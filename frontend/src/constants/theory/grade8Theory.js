/**
 * Dữ liệu lý thuyết trọng tâm (Tab 1) cho toàn bộ 14 bài học Lớp 8
 * (9 bài KHTN 8 + 2 bài Công nghệ 8 + 3 bài Toán 8).
 */

export const GRADE_8_THEORY = {
  // ===== 1. KHTN 8 — KHỐI LƯỢNG RIÊNG =====
  "khtn8-khoi-luong-rieng": {
    theory: [
      {
        heading: "1. Khái niệm Khối lượng riêng & Cách xác định thực nghiệm",
        type: "concept",
        body: "Khối lượng riêng của một chất là khối lượng của một đơn vị thể tích chất đó, phản ánh mức độ 'nặng – nhẹ' đặc trưng của từng loại vật liệu.",
        points: [
          {
            label: "Bản chất đại lượng",
            text: "Cùng một thể tích 1 cm³, khối sắt nặng ~7,8 g còn khối nhôm chỉ nặng ~2,7 g vì khối lượng riêng của sắt lớn hơn nhôm.",
          },
          {
            label: "Quy trình đo khối lượng riêng vật rắn không thấm nước",
            text: "Bước 1: Dùng cân đo khối lượng m của vật. Bước 2: Đo thể tích V (bằng thước nếu vật hình hộp/trụ đều, hoặc bằng bình chia độ nước dâng V = V₂ − V₁ nếu vật có hình dạng bất kỳ). Bước 3: Tính D = m / V.",
          },
        ],
      },
      {
        heading: "2. Công thức Khối lượng riêng & Quy đổi đơn vị",
        type: "formula",
        formulas: [
          {
            expression: "D = m / V   ⇒   m = D · V   |   V = m / D",
            meaning: "Khối lượng riêng (D) bằng khối lượng (m) chia cho thể tích (V)",
            units: "Đơn vị SI: kg/m³. Đơn vị thường dùng trong phòng thí nghiệm: g/cm³ (hoặc g/mL)",
          },
          {
            expression: "1 g/cm³ = 1 000 kg/m³   |   d = 10 · D (N/m³)",
            meaning: "Quy đổi nhanh giữa g/cm³ và kg/m³, và liên hệ với trọng lượng riêng d",
            condition: "Ví dụ: Nước tinh khiết D = 1 g/cm³ = 1 000 kg/m³ (d ≈ 10 000 N/m³).",
          },
        ],
      },
      {
        heading: "3. Điểm dễ nhầm lẫn & Ứng dụng thực tế",
        type: "pitfall",
        points: [
          {
            label: "Không nhầm Khối lượng riêng (D) với Khối lượng (m)",
            text: "Cắt đôi một thanh sắt đồng chất thì khối lượng m và thể tích V đều giảm một nửa, nhưng khối lượng riêng D của chất sắt KHÔNG ĐỔI.",
          },
          {
            label: "Phân biệt khối lượng riêng của VẬT và của CHẤT LỎNG",
            text: "Khi đo thể tích bằng bình chia độ, thể tích nước dâng lên là thể tích phần vật chìm V_vật; khối lượng riêng tính ra là của chất làm vật rắn (không phải của nước trong bình).",
          },
        ],
      },
    ],
  },

  // ===== 2. KHTN 8 — ÁP SUẤT CHẤT LỎNG =====
  "khtn8-ap-suat-chat-long": {
    theory: [
      {
        heading: "1. Đặc điểm Áp suất chất lỏng & Nguyên lý bình thông nhau",
        type: "concept",
        body: "Khác với chất rắn chỉ gây áp suất theo phương của trọng lực, chất lỏng gây áp suất lên đáy bình, thành bình và tác dụng theo MỌI PHƯƠNG lên các vật đặt trong lòng nó.",
        points: [
          {
            label: "Hai yếu tố quyết định áp suất chất lỏng",
            text: "Tại một điểm trong lòng chất lỏng đứng yên, áp suất chất lỏng phụ thuộc vào trọng lượng riêng d của chất lỏng và độ sâu h tính từ mặt thoáng chất lỏng đến điểm đó.",
          },
          {
            label: "Các điểm cùng độ sâu trong cùng một chất lỏng đứng yên",
            text: "Mọi điểm nằm trên cùng một mặt phẳng nằm ngang (cùng độ sâu h) trong cùng một chất lỏng đứng yên có áp suất chất lỏng BẰNG NHAU, không phụ thuộc vào hình dạng hay tiết diện bình chứa.",
          },
        ],
      },
      {
        heading: "2. Công thức tính Áp suất chất lỏng",
        type: "formula",
        formulas: [
          {
            expression: "p = d · h = 10 · D · h",
            meaning: "Áp suất do cột chất lỏng gây ra ở độ sâu h",
            units: "p: áp suất (Pa hoặc N/m²); d: trọng lượng riêng chất lỏng (N/m³); h: độ sâu tính từ mặt thoáng (m)",
            condition: "Áp dụng cho chất lỏng đứng yên, không chịu nén. Áp suất toàn phần còn cộng thêm áp suất khí quyển p₀ trên mặt thoáng.",
          },
        ],
      },
      {
        heading: "3. Điểm dễ nhầm lẫn & Ứng dụng thực tế",
        type: "pitfall",
        points: [
          {
            label: "Độ sâu h đo từ MẶT THOÁNG xuống, KHÔNG đo từ đáy lên",
            text: "Nếu bể nước cao 2 m và điểm A cách đáy 0,5 m thì độ sâu của A là h = 2 − 0,5 = 1,5 m.",
          },
          {
            label: "Ứng dụng thực tế",
            text: "Đập thủy điện luôn xây chân đập dày hơn đỉnh đập để chịu áp suất nước cực lớn ở đáy; thợ lặn biển sâu phải mặc đồ lặn chịu áp suất cao; nguyên lý bình thông nhau dùng làm ấm trà, ống đo mực nước và khóa nước.",
          },
        ],
      },
    ],
  },

  // ===== 3. KHTN 8 — LỰC ĐẨY ARCHIMEDES =====
  "khtn8-ap-suat-archimedes": {
    theory: [
      {
        heading: "1. Lực đẩy Archimedes & Điều kiện nổi – chìm của vật",
        type: "concept",
        body: "Mọi vật nhúng chìm một phần hoặc toàn bộ vào trong chất lỏng (hoặc chất khí) đều bị chất lỏng tác dụng một lực đẩy hướng thẳng đứng từ dưới lên trên gọi là lực đẩy Archimedes.",
        points: [
          {
            label: "Độ lớn của lực đẩy Archimedes",
            text: "Bằng đúng trọng lượng của phần chất lỏng bị vật chiếm chỗ. Trong thí nghiệm lực kế: F_A = P − P' (với P là trọng lượng vật trong không khí, P' là số chỉ lực kế khi nhúng vật vào chất lỏng).",
          },
          {
            label: "Điều kiện định tính vật chìm – lơ lửng – nổi (vật đặc đồng chất)",
            text: "Vật chìm xuống đáy khi P > F_A (D_vật > D_lỏng); vật lơ lửng khi P = F_A (D_vật = D_lỏng); vật nổi lên mặt thoáng khi P < F_A lúc nhúng chìm hoàn toàn (D_vật < D_lỏng).",
          },
        ],
      },
      {
        heading: "2. Công thức Lực đẩy Archimedes",
        type: "formula",
        formulas: [
          {
            expression: "F_A = d · V_chìm",
            meaning: "Độ lớn lực đẩy Archimedes hướng thẳng đứng lên trên",
            units: "F_A: lực đẩy (N); d: trọng lượng riêng của CHẤT LỎNG (N/m³); V_chìm: thể tích phần chất lỏng bị vật chiếm chỗ (m³)",
            condition: "Khi vật nổi cân bằng trên mặt thoáng, F_A = P và V_chìm < V_toàn bộ vật.",
          },
          {
            expression: "F_A = P_không khí − P_trong chất lỏng",
            meaning: "Cách đo trực tiếp lực đẩy Archimedes bằng lực kế trong phòng thí nghiệm",
          },
        ],
      },
      {
        heading: "3. Điểm dễ nhầm lẫn & Ứng dụng thực tế",
        type: "pitfall",
        points: [
          {
            label: "Không nhầm V_chìm với V_toàn bộ vật",
            text: "Nếu khối gỗ nổi và chỉ chìm 60% thể tích trong nước thì thể tích thay vào công thức F_A = d · V phải là 0,6 · V_gỗ (chỉ phần chìm trong nước), và d phải là trọng lượng riêng của NƯỚC (chất lỏng), không phải của gỗ!",
          },
          {
            label: "Vì sao tàu thép nặng hàng vạn tấn vẫn nổi?",
            text: "Thân tàu làm rỗng bên trong nên thể tích phần chiếm chỗ rất lớn làm khối lượng riêng trung bình của cả con tàu nhỏ hơn khối lượng riêng của nước biển.",
          },
        ],
      },
    ],
  },

  // ===== 4. KHTN 8 — MOMENT LỰC & ĐÒN BẨY =====
  "khtn8-moment-don-bay": {
    theory: [
      {
        heading: "1. Tác dụng làm quay của lực (Moment lực) & Đòn bẩy",
        type: "concept",
        body: "Khi lực tác dụng vào một vật có trục quay cố định (như cánh cửa, cờ lê, thanh đòn bẩy) mà giá của lực không đi qua trục quay, lực sẽ gây ra tác dụng làm quay vật.",
        points: [
          {
            label: "Moment lực (M)",
            text: "Đặc trưng cho tác dụng làm quay của lực quanh một trục cố định. Lực càng lớn và cánh tay đòn càng dài thì tác dụng làm quay càng mạnh.",
          },
          {
            label: "Cánh tay đòn (d)",
            text: "Là khoảng cách VUÔNG GÓC kẻ từ trục quay O đến giá của lực (đường thẳng chứa vectơ lực).",
          },
          {
            label: "Lợi thế về lực của đòn bẩy",
            text: "Muốn nâng vật nặng bằng lực nhỏ hơn (lợi về lực), ta đặt điểm tựa O gần vật nặng hơn để cánh tay đòn của lực tác dụng dài hơn cánh tay đòn của trọng lực vật (d₁ > d₂).",
          },
        ],
      },
      {
        heading: "2. Công thức Moment lực & Điều kiện cân bằng đòn bẩy",
        type: "formula",
        formulas: [
          {
            expression: "M = F · d",
            meaning: "Độ lớn moment lực tác dụng làm quay quanh trục O",
            units: "F: độ lớn lực (N); d: cánh tay đòn vuông góc (m) → M tính bằng N·m",
          },
          {
            expression: "F₁ · d₁ = F₂ · d₂",
            meaning: "Điều kiện cân bằng của đòn bẩy nằm ngang (tổng moment quay cùng chiều kim đồng hồ bằng tổng moment quay ngược chiều kim đồng hồ)",
          },
        ],
      },
      {
        heading: "3. Điểm dễ nhầm lẫn & Ứng dụng thực tế",
        type: "pitfall",
        points: [
          {
            label: "Cánh tay đòn KHÔNG phải lúc nào cũng là chiều dài thanh đòn bẩy",
            text: "Chỉ khi lực tác dụng vuông góc với thanh đòn bẩy thì khoảng cách từ trục quay đến điểm đặt lực mới bằng cánh tay đòn; nếu lực kéo xiên góc thì cánh tay đòn ngắn hơn đoạn thanh.",
          },
          {
            label: "Ứng dụng đời sống",
            text: "Cái kéo, kìm bấm, xà beng, bập bênh, tay nắm cửa luôn gắn xa bản lề để tăng cánh tay đòn giúp mở cửa nhẹ nhàng.",
          },
        ],
      },
    ],
  },

  // ===== 5. KHTN 8 — MẠCH ĐIỆN ĐƠN GIẢN & ĐO I, U =====
  "khtn8-mach-dien-don-gian": {
    theory: [
      {
        heading: "1. Dòng điện, Nguồn điện & Các tác dụng của dòng điện",
        type: "concept",
        body: "Dòng điện là dòng chuyển dời có hướng của các hạt mang điện (trong dây dẫn kim loại là các electron tự do). Chiều quy ước của dòng điện trong mạch kín đi ra từ cực dương (+) qua dây dẫn và thiết bị điện rồi trở về cực âm (−) của nguồn.",
        points: [
          {
            label: "Cường độ dòng điện (I)",
            text: "Cho biết mức độ mạnh hay yếu của dòng điện, đo bằng AMPE KẾ (đơn vị Ampe: A, mA).",
          },
          {
            label: "Hiệu điện thế (U)",
            text: "Giữa hai cực của nguồn điện có hiệu điện thế để duy trì dòng điện trong mạch kín, đo bằng VÔN KẾ (đơn vị Vôn: V, mV, kV).",
          },
          {
            label: "Các tác dụng của dòng điện",
            text: "Tác dụng nhiệt (bếp điện, bóng đèn sợi đốt), tác dụng phát sáng (đèn LED), tác dụng hóa học (mạ điện), tác dụng sinh lý (y tế, cần phòng tránh điện giật).",
          },
        ],
      },
      {
        heading: "2. Quy tắc mắc Ampe kế & Vôn kế chuẩn an toàn",
        type: "formula",
        formulas: [
          {
            expression: "Ampe kế: MẮC NỐI TIẾP với thiết bị cần đo (chốt + về phía cực + nguồn)",
            meaning: "Để toàn bộ dòng điện chạy qua thiết bị cũng đi qua ampe kế",
            condition: "1 A = 1 000 mA. TUYỆT ĐỐI KHÔNG mắc trực tiếp ampe kế song song vào hai cực nguồn điện vì sẽ gây đoản mạch (chập cháy).",
          },
          {
            expression: "Vôn kế: MẮC SONG SONG vào hai đầu thiết bị / nguồn điện cần đo",
            meaning: "Chốt (+) của vôn kế nối về phía cực dương, chốt (−) về phía cực âm nguồn",
            condition: "1 V = 1 000 mV; 1 kV = 1 000 V.",
          },
        ],
      },
      {
        heading: "3. Điểm dễ nhầm lẫn & An toàn điện",
        type: "pitfall",
        points: [
          {
            label: "Chiều quy ước dòng điện ngược chiều chuyển động electron tự do",
            text: "Trong dây dẫn kim loại, electron mang điện âm di chuyển từ cực âm sang cực dương, nhưng chiều quy ước của dòng điện luôn vẽ từ cực dương (+) sang cực âm (−).",
          },
          {
            label: "Nguyên tắc lắp mạch điện an toàn",
            text: "Luôn ngắt công tắc khi lắp hoặc thay đổi mạch điện, chọn thang đo phù hợp và kiểm tra đúng cực (+) / (−) trước khi đóng khóa K; mạch điện gia đình cần có cầu chì hoặc aptomat (CB) bảo vệ quá tải.",
          },
        ],
      },
    ],
  },

  // ===== 6. KHTN 8 — TRUYỀN NHIỆT & SỰ NỞ VÌ NHIỆT =====
  "khtn8-truyen-nhiet-no-vi-nhiet": {
    theory: [
      {
        heading: "1. Ba hình thức truyền nhiệt & Sự nở vì nhiệt của các chất",
        type: "concept",
        body: "Năng lượng nhiệt luôn tự truyền từ vật có nhiệt độ cao hơn sang vật có nhiệt độ thấp hơn thông qua ba hình thức riêng biệt, đồng thời hầu hết các chất đều nở ra khi nóng lên và co lại khi lạnh đi.",
        points: [
          {
            label: "1. Dẫn nhiệt",
            text: "Truyền nhiệt năng trực tiếp từ phần này sang phần khác của một vật hoặc giữa hai vật tiếp xúc nhau — là hình thức truyền nhiệt chủ yếu của CHẤT RẮN (kim loại dẫn nhiệt tốt: Đồng > Nhôm > Sắt; không khí, len, gỗ dẫn nhiệt kém).",
          },
          {
            label: "2. Đối lưu",
            text: "Truyền nhiệt bằng các dòng vật chất chuyển động (phần chất lỏng/khí nóng nở ra, nhẹ hơn nên đi lên; phần lạnh nặng hơn chìm xuống) — là hình thức chủ yếu của CHẤT LỎNG và CHẤT KHÍ.",
          },
          {
            label: "3. Bức xạ nhiệt",
            text: "Truyền nhiệt bằng các tia nhiệt đi thẳng (tia hồng ngoại) — xảy ra được ngay cả trong CHÂN KHÔNG (như ánh nắng Mặt Trời truyền tới Trái Đất). Vật bề mặt tối màu, sần sùi hấp thụ tia nhiệt tốt hơn bề mặt sáng, nhẵn bóng.",
          },
          {
            label: "Sự nở vì nhiệt",
            text: "Các chất rắn, lỏng, khí nở ra khi nóng lên, co lại khi lạnh đi. Chất khí nở vì nhiệt nhiều hơn chất lỏng, chất lỏng nở nhiều hơn chất rắn. Các chất rắn khác nhau nở vì nhiệt khác nhau (Nhôm nở nhiều hơn Đồng và Sắt → tạo ra băng kép uốn cong khi đun nóng).",
          },
        ],
      },
      {
        heading: "2. So sánh nhanh 3 hình thức truyền nhiệt",
        type: "formula",
        formulas: [
          {
            expression: "Dẫn nhiệt: Chất rắn (tiếp xúc)  |  Đối lưu: Lỏng & Khí (dòng lưu chất)  |  Bức xạ: Cả chân không",
            meaning: "Mỗi hình thức truyền nhiệt cần mô hình thí nghiệm kiểm chứng riêng biệt",
          },
          {
            expression: "Mức độ nở vì nhiệt:  Chất khí  >  Chất lỏng  >  Chất rắn",
            meaning: "Chất khí khác nhau nở vì nhiệt giống nhau; các chất lỏng và chất rắn khác nhau nở vì nhiệt khác nhau",
          },
        ],
      },
      {
        heading: "3. Điểm dễ nhầm lẫn & Ứng dụng thực tế",
        type: "pitfall",
        points: [
          {
            label: "Không dùng một thí nghiệm đun thanh kim loại để kết luận cả 3 hình thức",
            text: "Đun một đầu thanh kim loại chỉ khảo sát DẪN NHIỆT (và độ nở dài). Muốn khảo sát đối lưu cần đun nước có hạt màu/thuốc tím; muốn khảo sát bức xạ nhiệt cần so sánh hai bình bề mặt đen và trắng đặt trước nguồn nhiệt.",
          },
          {
            label: "Ứng dụng đời sống",
            text: "Chừa khe hở nhiệt trên đường ray tàu hỏa và cầu thép; dùng băng kép làm rơ-le tự ngắt cho bàn là điện; bình thủy (phích nước) có lớp chân không ngăn dẫn nhiệt – đối lưu và tráng bạc ngăn bức xạ nhiệt.",
          },
        ],
      },
    ],
  },

  // ===== 7. KHTN 8 — BẢO TOÀN KHỐI LƯỢNG & PHẢN ỨNG HÓA HỌC =====
  "khtn8-bao-toan-khoi-luong": {
    theory: [
      {
        heading: "1. Biến đổi hóa học & Định luật bảo toàn khối lượng",
        type: "concept",
        body: "Trong phản ứng hóa học, chỉ có liên kết giữa các nguyên tử thay đổi làm phân tử này biến đổi thành phân tử khác (tạo chất mới), còn số lượng nguyên tử của mỗi nguyên tố trước và sau phản ứng giữ nguyên.",
        points: [
          {
            label: "Bản chất Định luật bảo toàn khối lượng (Lomonosov – Lavoisier)",
            text: "Trong một phản ứng hóa học, tổng khối lượng của các chất sản phẩm bằng tổng khối lượng của các chất tham gia phản ứng.",
          },
          {
            label: "Vai trò của hệ kín trong thí nghiệm",
            text: "Nếu phản ứng có chất khí thoát ra ngoài (hoặc hút khí O₂ từ không khí như khi đốt cháy kim loại) mà làm trong bình hở thì số chỉ cân sẽ thay đổi; chỉ khi cân TOÀN BỘ HỆ KÍN mới kiểm chứng trực tiếp được tổng khối lượng không đổi.",
          },
        ],
      },
      {
        heading: "2. Biểu thức Định luật & Lập phương trình hóa học",
        type: "formula",
        formulas: [
          {
            expression: "A + B → C + D   ⇒   m_A + m_B = m_C + m_D",
            meaning: "Tổng khối lượng các chất tham gia bằng tổng khối lượng các chất sản phẩm",
            condition: "Áp dụng cho phần khối lượng chất THỰC TẾ đã phản ứng (hoặc tổng khối lượng toàn bộ hệ kín trước và sau phản ứng).",
          },
          {
            expression: "BaCl₂ (dd) + Na₂SO₄ (dd)  →  BaSO₄ ↓ (trắng) + 2NaCl (dd)",
            meaning: "Ví dụ phản ứng tạo kết tủa trắng trong dung dịch (không sinh khí bay ra nên tổng khối lượng trên cân giữ nguyên)",
          },
        ],
      },
      {
        heading: "3. Điểm dễ nhầm lẫn & An toàn hóa chất",
        type: "pitfall",
        points: [
          {
            label: "Đốt cháy tờ giấy thấy tro nhẹ hơn KHÔNG vi phạm định luật",
            text: "Khi đốt giấy trong không khí mở, khí CO₂ và hơi nước bay đi mất; nếu gom đủ cả khối lượng khí O₂ tham gia và khí CO₂, H₂O sinh ra thì tổng khối lượng vẫn bảo toàn tuyệt đối.",
          },
          {
            label: "Cảnh báo độc tính muối Barium (BaCl₂)",
            text: "Barium chloride (BaCl₂) là muối tan có độc tính cao; trong học tập ưu tiên quan sát qua mô phỏng số, tuyệt đối không để hóa chất tiếp xúc da/miệng.",
          },
        ],
      },
    ],
  },

  // ===== 8. KHTN 8 — NỒNG ĐỘ DUNG DỊCH & TỐC ĐỘ PHẢN ỨNG =====
  "khtn8-dung-dich-toc-do": {
    theory: [
      {
        heading: "1. Nồng độ dung dịch & Các yếu tố ảnh hưởng tốc độ phản ứng",
        type: "concept",
        body: "Bài học gồm hai mảng kiến thức độc lập: định lượng độ đặc – loãng của dung dịch (nồng độ) và khảo sát mức độ nhanh – chậm của một phản ứng hóa học (tốc độ phản ứng).",
        points: [
          {
            label: "Nồng độ phần trăm (C%) & Nồng độ mol (C_M)",
            text: "C% cho biết số gam chất tan có trong 100 gam dung dịch. C_M cho biết số mol chất tan có trong 1 lít dung dịch.",
          },
          {
            label: "5 yếu tố ảnh hưởng đến tốc độ phản ứng",
            text: "Tốc độ phản ứng tăng khi: (1) Tăng nồng độ chất phản ứng; (2) Tăng nhiệt độ; (3) Tăng diện tích bề mặt tiếp xúc (nghiền nhỏ chất rắn như CaCO₃ dạng bột tác dụng với HCl nhanh hơn dạng viên); (4) Tăng áp suất (với chất khí); (5) Dùng chất xúc tác thích hợp.",
          },
          {
            label: "Vai trò chất xúc tác",
            text: "Chất xúc tác (ví dụ MnO₂ trong phản ứng phân hủy H₂O₂ → H₂O + O₂) làm tăng tốc độ phản ứng nhưng KHÔNG bị tiêu hao (khối lượng và bản chất hóa học giữ nguyên sau phản ứng).",
          },
        ],
      },
      {
        heading: "2. Công thức Nồng độ & Mol",
        type: "formula",
        formulas: [
          {
            expression: "C% = (m_ct / m_dd) × 100%   (với m_dd = m_ct + m_dung môi)",
            meaning: "Nồng độ phần trăm của dung dịch (%)",
            units: "m_ct, m_dd tính theo gam (g)",
          },
          {
            expression: "C_M = n / V   (mol/L hoặc M)   |   n = m / M",
            meaning: "Nồng độ mol (C_M) và số mol chất tan (n)",
            units: "n: số mol (mol); V: thể tích dung dịch (L); M: khối lượng mol (g/mol)",
          },
        ],
      },
      {
        heading: "3. Điểm dễ nhầm lẫn & Ứng dụng thực tế",
        type: "pitfall",
        points: [
          {
            label: "m_dd là khối lượng CẢ DUNG DỊCH, không phải chỉ khối lượng nước",
            text: "Hòa tan 20 g muối vào 80 g nước tạo ra 20 + 80 = 100 g dung dịch → C% = (20/100)×100% = 20% (không phải 20/80 = 25%).",
          },
          {
            label: "Ứng dụng điều chỉnh tốc độ phản ứng",
            text: "Bảo quản thực phẩm trong tủ lạnh (giảm nhiệt độ làm chậm ôi thiu), chẻ nhỏ củi khi nhóm bếp (tăng diện tích tiếp xúc), dùng men tiêu hóa / enzyme làm chất xúc tác sinh học.",
          },
        ],
      },
    ],
  },

  // ===== 9. KHTN 8 — ACID, BASE, THANG pH, OXIDE & MUỐI =====
  "khtn8-acid-base-ph": {
    theory: [
      {
        heading: "1. Phân loại bốn nhóm hợp chất vô cơ & Thang đo pH",
        type: "concept",
        body: "Các hợp chất vô cơ cơ bản được chia thành bốn nhóm có thành phần cấu tạo và tính chất hóa học đặc trưng riêng biệt.",
        points: [
          {
            label: "Acid (ví dụ HCl, H₂SO₄, CH₃COOH)",
            text: "Tạo ion H⁺ trong dung dịch; làm quỳ tím hóa ĐỎ; pH < 7; tác dụng với nhiều kim loại đứng trước H giải phóng khí H₂; tác dụng với base và oxide base tạo muối và nước.",
          },
          {
            label: "Base / Kiềm (ví dụ NaOH, Ca(OH)₂)",
            text: "Tạo ion OH⁻ trong dung dịch (base tan gọi là kiềm); làm quỳ tím hóa XANH, phenolphthalein không màu hóa HỒNG; pH > 7; tác dụng với acid (phản ứng trung hòa) và oxide acid.",
          },
          {
            label: "Oxide (hợp chất 2 nguyên tố trong đó có oxygen)",
            text: "Gồm oxide acid (CO₂, SO₂ — tác dụng kiềm), oxide base (CuO, Fe₂O₃, CaO — tác dụng acid), oxide lưỡng tính (Al₂O₃, ZnO) và oxide trung tính (CO, NO).",
          },
          {
            label: "Muối (ví dụ NaCl, CaCO₃, CuSO₄)",
            text: "Gồm kim loại (hoặc NH₄⁺) liên kết với gốc acid; tham gia phản ứng trao đổi tạo kết tủa, chất khí (ví dụ CaCO₃ + 2HCl → CaCl₂ + H₂O + CO₂↑).",
          },
        ],
      },
      {
        heading: "2. Thang pH & Các phương trình phản ứng tiêu biểu",
        type: "formula",
        formulas: [
          {
            expression: "pH < 7: Môi trường Acid   |   pH = 7: Trung tính   |   pH > 7: Môi trường Base (Kiềm)",
            meaning: "Thang pH phổ biến từ 0 đến 14 đo độ acid – base của dung dịch",
            condition: "pH càng nhỏ tính acid càng mạnh; pH càng lớn tính base càng mạnh.",
          },
          {
            expression: "Acid + Base → Muối + Nước   (Ví dụ: HCl + NaOH → NaCl + H₂O)",
            meaning: "Phản ứng trung hòa giữa acid và base",
          },
          {
            expression: "Zn + 2HCl → ZnCl₂ + H₂↑   |   CuO + 2HCl → CuCl₂ + H₂O",
            meaning: "Tính chất hóa học đặc trưng của dung dịch acid với kim loại hoạt động và oxide base",
          },
        ],
      },
      {
        heading: "3. Điểm dễ nhầm lẫn & Ứng dụng thực tế",
        type: "pitfall",
        points: [
          {
            label: "Không dùng mỗi giấy pH để kết luận tính chất của Oxide và Muối",
            text: "Nhiều oxide (CuO, Fe₂O₃) và muối (CaCO₃) không tan trong nước nên không làm đổi màu giấy chỉ thị pH khô; cần thực hiện phản ứng hóa học tương ứng để nhận biết tính chất.",
          },
          {
            label: "Ứng dụng pH trong đời sống",
            text: "Bón vôi bột CaO / Ca(OH)₂ để khử chua đất trồng (nâng pH đất bị acid); dùng thuốc kháng acid chứa Mg(OH)₂ / Al(OH)₃ trung hòa bớt HCl dư trong dạ dày.",
          },
        ],
      },
    ],
  },

  // ===== 10. CÔNG NGHỆ 8 — TRUYỀN & BIẾN ĐỔI CHUYỂN ĐỘNG CƠ KHÍ =====
  "cn8-truyen-bien-doi-chuyen-dong": {
    theory: [
      {
        heading: "1. Vì sao cần Truyền và Biến đổi chuyển động trong máy móc?",
        type: "concept",
        body: "Động cơ thường chỉ tạo ra một dạng chuyển động quay với tốc độ cố định, trong khi các bộ phận công tác của máy lại ở xa và cần tốc độ hoặc dạng chuyển động khác nhau.",
        points: [
          {
            label: "Truyền động ma sát (Truyền động đai)",
            text: "Truyền chuyển động quay giữa hai trục xa nhau nhờ lực ma sát giữa dây đai và bánh đai; chạy êm nhưng có thể xảy ra trượt đai khi tải nặng.",
          },
          {
            label: "Truyền động ăn khớp (Bánh răng & Xích)",
            text: "Truyền chuyển động nhờ các răng ăn khớp trực tiếp (hai bánh răng ăn khớp ngoài quay NGƯỢC CHIỀU nhau) hoặc qua dây xích (hai đĩa xích quay CÙNG CHIỀU nhau), đảm bảo tỉ số truyền chính xác không bị trượt.",
          },
          {
            label: "Biến đổi chuyển động",
            text: "Cơ cấu tay quay – con trượt (trong động cơ đốt trong, máy khâu) biến chuyển động quay thành chuyển động tịnh tiến qua lại và ngược lại; cơ cấu tay quay – thanh lắc biến quay thành lắc.",
          },
        ],
      },
      {
        heading: "2. Công thức tính Tỉ số truyền (i)",
        type: "formula",
        formulas: [
          {
            expression: "Truyền động đai:   i = n_bị dẫn / n_dẫn = D_dẫn / D_bị dẫn",
            meaning: "Tỉ số truyền phụ thuộc đường kính bánh dẫn (D₁) và bánh bị dẫn (D₂)",
            units: "n: tốc độ quay (vòng/phút); D: đường kính bánh đai (mm hoặc cm)",
          },
          {
            expression: "Truyền động ăn khớp:   i = n_bị dẫn / n_dẫn = Z_dẫn / Z_bị dẫn",
            meaning: "Bánh có số răng ít hơn (Z nhỏ hơn) sẽ quay NHANH HƠN",
            condition: "Nếu i > 1: bộ truyền tăng tốc; nếu i < 1: bộ truyền giảm tốc (tăng lực kéo/mô-men xoắn).",
          },
        ],
      },
      {
        heading: "3. Điểm dễ nhầm lẫn & Ứng dụng thực tế",
        type: "pitfall",
        points: [
          {
            label: "Phân biệt chiều quay của bánh răng và bộ truyền xích",
            text: "Hai bánh răng ăn khớp ngoài luôn quay NGƯỢC CHIỀU nhau; còn hai đĩa xích (như đĩa trước và líp sau xe đạp) luôn quay CÙNG CHIỀU nhau.",
          },
          {
            label: "Ứng dụng xe đạp & hộp số",
            text: "Đĩa trước xe đạp có nhiều răng (ví dụ Z₁ = 44) truyền sang líp sau ít răng (Z₂ = 18) giúp bánh sau quay nhanh hơn bàn đạp i = 44/18 ≈ 2,44 lần.",
          },
        ],
      },
    ],
  },

  // ===== 11. CÔNG NGHỆ 8 — HÌNH CHIẾU VUÔNG GÓC =====
  "cn8-hinh-chieu-vuong-goc": {
    theory: [
      {
        heading: "1. Phương pháp chiếu góc thứ nhất & Ba hình chiếu cơ bản",
        type: "concept",
        body: "Để biểu diễn chính xác hình dạng và kích thước của vật thể 3D trên mặt giấy 2D trong bản vẽ kỹ thuật, người ta chiếu vuông góc vật thể lên ba mặt phẳng chiếu vuông góc với nhau.",
        points: [
          {
            label: "Hình chiếu đứng (hướng chiếu từ trước tới)",
            text: "Nằm ở góc trên bên trái bản vẽ; thể hiện rõ chiều DÀI và chiều CAO của vật thể.",
          },
          {
            label: "Hình chiếu bằng (hướng chiếu từ trên xuống)",
            text: "Đặt thẳng hàng ngay BÊN DƯỚI hình chiếu đứng; thể hiện chiều DÀI và chiều RỘNG của vật thể.",
          },
          {
            label: "Hình chiếu cạnh (hướng chiếu từ trái sang)",
            text: "Đặt ngang hàng ngay BÊN PHẢI hình chiếu đứng; thể hiện chiều RỘNG và chiều CAO của vật thể.",
          },
        ],
      },
      {
        heading: "2. Quy ước nét vẽ & Quan hệ gióng kích thước",
        type: "formula",
        formulas: [
          {
            expression: "Cạnh thấy / đường bao thấy: Nét liền đậm   |   Cạnh khuất: Nét đứt mảnh",
            meaning: "Quy ước tiêu chuẩn TCVN giúp người đọc phân biệt bề mặt nhìn thấy trực tiếp với rãnh/lỗ bị che khuất",
          },
          {
            expression: "Đứng – Bằng: Cùng chiều DÀI   |   Đứng – Cạnh: Cùng chiều CAO   |   Bằng – Cạnh: Cùng chiều RỘNG",
            meaning: "Nguyên tắc gióng thẳng hàng bắt buộc giữa ba hình chiếu vuông góc",
          },
        ],
      },
      {
        heading: "3. Điểm dễ nhầm lẫn & Ứng dụng thực tế",
        type: "pitfall",
        points: [
          {
            label: "Không đặt sai vị trí 3 hình chiếu theo phương pháp chiếu góc thứ nhất",
            text: "Theo tiêu chuẩn Việt Nam (TCVN — góc chiếu thứ nhất), hình chiếu bằng phải nằm DƯỚI hình chiếu đứng và hình chiếu cạnh (nhìn từ trái sang) nằm BÊN PHẢI hình chiếu đứng.",
          },
          {
            label: "Ứng dụng bản vẽ kỹ thuật",
            text: "Là ngôn ngữ chung trong thiết kế cơ khí, kiến trúc xây dựng, in 3D và gia công CNC.",
          },
        ],
      },
    ],
  },

  // ===== 12. TOÁN 8 — HÀM SỐ BẬC NHẤT y = ax + b (a ≠ 0) =====
  "toan8-ham-so-bac-nhat": {
    theory: [
      {
        heading: "1. Khái niệm Hàm số bậc nhất & Đồ thị đường thẳng",
        type: "concept",
        body: "Hàm số bậc nhất có dạng y = ax + b (với a, b là các số cho trước và a ≠ 0). Đồ thị của hàm số bậc nhất là một đường thẳng trên mặt phẳng tọa độ Oxy.",
        points: [
          {
            label: "Hệ số góc a",
            text: "Quyết định độ dốc và hướng đi của đường thẳng: nếu a > 0, đường thẳng đi lên từ trái sang phải (góc tạo với trục Ox là góc nhọn); nếu a < 0, đường thẳng đi xuống từ trái sang phải (góc tù).",
          },
          {
            label: "Tung độ gốc b",
            text: "Đường thẳng luôn cắt trục tung Oy tại điểm có tọa độ (0; b) và cắt trục hoành Ox tại điểm (−b/a; 0).",
          },
          {
            label: "Vị trí tương đối của hai đường thẳng y = ax + b và y = a'x + b'",
            text: "Song song khi a = a' và b ≠ b'; Trùng nhau khi a = a' và b = b'; Cắt nhau khi a ≠ a'.",
          },
        ],
      },
      {
        heading: "2. Các điều kiện đại số quan trọng",
        type: "formula",
        formulas: [
          {
            expression: "y = ax + b   (a ≠ 0)",
            meaning: "Dạng tổng quát của hàm số bậc nhất một ẩn",
            condition: "Bắt buộc a ≠ 0 (nếu a = 0 thì y = b là hàm hằng nằm ngang, không phải hàm số bậc nhất).",
          },
          {
            expression: "d // d' ⇔ a = a' và b ≠ b'   |   d ≡ d' ⇔ a = a', b = b'   |   d cắt d' ⇔ a ≠ a'",
            meaning: "Điều kiện song song, trùng nhau và cắt nhau của hai đường thẳng",
          },
        ],
      },
      {
        heading: "3. Điểm dễ nhầm lẫn & Ứng dụng thực tế",
        type: "pitfall",
        points: [
          {
            label: "Đừng quên kiểm tra điều kiện b ≠ b' khi xét song song",
            text: "Hai đường thẳng có cùng hệ số góc a = a' nhưng b = b' thì TRÙNG NHAU chứ không song song.",
          },
          {
            label: "Ứng dụng thực tế",
            text: "Tính cước taxi (y = giá mở cửa b + đơn giá a × số km x), biểu diễn mối quan hệ tuyến tính giữa chi phí và số lượng sản phẩm, hay đồ thị chuyển động đều.",
          },
        ],
      },
    ],
  },

  // ===== 13. TOÁN 8 — ĐỊNH LÍ THALÈS, ĐƯỜNG TRUNG BÌNH & PHÂN GIÁC =====
  "toan8-dinh-li-thales": {
    theory: [
      {
        heading: "1. Ba định lí nền tảng về đoạn thẳng tỉ lệ trong tam giác",
        type: "concept",
        body: "Định lí Thalès, tính chất đường trung bình và tính chất đường phân giác là ba công cụ cốt lõi để tính độ dài đoạn thẳng và chứng minh song song trong hình học phẳng.",
        points: [
          {
            label: "1. Định lí Thalès (thuận & đảo)",
            text: "Nếu một đường thẳng song song với một cạnh của tam giác và cắt hai cạnh còn lại thì nó định ra trên hai cạnh đó những đoạn thẳng tương ứng tỉ lệ. Ngược lại, nếu một đường thẳng cắt hai cạnh của tam giác và định ra các đoạn thẳng tương ứng tỉ lệ thì đường thẳng đó song song với cạnh thứ ba.",
          },
          {
            label: "2. Đường trung bình của tam giác",
            text: "Là đoạn thẳng nối trung điểm hai cạnh của tam giác: song song với cạnh thứ ba và có độ dài bằng một nửa cạnh ấy.",
          },
          {
            label: "3. Tính chất đường phân giác của tam giác",
            text: "Đường phân giác của một góc chia cạnh đối diện thành hai đoạn thẳng tỉ lệ với hai cạnh kề hai đoạn ấy.",
          },
        ],
      },
      {
        heading: "2. Hệ thức tỉ lệ chuẩn (với ΔABC, MN // BC và phân giác AD)",
        type: "formula",
        formulas: [
          {
            expression: "AM / AB = AN / AC = MN / BC   |   AM / MB = AN / NC",
            meaning: "Định lí Thalès và hệ quả khi MN // BC (M ∈ AB, N ∈ AC)",
            condition: "Bắt buộc có điều kiện đường thẳng MN song song với cạnh BC.",
          },
          {
            expression: "MN // BC và MN = (1/2) · BC",
            meaning: "Tính chất đường trung bình (khi M, N lần lượt là trung điểm AB, AC)",
          },
          {
            expression: "DB / DC = AB / AC",
            meaning: "Tính chất đường phân giác AD của góc A (D ∈ BC)",
            condition: "Không cần điều kiện song song; tỉ số là giữa hai đoạn trên cạnh đối diện với hai cạnh kề tương ứng.",
          },
        ],
      },
      {
        heading: "3. Điểm dễ nhầm lẫn & Ứng dụng thực tế",
        type: "pitfall",
        points: [
          {
            label: "Không dùng lẫn tỉ số cạnh song song MN / BC với tỉ số đoạn AM / MB",
            text: "Theo hệ quả Thalès: MN / BC = AM / AB (đoạn trên chia CẢ CẠNH), KHÔNG bằng AM / MB!",
          },
          {
            label: "Ứng dụng đo gián tiếp",
            text: "Đo bề rộng khúc sông hoặc chiều cao cây, cột cờ bằng cọc ngắm tạo tam giác có cạnh song song.",
          },
        ],
      },
    ],
  },

  // ===== 14. TOÁN 8 — ĐỊNH LÍ PYTHAGORE & TAM GIÁC ĐỒNG DẠNG =====
  "toan8-pythagore-dong-dang": {
    theory: [
      {
        heading: "1. Định lí Pythagore & Các trường hợp đồng dạng của tam giác",
        type: "concept",
        body: "Định lí Pythagore liên hệ ba cạnh trong một tam giác vuông, còn tam giác đồng dạng mở rộng khái niệm 'cùng hình dạng nhưng khác kích thước tỉ lệ' giữa hai tam giác bất kỳ.",
        points: [
          {
            label: "Định lí Pythagore (thuận & đảo)",
            text: "Trong một tam giác vuông, bình phương độ dài cạnh huyền (cạnh đối diện góc vuông) bằng tổng bình phương độ dài hai cạnh góc vuông. Ngược lại, nếu tam giác có bình phương một cạnh bằng tổng bình phương hai cạnh kia thì tam giác đó là tam giác vuông.",
          },
          {
            label: "Ba trường hợp đồng dạng của hai tam giác",
            text: "(1) Cạnh – Cạnh – Cạnh (c.c.c): ba cặp cạnh tỉ lệ; (2) Cạnh – Góc – Cạnh (c.g.c): hai cặp cạnh tỉ lệ và góc xen giữa bằng nhau; (3) Góc – Góc (g.g): có hai cặp góc tương ứng bằng nhau.",
          },
          {
            label: "Tỉ số chu vi & tỉ số diện tích",
            text: "Nếu ΔA'B'C' ∽ ΔABC theo tỉ số đồng dạng k thì tỉ số chu vi bằng k, còn tỉ số diện tích bằng k².",
          },
        ],
      },
      {
        heading: "2. Công thức Pythagore & Tỉ số đồng dạng",
        type: "formula",
        formulas: [
          {
            expression: "c² = a² + b²   (c là cạnh huyền; a, b là hai cạnh góc vuông)",
            meaning: "Định lí Pythagore trong tam giác vuông",
            condition: "Chỉ áp dụng cho TAM GIÁC VUÔNG; cạnh huyền c luôn là cạnh dài nhất.",
          },
          {
            expression: "ΔA'B'C' ∽ ΔABC  ⇒  A'B'/AB = B'C'/BC = C'A'/CA = k   |   S'/S = k²",
            meaning: "Các cạnh tương ứng tỉ lệ theo cùng tỉ số đồng dạng k",
          },
        ],
      },
      {
        heading: "3. Điểm dễ nhầm lẫn & Ứng dụng thực tế",
        type: "pitfall",
        points: [
          {
            label: "Xác định đúng đỉnh tương ứng khi viết ký hiệu đồng dạng",
            text: "Viết ΔA'B'C' ∽ ΔABC nghĩa là góc A' = góc A, góc B' = góc B, góc C' = góc C; viết sai thứ tự đỉnh sẽ dẫn tới lập sai tỉ lệ cạnh.",
          },
          {
            label: "Ứng dụng đo chiều cao bằng bóng nắng hoặc gương phẳng",
            text: "Cùng một thời điểm, tia nắng Mặt Trời chiếu song song nên tam giác tạo bởi cột cờ – bóng cột cờ đồng dạng (g.g) với tam giác tạo bởi cọc chuẩn – bóng cọc chuẩn, từ đó suy ra chiều cao cột cờ.",
          },
        ],
      },
    ],
  },
};
