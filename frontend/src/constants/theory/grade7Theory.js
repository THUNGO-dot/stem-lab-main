/**
 * Dữ liệu lý thuyết trọng tâm (Tab 1) cho toàn bộ 12 bài học Lớp 7
 * (9 bài KHTN 7 + 3 bài Toán 7).
 */

export const GRADE_7_THEORY = {
  // ===== 1. KHTN 7 — ĐO TỐC ĐỘ & ĐỒ THỊ s–t =====
  "khtn7-toc-do-do-thi": {
    theory: [
      {
        heading: "1. Khái niệm Tốc độ & Đồ thị quãng đường – thời gian (s–t)",
        type: "concept",
        body: "Tốc độ cho biết mức độ nhanh hay chậm của chuyển động và được xác định bằng quãng đường đi được trong một đơn vị thời gian.",
        points: [
          {
            label: "Tốc độ trung bình vs Tốc độ tức thời",
            text: "Tốc độ trung bình v = s / t tính trên cả một quãng đường và khoảng thời gian nhất định; còn tốc độ tại một thời điểm (tốc kế trên xe) có thể thay đổi liên tục khi xe tăng tốc hay giảm tốc.",
          },
          {
            label: "Đồ thị quãng đường – thời gian (s–t)",
            text: "Trục hoành biểu diễn thời gian t, trục tung biểu diễn quãng đường s. Khi vật chuyển động đều (tốc độ không đổi), đồ thị s–t là một đoạn thẳng nghiêng; độ dốc càng lớn thì tốc độ càng lớn; đoạn nằm ngang biểu thị vật đang đứng yên.",
          },
          {
            label: "Đo tốc độ bằng cổng quang điện",
            text: "Đồng hồ đo thời gian hiện số tự động bắt đầu đếm khi vật chắn cổng quang điện 1 và dừng khi vật chắn cổng quang điện 2, giúp giảm tối đa sai số phản xạ tay so với bấm giây thủ công.",
          },
        ],
      },
      {
        heading: "2. Công thức tính tốc độ & Quy đổi đơn vị",
        type: "formula",
        formulas: [
          {
            expression: "v = s / t   ⇒   s = v · t   |   t = s / v",
            meaning: "Công thức liên hệ tốc độ (v), quãng đường (s) và thời gian đi (t)",
            units: "Đơn vị SI: s (m), t (s), v (m/s). Đơn vị thông dụng: km/h",
          },
          {
            expression: "1 m/s = 3,6 km/h   |   1 km/h = (1 / 3,6) m/s",
            meaning: "Công thức quy đổi nhanh giữa m/s và km/h",
            condition: "Ví dụ: 36 km/h = 10 m/s; 72 km/h = 20 m/s.",
          },
        ],
      },
      {
        heading: "3. Điểm dễ nhầm lẫn & Ứng dụng thực tế",
        type: "pitfall",
        points: [
          {
            label: "Không phải mọi chuyển động đều có đồ thị s–t là đường thẳng",
            text: "Chỉ chuyển động thẳng đều (tốc độ không đổi) mới có đồ thị s–t là đường thẳng; chuyển động nhanh dần hay chậm dần có đồ thị s–t là đường cong.",
          },
          {
            label: "An toàn giao thông & Khoảng cách an toàn",
            text: "Xe chạy tốc độ càng cao thì quãng đường dừng xe (gồm quãng đường phản ứng + quãng đường phanh) càng dài, do đó cần tuân thủ giới hạn tốc độ và giữ khoảng cách an toàn theo quy định.",
          },
        ],
      },
    ],
  },

  // ===== 2. KHTN 7 — SÓNG ÂM, ĐỘ CAO – ĐỘ TO & PHẢN XẠ ÂM =====
  "khtn7-song-am": {
    theory: [
      {
        heading: "1. Nguồn âm, Sóng âm & Các đặc trưng của âm",
        type: "concept",
        body: "Các vật phát ra âm thanh đều dao động (nguồn âm). Dao động lan truyền qua các môi trường đàn hồi (rắn, lỏng, khí) tạo thành sóng âm.",
        points: [
          {
            label: "Môi trường truyền âm",
            text: "Âm truyền được trong chất rắn, lỏng, khí và KHÔNG truyền được trong chân không. Tốc độ truyền âm thông thường: v_rắn > v_lỏng > v_khí (trong không khí ở 20 °C khoảng 340 m/s).",
          },
          {
            label: "Tần số & Độ cao của âm",
            text: "Tần số (f) là số dao động thực hiện trong 1 giây (đơn vị Hz). Tần số càng lớn → âm phát ra càng cao (bổng); tần số càng nhỏ → âm càng thấp (trầm).",
          },
          {
            label: "Biên độ dao động & Độ to của âm",
            text: "Biên độ dao động là độ lệch lớn nhất của vật khỏi vị trí cân bằng. Biên độ dao động càng lớn → âm nghe càng to (nhưng độ to còn phụ thuộc cảm nhận của tai người và mức cường độ âm đo bằng dB, không đồng nhất hoàn toàn với biên độ).",
          },
          {
            label: "Phản xạ âm & Tiếng vang",
            text: "Âm gặp mặt chắn cứng, nhẵn (tường gạch, đá) phản xạ tốt; gặp vật mềm, xốp (rèm vải, mút tiêu âm) phản xạ kém. Tiếng vang nghe rõ khi âm phản xạ đến tai chậm hơn âm trực tiếp ít nhất 1/15 giây.",
          },
        ],
      },
      {
        heading: "2. Công thức tần số & Điều kiện nghe tiếng vang",
        type: "formula",
        formulas: [
          {
            expression: "f = N / t",
            meaning: "Tần số dao động (Hz): số dao động N thực hiện trong thời gian t (s)",
            units: "Tai người bình thường nghe được âm có tần số khoảng 20 Hz – 20 000 Hz",
          },
          {
            expression: "d ≥ (v · t_min) / 2 ≈ (340 · 1/15) / 2 ≈ 11,3 m",
            meaning: "Khoảng cách tối thiểu từ nguồn âm đến mặt phản xạ trong không khí để nghe rõ tiếng vang",
            condition: "Âm truyền đi tới tường rồi phản xạ quay lại tai nên tổng quãng đường là 2d.",
          },
        ],
      },
      {
        heading: "3. Điểm dễ nhầm lẫn & Ứng dụng thực tế",
        type: "pitfall",
        points: [
          {
            label: "Không nhầm lẫn Độ cao (tần số) với Độ to (biên độ)",
            text: "Đánh mạnh vào dây đàn làm tăng biên độ → âm to hơn nhưng tần số không đổi nên nốt nhạc vẫn giữ nguyên độ cao.",
          },
          {
            label: "Ứng dụng chống ô nhiễm tiếng ồn",
            text: "Trồng cây xanh ven đường, dùng tường tiêu âm, kính hai lớp và vật liệu xốp trong phòng thu, rạp chiếu phim để hấp thụ bớt âm phản xạ.",
          },
        ],
      },
    ],
  },

  // ===== 3. KHTN 7 — PHẢN XẠ ÁNH SÁNG & GƯƠNG PHẲNG =====
  "khtn7-anh-sang-guong-phang": {
    theory: [
      {
        heading: "1. Định luật phản xạ ánh sáng & Ảnh tạo bởi gương phẳng",
        type: "concept",
        body: "Khi tia sáng chiếu tới bề mặt nhẵn bóng (như gương phẳng), tia sáng bị hắt trở lại môi trường cũ theo quy luật xác định gọi là hiện tượng phản xạ ánh sáng.",
        points: [
          {
            label: "Các yếu tố trên hình vẽ phản xạ",
            text: "Tia tới (SI), điểm tới (I), pháp tuyến (IN vuông góc với mặt gương tại I), tia phản xạ (IR). Góc tới i = ∠SIN và góc phản xạ i' = ∠NIR đều được đo so với PHÁP TUYẾN.",
          },
          {
            label: "Phản xạ gương vs Phản xạ khuếch tán",
            text: "Trên mặt phẳng nhẵn bóng, chùm tia song song phản xạ theo một hướng xác định (nhìn thấy ảnh rõ). Trên mặt gồ ghề, tia phản xạ tản ra nhiều hướng (phản xạ khuếch tán — giúp ta nhìn thấy mọi vật từ nhiều phía nhưng không thấy ảnh gương).",
          },
          {
            label: "Tính chất ảnh tạo bởi gương phẳng",
            text: "Là ảnh ảo (không hứng được trên màn chắn), có kích thước bằng vật, và đối xứng với vật qua mặt phẳng gương.",
          },
        ],
      },
      {
        heading: "2. Biểu thức Định luật phản xạ ánh sáng",
        type: "formula",
        formulas: [
          {
            expression: "i' = i   (∠NIR = ∠SIN)",
            meaning: "Góc phản xạ luôn bằng góc tới",
            condition: "Tia phản xạ nằm trong mặt phẳng tới (mặt phẳng chứa tia tới và pháp tuyến tại điểm tới).",
          },
          {
            expression: "d_ảnh = d_vật   |   h_ảnh = h_vật",
            meaning: "Khoảng cách từ ảnh đến gương phẳng bằng khoảng cách từ vật đến gương; chiều cao ảnh bằng chiều cao vật",
          },
        ],
      },
      {
        heading: "3. Điểm dễ nhầm lẫn & Ứng dụng thực tế",
        type: "pitfall",
        points: [
          {
            label: "Góc tới đo so với PHÁP TUYẾN, không phải mặt gương",
            text: "Nếu tia tới hợp với mặt gương góc 30° thì góc tới là i = 90° − 30° = 60° (và góc phản xạ i' = 60°).",
          },
          {
            label: "Ứng dụng thực tế",
            text: "Gương soi sinh hoạt, kính tiềm vọng tàu ngầm (hai gương phẳng đặt song song nghiêng 45°), gương nha khoa.",
          },
        ],
      },
    ],
  },

  // ===== 4. KHTN 7 — NAM CHÂM & NAM CHÂM ĐIỆN =====
  "khtn7-nam-cham-dien": {
    theory: [
      {
        heading: "1. Từ trường, Từ phổ và Nam châm điện",
        type: "concept",
        body: "Xung quanh nam châm và xung quanh dòng điện tồn tại từ trường — dạng vật chất đặc biệt gây ra lực từ tác dụng lên nam châm hoặc vật liệu từ đặt trong nó.",
        points: [
          {
            label: "Hai cực từ của nam châm",
            text: "Mọi nam châm đều có hai cực Bắc (N) và Nam (S). Các cực cùng tên đẩy nhau, các cực khác tên hút nhau.",
          },
          {
            label: "Từ phổ & Đường sức từ",
            text: "Rắc mạt sắt xung quanh nam châm cho hình ảnh các đường mạt sắt sắp xếp cong nối hai cực gọi là từ phổ. Đường sức từ bên ngoài nam châm có chiều đi ra từ cực Bắc (N) và đi vào ở cực Nam (S).",
          },
          {
            label: "Nam châm điện",
            text: "Gồm ống dây dẫn quấn quanh lõi sắt non nối với nguồn điện. Khác với nam châm vĩnh cửu, nam châm điện có thể bật/tắt từ tính, đảo chiều cực từ khi đổi chiều dòng điện và thay đổi lực từ bằng cách tăng số vòng dây hoặc cường độ dòng điện.",
          },
        ],
      },
      {
        heading: "2. Quy ước chiều đường sức từ & Các yếu tố tăng lực từ",
        type: "formula",
        formulas: [
          {
            expression: "Bên ngoài nam châm: Ra cực Bắc (N) → Vào cực Nam (S)",
            meaning: "Chiều đường sức từ tại một điểm trùng với hướng từ cực Nam sang cực Bắc của kim la bàn đặt cân bằng tại điểm đó",
          },
          {
            expression: "Tăng lực từ nam châm điện: Tăng cường độ dòng điện (I) • Tăng số vòng dây (n) • Lắp lõi sắt non",
            meaning: "Ba biện pháp cơ bản làm mạnh từ trường của nam châm điện",
          },
        ],
      },
      {
        heading: "3. Điểm dễ nhầm lẫn & Ứng dụng thực tế",
        type: "pitfall",
        points: [
          {
            label: "Mạt sắt KHÔNG chỉ ra được chiều đường sức từ",
            text: "Mạt sắt chỉ giúp hình dung hình dạng và mật độ mạnh/yếu của từ trường (từ phổ). Muốn xác định chiều đường sức từ bắt buộc phải dùng kim nam châm nhỏ hoặc la bàn.",
          },
          {
            label: "Ứng dụng thực tế",
            text: "La bàn định hướng dựa vào từ trường Trái Đất; nam châm điện trong cần cẩu hút sắt phế liệu, chuông điện, rơ-le điện từ và loa điện động.",
          },
        ],
      },
    ],
  },

  // ===== 5. KHTN 7 — CẤU TẠO NGUYÊN TỬ & MÔ HÌNH RUTHERFORD – BOHR =====
  "khtn7-nguyen-tu-bohr": {
    theory: [
      {
        heading: "1. Cấu tạo nguyên tử & Mô hình trực quan Rutherford – Bohr",
        type: "concept",
        body: "Nguyên tử là hạt vô cùng nhỏ, trung hòa về điện, gồm hạt nhân ở tâm (chứa proton mang điện tích dương và neutron không mang điện) cùng vỏ nguyên tử chứa các electron mang điện tích âm.",
        points: [
          {
            label: "Các hạt cơ bản cấu tạo nguyên tử",
            text: "Proton (p, điện tích +1, khối lượng ≈ 1 amu), Neutron (n, không mang điện, khối lượng ≈ 1 amu), Electron (e, điện tích −1, khối lượng rất nhỏ ≈ 0,00055 amu).",
          },
          {
            label: "Sự phân bố electron theo lớp (mô hình Bohr)",
            text: "Các electron được sắp xếp thành từng lớp từ trong ra ngoài (lớp 1 tối đa 2e, lớp 2 tối đa 8e, lớp 3 với các nguyên tố nhẹ Z ≤ 20 điền tối đa 8e ở lớp ngoài cùng).",
          },
          {
            label: "Ý nghĩa số hiệu nguyên tử (Z)",
            text: "Số proton trong hạt nhân quyết định đặc trưng của nguyên tố hóa học và chính là số thứ tự ô của nguyên tố trong Bảng tuần hoàn.",
          },
        ],
      },
      {
        heading: "2. Các hệ thức cơ bản về nguyên tử",
        type: "formula",
        formulas: [
          {
            expression: "Số proton (p) = Số electron (e) = Số hiệu nguyên tử (Z)",
            meaning: "Nguyên tử luôn trung hòa về điện",
          },
          {
            expression: "Khối lượng nguyên tử (amu) ≈ Số proton + Số neutron",
            meaning: "Do khối lượng electron quá nhỏ nên khối lượng nguyên tử tập trung hầu hết ở hạt nhân",
            units: "amu (đơn vị khối lượng nguyên tử); 1 amu ≈ 1,6605 × 10⁻²⁴ g",
          },
        ],
      },
      {
        heading: "3. Điểm dễ nhầm lẫn & Giới hạn của mô hình",
        type: "pitfall",
        points: [
          {
            label: "Mô hình Rutherford – Bohr chỉ là mô hình trực quan cấp THCS",
            text: "Các vòng tròn đồng tâm giúp học sinh dễ đếm số lớp và số electron lớp ngoài cùng; trong vật lý hiện đại, electron không chuyển động theo quỹ đạo tròn phẳng như hành tinh mà phân bố theo vùng xác suất (orbital).",
          },
          {
            label: "Đừng quên vai trò electron lớp ngoài cùng",
            text: "Số electron ở lớp ngoài cùng quyết định tính chất hóa học cơ bản của nguyên tố (khí hiếm có lớp vỏ bền vững với 8e, riêng Helium là 2e).",
          },
        ],
      },
    ],
  },

  // ===== 6. KHTN 7 — ĐƠN CHẤT, HỢP CHẤT, LIÊN KẾT HÓA HỌC & HÓA TRỊ =====
  "khtn7-phan-tu-lien-ket": {
    theory: [
      {
        heading: "1. Phân biệt Đơn chất – Hợp chất & Hai loại liên kết hóa học",
        type: "concept",
        body: "Các nguyên tử kết hợp với nhau tạo thành phân tử nhờ liên kết hóa học để đạt lớp vỏ electron bền vững giống khí hiếm.",
        points: [
          {
            label: "Đơn chất vs Hợp chất",
            text: "Đơn chất tạo nên từ 1 nguyên tố hóa học (ví dụ: O₂, H₂, Fe, Cu). Hợp chất tạo nên từ 2 nguyên tố hóa học trở lên liên kết với nhau (ví dụ: H₂O, CO₂, NaCl).",
          },
          {
            label: "Liên kết ion",
            text: "Hình thành do lực hút tĩnh điện giữa các ion mang điện tích trái dấu (thường xảy ra giữa kim loại nhường electron thành ion dương và phi kim nhận electron thành ion âm, ví dụ NaCl, MgO).",
          },
          {
            label: "Liên kết cộng hóa trị",
            text: "Hình thành do sự DÙNG CHUNG một hay nhiều cặp electron giữa hai nguyên tử (thường xảy ra giữa các nguyên tử phi kim với nhau, ví dụ H₂, Cl₂, H₂O, CO₂, NH₃).",
          },
        ],
      },
      {
        heading: "2. Quy tắc hóa trị & Khối lượng phân tử",
        type: "formula",
        formulas: [
          {
            expression: "Với hợp chất AₓBᵧ (hóa trị a, b):   x · a = y · b",
            meaning: "Quy tắc hóa trị: tích chỉ số và hóa trị của nguyên tố này bằng tích chỉ số và hóa trị của nguyên tố kia",
            condition: "Dùng để lập công thức hóa học khi biết hóa trị hoặc tính hóa trị chưa biết.",
          },
          {
            expression: "KLPT(AₓBᵧ) = x · KLNT(A) + y · KLNT(B)",
            meaning: "Khối lượng phân tử (amu) bằng tổng khối lượng các nguyên tử tạo nên phân tử",
            units: "Ví dụ: KLPT(H₂O) = 2×1 + 16 = 18 amu; KLPT(CO₂) = 12 + 2×16 = 44 amu",
          },
        ],
      },
      {
        heading: "3. Điểm dễ nhầm lẫn & Ứng dụng thực tế",
        type: "pitfall",
        points: [
          {
            label: "Không áp dụng cơ chế 'nhường – nhận electron' cho mọi phân tử",
            text: "H₂O, CO₂, CH₄ hình thành bằng liên kết CỘNG HÓA TRỊ (dùng chung cặp electron), không phải nhường – nhận electron tạo ion như NaCl.",
          },
          {
            label: "Tính chất vật lý đặc trưng",
            text: "Hợp chất ion (như muối ăn NaCl) thường ở thể rắn, nhiệt độ nóng chảy cao, tan trong nước tạo dung dịch dẫn điện; nhiều hợp chất cộng hóa trị (H₂O, CO₂, O₂) có nhiệt độ sôi thấp hơn và không dẫn điện ở trạng thái tinh khiết.",
          },
        ],
      },
    ],
  },

  // ===== 7. KHTN 7 — QUANG HỢP Ở THỰC VẬT =====
  "khtn7-quang-hop": {
    theory: [
      {
        heading: "1. Bản chất Quang hợp & Các yếu tố ảnh hưởng",
        type: "concept",
        body: "Quang hợp là quá trình lá cây sử dụng nước và khí carbon dioxide nhờ năng lượng ánh sáng đã được diệp lục hấp thụ để tổng hợp chất hữu cơ (glucose/tinh bột) và giải phóng khí oxygen.",
        points: [
          {
            label: "Cơ quan & Bào quan thực hiện",
            text: "Chủ yếu diễn ra ở LÁ CÂY (trong bào quan lục lạp chứa sắc tố diệp lục). Nước được rễ hút vận chuyển lên lá qua mạch gỗ; khí CO₂ đi vào lá qua khí khổng.",
          },
          {
            label: "Hai thí nghiệm kiểm chứng độc lập",
            text: "(1) Thí nghiệm bịt băng đen một phần lá rồi thử bằng dung dịch iodine chứng minh quang hợp tạo ra TINH BỘT ở vùng có ánh sáng (nhuộm xanh tím). (2) Thí nghiệm đếm bọt khí ở cành rong đuôi chó khảo sát ảnh hưởng của cường độ ánh sáng, CO₂ và nhiệt độ.",
          },
          {
            label: "Các yếu tố ảnh hưởng đến quang hợp",
            text: "Ánh sáng (cường độ & thành phần), nồng độ CO₂, nước và nhiệt độ (quá nóng hoặc quá lạnh đều làm giảm tốc độ quang hợp).",
          },
        ],
      },
      {
        heading: "2. Phương trình chữ của quá trình Quang hợp",
        type: "formula",
        formulas: [
          {
            expression: "Nước + Carbon dioxide  —(Ánh sáng, Diệp lục)→  Glucose (Chất hữu cơ) + Oxygen",
            meaning: "Quá trình chuyển hóa quang năng thành hóa năng tích lũy trong chất hữu cơ",
            condition: "Cần đồng thời có ánh sáng thích hợp và diệp lục.",
          },
        ],
      },
      {
        heading: "3. Điểm dễ nhầm lẫn & Ứng dụng thực tế",
        type: "pitfall",
        points: [
          {
            label: "Bọt khí ở rong chỉ là dấu hiệu GIÁN TIẾP",
            text: "Việc đếm số bọt khí nổi lên giúp ước lượng tốc độ quang hợp; để khẳng định khí thoát ra là oxygen cần thử bằng que đóm còn tàn đỏ (tàn đỏ bùng cháy sáng hơn).",
          },
          {
            label: "Ứng dụng trong nông nghiệp",
            text: "Trồng cây đúng mật độ, đúng thời vụ, tưới đủ nước và chiếu sáng bổ sung trong nhà kính để tối ưu hóa năng suất quang hợp.",
          },
        ],
      },
    ],
  },

  // ===== 8. KHTN 7 — HÔ HẤP TẾ BÀO Ở HẠT NẢY MẦM =====
  "khtn7-ho-hap-te-bao": {
    theory: [
      {
        heading: "1. Bản chất của Hô hấp tế bào",
        type: "concept",
        body: "Hô hấp tế bào là quá trình phân giải chất hữu cơ (chủ yếu là glucose) với sự tham gia của oxygen để giải phóng năng lượng (ATP và một phần nhiệt năng) cung cấp cho mọi hoạt động sống của tế bào, đồng thời tạo ra khí carbon dioxide và nước.",
        points: [
          {
            label: "Nơi diễn ra & Thời gian diễn ra",
            text: "Ở sinh vật nhân thực, hô hấp tế bào diễn ra chủ yếu tại TI THỂ, xảy ra liên tục cả ngày lẫn đêm ở mọi tế bào sống (hạt đang nảy mầm hô hấp rất mạnh).",
          },
          {
            label: "Tách biệt dụng cụ kiểm chứng từng sản phẩm",
            text: "Dùng nước vôi trong Ca(OH)₂ bị vẩn đục để nhận biết khí CO₂ thải ra; dùng bình giữ nhiệt cắm nhiệt kế phòng thí nghiệm để ghi nhận sự tỏa nhiệt (nhiệt độ trong bình chứa hạt nảy mầm tăng cao hơn bình đối chứng chứa hạt luộc chín).",
          },
        ],
      },
      {
        heading: "2. Phương trình chữ của Hô hấp tế bào",
        type: "formula",
        formulas: [
          {
            expression: "Glucose + Oxygen  →  Carbon dioxide + Nước + Năng lượng (ATP + Nhiệt)",
            meaning: "Quá trình phân giải chất hữu cơ giải phóng năng lượng cho tế bào sống",
            condition: "Ngược chiều về chất tham gia và sản phẩm so với quang hợp, nhưng cả hai quá trình có mối quan hệ mật thiết hỗ trợ nhau.",
          },
        ],
      },
      {
        heading: "3. Điểm dễ nhầm lẫn & Ứng dụng thực tế",
        type: "pitfall",
        points: [
          {
            label: "Cây xanh hô hấp CẢ BAN NGÀY LẪN BAN ĐÊM",
            text: "Không phải ban ngày cây chỉ quang hợp còn ban đêm mới hô hấp; thực tế cây hô hấp suốt 24/24 giờ, chỉ khác là ban ngày tốc độ quang hợp mạnh hơn hô hấp nhiều nên lượng O₂ thải ra vượt trội.",
          },
          {
            label: "Ứng dụng bảo quản nông sản",
            text: "Muốn bảo quản hạt giống, rau củ lâu hỏng cần hạn chế hô hấp tế bào bằng cách phơi khô (giảm độ ẩm), bảo quản lạnh (tủ lạnh/kho lạnh) hoặc điều chỉnh nồng độ CO₂/O₂ trong kho bảo quản.",
          },
        ],
      },
    ],
  },

  // ===== 9. KHTN 7 — VẬN CHUYỂN NƯỚC & THOÁT HƠI NƯỚC Ở THỰC VẬT =====
  "khtn7-van-chuyen-nuoc": {
    theory: [
      {
        heading: "1. Con đường vận chuyển nước, muối khoáng & Thoát hơi nước",
        type: "concept",
        body: "Thực vật hấp thụ nước và muối khoáng từ đất qua lông hút của rễ, vận chuyển lên thân và lá qua hệ thống mạch dẫn chuyên hóa.",
        points: [
          {
            label: "Mạch gỗ (Xylem)",
            text: "Vận chuyển nước và muối khoáng hòa tan theo chiều MỘT CHIỀU từ rễ lên thân và lá.",
          },
          {
            label: "Mạch rây (Phloem)",
            text: "Vận chuyển các chất hữu cơ do lá tổng hợp từ quang hợp đến các cơ quan khác (rễ, thân, hoa, quả, hạt).",
          },
          {
            label: "Thoát hơi nước qua khí khổng ở lá",
            text: "Phần lớn nước cây hút vào được thoát ra ngoài dưới dạng hơi nước qua khí khổng. Quá trình này tạo ra lực hút kéo dòng nước đi lên, giúp hạ nhiệt bề mặt lá và mở khí khổng cho CO₂ khuếch tán vào lá để quang hợp.",
          },
        ],
      },
      {
        heading: "2. Phân biệt hai thí nghiệm khảo sát độc lập",
        type: "formula",
        formulas: [
          {
            expression: "Cắm cành hoa trắng / cần tây vào nước pha màu  →  Chứng minh mạch gỗ vận chuyển nước",
            meaning: "Cắt ngang thân thấy các bó mạch gỗ nhuộm màu rõ rệt và cánh hoa chuyển màu dần",
          },
          {
            expression: "Trùm túi nilon kín cành có lá vs cành vặt hết lá  →  Chứng minh sự thoát hơi nước qua lá",
            meaning: "Thành túi nilon ở cành có lá đọng nhiều hơi nước mờ, còn cành không có lá hầu như không có",
          },
        ],
      },
      {
        heading: "3. Điểm dễ nhầm lẫn & Ứng dụng thực tế",
        type: "pitfall",
        points: [
          {
            label: "Thí nghiệm nước màu không đủ để kết luận về thoát hơi nước",
            text: "Cắm cành vào nước màu chỉ trực tiếp minh họa sự vận chuyển nước qua mạch gỗ; muốn chứng minh thoát hơi nước ở lá phải dùng thí nghiệm túi nilon hoặc giấy tẩm cobalt chloride (đổi màu xanh → hồng khi gặp ẩm).",
          },
          {
            label: "Ứng dụng tưới tiêu & trồng cây",
            text: "Khi đánh cây đi trồng nơi khác thường tỉa bớt cành lá để giảm thoát hơi nước tránh héo cây; tưới nước vào sáng sớm hoặc chiều mát để hạn chế bốc hơi lãng phí.",
          },
        ],
      },
    ],
  },

  // ===== 10. TOÁN 7 — BỐN BỘ ĐƯỜNG ĐỒNG QUY TRONG TAM GIÁC =====
  "toan7-tam-giac-dong-quy": {
    theory: [
      {
        heading: "1. Bốn loại đường đặc biệt & Bốn điểm đồng quy trong tam giác",
        type: "concept",
        body: "Trong bất kỳ tam giác nào, ba đường cùng loại trong bốn loại sau đây luôn cùng đi qua một điểm (đồng quy), nhưng mỗi điểm đồng quy có bản chất và vị trí hoàn toàn khác nhau:",
        points: [
          {
            label: "1. Trọng tâm (G) — Giao điểm 3 đường trung tuyến",
            text: "Đường trung tuyến nối mỗi đỉnh với trung điểm cạnh đối diện. Trọng tâm G luôn nằm BÊN TRONG tam giác và cách mỗi đỉnh một khoảng bằng 2/3 độ dài đường trung tuyến đi qua đỉnh ấy.",
          },
          {
            label: "2. Trực tâm (H) — Giao điểm 3 đường cao",
            text: "Đường cao kẻ từ mỗi đỉnh vuông góc với đường thẳng chứa cạnh đối diện. Vị trí trực tâm H thay đổi theo dạng tam giác: nằm trong (tam giác nhọn), trùng đỉnh góc vuông (tam giác vuông), nằm ngoài (tam giác tù).",
          },
          {
            label: "3. Tâm đường tròn nội tiếp (I) — Giao điểm 3 đường phân giác",
            text: "Luôn nằm bên trong tam giác và cách đều ba cạnh của tam giác.",
          },
          {
            label: "4. Tâm đường tròn ngoại tiếp (O) — Giao điểm 3 đường trung trực",
            text: "Cách đều ba đỉnh của tam giác (OA = OB = OC = R). Với tam giác vuông, O chính là trung điểm cạnh huyền.",
          },
        ],
      },
      {
        heading: "2. Tính chất đặc trưng của từng tâm",
        type: "formula",
        formulas: [
          {
            expression: "GA / AM = GB / BN = GC / CP = 2 / 3",
            meaning: "Tính chất trọng tâm G (với M, N, P là trung điểm ba cạnh)",
          },
          {
            expression: "d(I, AB) = d(I, BC) = d(I, CA) = r   |   OA = OB = OC = R",
            meaning: "I là tâm đường tròn nội tiếp bán kính r; O là tâm đường tròn ngoại tiếp bán kính R",
          },
        ],
      },
      {
        heading: "3. Điểm dễ nhầm lẫn & Trường hợp đặc biệt",
        type: "pitfall",
        points: [
          {
            label: "G, H, I, O KHÔNG luôn trùng nhau",
            text: "Với tam giác thường bất kỳ, 4 tâm G, H, I, O là 4 điểm PHÂN BIỆT (riêng G, H, O thẳng hàng trên đường thẳng Euler). Chỉ duy nhất ở TAM GIÁC ĐỀU thì cả 4 điểm G, H, I, O mới trùng khít tại một điểm!",
          },
          {
            label: "Ứng dụng hình học thực tế",
            text: "Tìm vị trí đặt trạm cấp nước / trường học cách đều 3 khu dân cư (dùng tâm ngoại tiếp O) hoặc tìm điểm cân bằng trọng lượng tấm tam giác đồng chất (dùng trọng tâm G).",
          },
        ],
      },
    ],
  },

  // ===== 11. TOÁN 7 — BIẾN CỐ & XÁC SUẤT CỦA BIẾN CỐ =====
  "toan7-bien-co-xac-suat": {
    theory: [
      {
        heading: "1. Phân loại biến cố & Khái niệm xác suất lý thuyết",
        type: "concept",
        body: "Trong một trò chơi hay thí nghiệm ngẫu nhiên, các sự kiện có thể xảy ra được gọi là biến cố và được chia thành 3 loại cơ bản.",
        points: [
          {
            label: "Biến cố chắc chắn",
            text: "Là biến cố luôn luôn xảy ra khi thực hiện phép thử (có xác suất bằng 1).",
          },
          {
            label: "Biến cố không thể",
            text: "Là biến cố không bao giờ xảy ra (có xác suất bằng 0).",
          },
          {
            label: "Biến cố ngẫu nhiên",
            text: "Là biến cố không biết trước có xảy ra hay không (có xác suất lớn hơn 0 và nhỏ hơn 1).",
          },
          {
            label: "Điều kiện đồng khả năng",
            text: "Chỉ khi mọi kết quả có thể đều có khả năng xuất hiện NHƯ NHAU (thẻ giống hệt nhau, đĩa quay chia quạt đều) thì mỗi kết quả đơn lẻ mới có xác suất bằng 1/n.",
          },
        ],
      },
      {
        heading: "2. Công thức tính xác suất của biến cố",
        type: "formula",
        formulas: [
          {
            expression: "P(A) = (Số kết quả thuận lợi cho A) / (Tổng số kết quả đồng khả năng n)",
            meaning: "Công thức xác suất cổ điển khi n kết quả có thể là đồng khả năng",
            condition: "0 ≤ P(A) ≤ 1",
          },
          {
            expression: "Với đĩa quay không đều:  P(vùng A) = (Góc ở tâm của vùng A) / 360°",
            meaning: "Khi các hình quạt có diện tích khác nhau, xác suất tỉ lệ với số đo góc ở tâm (diện tích) của vùng đó",
          },
        ],
      },
      {
        heading: "3. Điểm dễ nhầm lẫn & So sánh",
        type: "pitfall",
        points: [
          {
            label: "Phân biệt Xác suất lý thuyết và Xác suất thực nghiệm",
            text: "Xác suất lý thuyết là con số cố định tính từ tính đối xứng của mô hình (ví dụ 1/6 cho mặt 6 chấm); còn xác suất thực nghiệm (k/N) thay đổi theo từng lần chơi thử và chỉ tiến gần tới xác suất lý thuyết khi N rất lớn.",
          },
          {
            label: "Đừng quên kiểm tra diện tích trên vòng quay",
            text: "Nếu đĩa quay có 4 ô màu nhưng ô màu đỏ chiếm nửa hình tròn (180°) thì xác suất quay trúng màu đỏ là 180°/360° = 1/2, KHÔNG phải 1/4.",
          },
        ],
      },
    ],
  },

  // ===== 12. TOÁN 7 — HÌNH HỘP CHỮ NHẬT, LẬP PHƯƠNG & LĂNG TRỤ ĐỨNG =====
  "toan7-hinh-khoi-3d": {
    theory: [
      {
        heading: "1. Đặc điểm Hình hộp chữ nhật, Hình lập phương & Lăng trụ đứng",
        type: "concept",
        body: "Hình hộp chữ nhật, hình lập phương và lăng trụ đứng tam giác / tứ giác đều là các khối đa diện có hai mặt đáy song song, bằng nhau và các mặt bên là hình chữ nhật vuông góc với mặt đáy.",
        points: [
          {
            label: "Hình hộp chữ nhật (kích thước a, b, h)",
            text: "Gồm 6 mặt đều là hình chữ nhật, 8 đỉnh, 12 cạnh, các cạnh bên bằng nhau và bằng chiều cao h.",
          },
          {
            label: "Hình lập phương (cạnh a)",
            text: "Là trường hợp đặc biệt của hình hộp chữ nhật có 6 mặt đều là hình vuông bằng nhau.",
          },
          {
            label: "Lăng trụ đứng tam giác & tứ giác",
            text: "Có hai mặt đáy là hai tam giác (hoặc tứ giác) song song và bằng nhau; các cạnh bên song song, bằng nhau và vuông góc với hai mặt đáy.",
          },
        ],
      },
      {
        heading: "2. Công thức Diện tích xung quanh, Toàn phần & Thể tích",
        type: "formula",
        formulas: [
          {
            expression: "S_xq = C_đáy · h   |   S_tp = S_xq + 2 · S_đáy",
            meaning: "Công thức tổng quát cho mọi hình lăng trụ đứng (gồm cả hình hộp chữ nhật và hình lập phương)",
            units: "C_đáy: chu vi một mặt đáy; h: chiều cao (cùng đơn vị cm, m → diện tích theo cm², m²)",
          },
          {
            expression: "V = S_đáy · h",
            meaning: "Thể tích của hình lăng trụ đứng / hình hộp chữ nhật (V = a · b · h) / hình lập phương (V = a³)",
            units: "Đơn vị thể tích: cm³, dm³ (= 1 lít), m³ (= 1 000 lít)",
          },
        ],
      },
      {
        heading: "3. Điểm dễ nhầm lẫn & Ứng dụng thực tế",
        type: "pitfall",
        points: [
          {
            label: "Diện tích xung quanh KHÔNG bao gồm hai mặt đáy",
            text: "Khi mở phẳng hình khai triển 2D, các mặt bên ghép thành một hình chữ nhật lớn có chiều rộng là chiều cao h và chiều dài đúng bằng chu vi đáy C_đáy → S_xq = C_đáy · h.",
          },
          {
            label: "Quy đổi đồng nhất đơn vị trước khi tính",
            text: "Phải đổi tất cả các kích thước về cùng một đơn vị (cùng cm hoặc cùng m) trước khi nhân tính diện tích hay thể tích; nhớ 1 dm³ = 1 lít và 1 m³ = 1 000 dm³ = 1 000 lít.",
          },
        ],
      },
    ],
  },
};
