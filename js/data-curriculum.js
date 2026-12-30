/* ==========================================================================
   Hán Ngữ Studio — Dữ liệu Giáo trình Nhập môn & HSK 1–3
   Bao gồm: Thanh điệu, Pinyin (Thanh mẫu/Vận mẫu), 24 Bộ thủ, Từ vựng HSK 0–3,
   Bài tập Điền từ (Ngữ pháp), Sắp xếp câu, Đọc hiểu, và Hướng dẫn Tập viết.
   ========================================================================== */

window.HANYU_DATA = (function () {
  // 1. NHẬP MÔN: THANH ĐIỆU (TONES)
  const TONES = [
    {
      num: 1,
      name: "Thanh 1 (Âm bình · 阴平)",
      mark: "ā",
      symbol: "ˉ",
      contour: "55",
      color: "var(--tone-1)",
      desc: "Đọc cao, đều và kéo dài như nốt nhạc giữ nguyên cao độ.",
      viTip: "Giống thanh ngang tiếng Việt nhưng cao và sáng hơn một chút.",
      example: { hanzi: "妈", pinyin: "mā", meaning: "mẹ" }
    },
    {
      num: 2,
      name: "Thanh 2 (Dương bình · 阳平)",
      mark: "á",
      symbol: "ˊ",
      contour: "35",
      color: "var(--tone-2)",
      desc: "Đọc đi lên từ trung bình lên cao, giọng hỏi ngạc nhiên.",
      viTip: "Gần giống dấu sắc tiếng Việt, bắt đầu ở tầm trung rồi vút lên.",
      example: { hanzi: "麻", pinyin: "má", meaning: "cây gai / tê" }
    },
    {
      num: 3,
      name: "Thanh 3 (Thượng thanh · 上声)",
      mark: "ǎ",
      symbol: "ˇ",
      contour: "214",
      color: "var(--tone-3)",
      desc: "Đọc xuống thấp trầm rồi hơi đi lên ở cuối.",
      viTip: "Gần giống dấu hỏi tiếng Việt nhưng nhấn trầm sâu hơn.",
      example: { hanzi: "马", pinyin: "mǎ", meaning: "con ngựa" }
    },
    {
      num: 4,
      name: "Thanh 4 (Khứ thanh · 去声)",
      mark: "à",
      symbol: "ˋ",
      contour: "51",
      color: "var(--tone-4)",
      desc: "Đọc dứt khoát từ rất cao rơi nhanh xuống thấp.",
      viTip: "Giống khi quát ngắn hoặc trả lời dứt khoát, không kéo dài.",
      example: { hanzi: "骂", pinyin: "mà", meaning: "mắng" }
    },
    {
      num: 5,
      name: "Thanh nhẹ (Khinh thanh · 轻声)",
      mark: "a",
      symbol: "˙",
      contour: "0",
      color: "var(--tone-5)",
      desc: "Đọc rất nhẹ, ngắn và không nhấn trọng âm.",
      viTip: "Thường đứng ở cuối câu hỏi (吗, 呢) hoặc âm tiết thứ 2 lặp lại (妈妈).",
      example: { hanzi: "吗", pinyin: "ma", meaning: "không? (trợ từ nghi vấn)" }
    }
  ];

  // 2. BẢNG PINYIN TƯƠNG TÁC (THANH MẪU & VẬN MẪU)
  const PINYIN_INITIALS = [
    { symbol: "b", sample: "波", pinyin: "bō", tip: "Đọc như 'p' tiếng Việt nhưng KHÔNG bật hơi (gần 'b' mềm)." },
    { symbol: "p", sample: "坡", pinyin: "pō", tip: "Mím hai môi rồi BẬT HƠI mạnh ra ngoài." },
    { symbol: "m", sample: "摸", pinyin: "mō", tip: "Đọc giống 'm' tiếng Việt." },
    { symbol: "f", sample: "佛", pinyin: "fó", tip: "Đọc giống 'ph' tiếng Việt (răng trên chạm môi dưới)." },
    { symbol: "d", sample: "得", pinyin: "dé", tip: "Đọc gần như 't' tiếng Việt, không bật hơi." },
    { symbol: "t", sample: "特", pinyin: "tè", tip: "Đọc như 'th' tiếng Việt, bật hơi rõ." },
    { symbol: "n", sample: "呢", pinyin: "ne", tip: "Đọc giống 'n' tiếng Việt." },
    { symbol: "l", sample: "乐", pinyin: "lè", tip: "Đọc giống 'l' tiếng Việt." },
    { symbol: "g", sample: "哥", pinyin: "gē", tip: "Đọc giống 'c/k' tiếng Việt, không bật hơi." },
    { symbol: "k", sample: "科", pinyin: "kē", tip: "Đọc giống 'kh' tiếng Việt, bật hơi mạnh từ cuống họng." },
    { symbol: "h", sample: "喝", pinyin: "hē", tip: "Giữa 'h' và 'kh' tiếng Việt, xát nhẹ ở cổ họng." },
    { symbol: "j", sample: "鸡", pinyin: "jī", tip: "Mặt lưỡi áp vòm miệng, đọc gần 'ch' nhưng nhẹ, môi dẹt." },
    { symbol: "q", sample: "七", pinyin: "qī", tip: "Giống 'j' nhưng BẬT HƠI mạnh (gần 'ch' bật hơi)." },
    { symbol: "x", sample: "西", pinyin: "xī", tip: "Đọc gần 'x' tiếng Việt nhưng mặt lưỡi nâng, môi dẹt." },
    { symbol: "z", sample: "资", pinyin: "zī", tip: "Đầu lưỡi chạm sau răng cửa trên, đọc gần 'ch' không bật hơi." },
    { symbol: "c", sample: "次", pinyin: "cì", tip: "Như 'z' nhưng BẬT HƠI mạnh (xì hơi qua kẽ răng)." },
    { symbol: "s", sample: "思", pinyin: "sī", tip: "Đọc giống 'x/s' tiếng Việt, đầu lưỡi thẳng." },
    { symbol: "zh", sample: "知", pinyin: "zhī", tip: "Uốn đầu lưỡi lên vòm cứng, đọc gần 'tr' không bật hơi." },
    { symbol: "ch", sample: "吃", pinyin: "chī", tip: "Uốn lưỡi như 'zh' nhưng BẬT HƠI mạnh." },
    { symbol: "sh", sample: "师", pinyin: "shī", tip: "Uốn lưỡi, đọc gần 's' nặng tiếng Việt." },
    { symbol: "r", sample: "日", pinyin: "rì", tip: "Uốn lưỡi rung nhẹ (không rung mạnh như 'r' miền Trung)." }
  ];

  const PINYIN_FINALS = [
    { symbol: "a", sample: "啊", pinyin: "ā", tip: "Mở rộng miệng, đọc giống 'a' tiếng Việt." },
    { symbol: "o", sample: "喔", pinyin: "ō", tip: "Tròn môi, đọc gần 'ô/ua' nhẹ." },
    { symbol: "e", sample: "鹅", pinyin: "é", tip: "Đọc giữa 'ơ' và 'ưa' (khi đứng một mình hoặc sau g/k/h/d/t)." },
    { symbol: "i", sample: "衣", pinyin: "yī", tip: "Đọc như 'i' (nhưng sau z/c/s/zh/ch/sh/r đọc là 'ư')." },
    { symbol: "u", sample: "乌", pinyin: "wū", tip: "Tròn môi đọc giống 'u' tiếng Việt." },
    { symbol: "ü", sample: "鱼", pinyin: "yú", tip: "Môi chu tròn như 'u' nhưng phát âm tiếng 'i' (rất quan trọng!)." },
    { symbol: "ai", sample: "爱", pinyin: "ài", tip: "Đọc giống 'ai' tiếng Việt." },
    { symbol: "ei", sample: "杯", pinyin: "bēi", tip: "Đọc gần 'ây' tiếng Việt." },
    { symbol: "ao", sample: "好", pinyin: "hǎo", tip: "Đọc giống 'ao' tiếng Việt." },
    { symbol: "ou", sample: "口", pinyin: "kǒu", tip: "Đọc giống 'âu' tiếng Việt." },
    { symbol: "an", sample: "安", pinyin: "ān", tip: "Đọc giống 'an' tiếng Việt." },
    { symbol: "en", sample: "恩", pinyin: "ēn", tip: "Đọc giống 'ân' tiếng Việt." },
    { symbol: "ang", sample: "帮", pinyin: "bāng", tip: "Đọc giống 'ang' vang ở mũi." },
    { symbol: "eng", sample: "冷", pinyin: "lěng", tip: "Đọc gần 'âng' vang ở mũi." },
    { symbol: "ong", sample: "东", pinyin: "dōng", tip: "Đọc gần 'ung' tròn môi." },
    { symbol: "er", sample: "二", pinyin: "èr", tip: "Đọc 'ơ' rồi cuộn đầu lưỡi lên cuối âm." }
  ];

  // 3. BÀI TẬP PHÂN BIỆT THANH ĐIỆU (NHẬP MÔN)
  const TONE_DRILLS = [
    { hanzi: "妈", pinyin: "mā", tone: 1, meaning: "mẹ", group: ["mā", "má", "mǎ", "mà"] },
    { hanzi: "马", pinyin: "mǎ", tone: 3, meaning: "con ngựa", group: ["mā", "má", "mǎ", "mà"] },
    { hanzi: "骂", pinyin: "mà", tone: 4, meaning: "mắng", group: ["mā", "má", "mǎ", "mà"] },
    { hanzi: "麻", pinyin: "má", tone: 2, meaning: "tê / cây gai", group: ["mā", "má", "mǎ", "mà"] },
    { hanzi: "八", pinyin: "bā", tone: 1, meaning: "số tám (8)", group: ["bā", "bá", "bǎ", "bà"] },
    { hanzi: "爸", pinyin: "bà", tone: 4, meaning: "bố / ba", group: ["bā", "bá", "bǎ", "bà"] },
    { hanzi: "买", pinyin: "mǎi", tone: 3, meaning: "mua", group: ["māi", "mái", "mǎi", "mài"] },
    { hanzi: "卖", pinyin: "mài", tone: 4, meaning: "bán", group: ["māi", "mái", "mǎi", "mài"] },
    { hanzi: "师", pinyin: "shī", tone: 1, meaning: "thầy (lão sư)", group: ["shī", "shí", "shǐ", "shì"] },
    { hanzi: "十", pinyin: "shí", tone: 2, meaning: "số mười (10)", group: ["shī", "shí", "shǐ", "shì"] },
    { hanzi: "是", pinyin: "shì", tone: 4, meaning: "là", group: ["shī", "shí", "shǐ", "shì"] },
    { hanzi: "水", pinyin: "shuǐ", tone: 3, meaning: "nước", group: ["shuī", "shuí", "shuǐ", "shuì"] },
    { hanzi: "睡", pinyin: "shuì", tone: 4, meaning: "ngủ", group: ["shuī", "shuí", "shuǐ", "shuì"] },
    { hanzi: "问", pinyin: "wèn", tone: 4, meaning: "hỏi", group: ["wēn", "wén", "wěn", "wèn"] },
    { hanzi: "文", pinyin: "wén", tone: 2, meaning: "văn / chữ viết", group: ["wēn", "wén", "wěn", "wèn"] },
    { hanzi: "书", pinyin: "shū", tone: 1, meaning: "sách", group: ["shū", "shú", "shǔ", "shù"] },
    { hanzi: "树", pinyin: "shù", tone: 4, meaning: "cái cây", group: ["shū", "shú", "shǔ", "shù"] },
    { hanzi: "花", pinyin: "huā", tone: 1, meaning: "hoa / tiêu tiền", group: ["huā", "huá", "huǎ", "huà"] },
    { hanzi: "画", pinyin: "huà", tone: 4, meaning: "vẽ / bức tranh", group: ["huā", "huá", "huǎ", "huà"] },
    { hanzi: "茶", pinyin: "chá", tone: 2, meaning: "trà", group: ["chā", "chá", "chǎ", "chà"] }
  ];

  // 4. 24 BỘ THỦ THÔNG DỤNG (NHẬN DIỆN CHỮ HÁN)
  const RADICALS = [
    { char: "人 / 亻", name: "Bộ Nhân", meaning: "người", strokes: 2, examples: "你 (bạn), 他 (anh ấy), 休 (nghỉ ngơi)" },
    { char: "口", name: "Bộ Khẩu", meaning: "miệng", strokes: 3, examples: "吃 (ăn), 喝 (uống), 叫 (gọi)" },
    { char: "女", name: "Bộ Nữ", meaning: "phụ nữ", strokes: 3, examples: "妈 (mẹ), 好 (tốt), 姐 (chị)" },
    { char: "子", name: "Bộ Tử", meaning: "con cái", strokes: 3, examples: "好 (tốt), 学 (học), 字 (chữ)" },
    { char: "日", name: "Bộ Nhật", meaning: "mặt trời, ngày", strokes: 4, examples: "明 (sáng), 时 (giờ), 早 (sớm)" },
    { char: "月", name: "Bộ Nguyệt", meaning: "mặt trăng, thịt", strokes: 4, examples: "明 (sáng), 朋 (bạn), 胖 (mập)" },
    { char: "水 / 氵", name: "Bộ Thủy", meaning: "nước", strokes: 3, examples: "汉 (Hán), 渴 (khát), 河 (sông), 洗 (rửa)" },
    { char: "火 / 灬", name: "Bộ Hỏa", meaning: "lửa", strokes: 4, examples: "热 (nóng), 炒 (xào), 灯 (đèn)" },
    { char: "木", name: "Bộ Mộc", meaning: "cây cối, gỗ", strokes: 4, examples: "本 (quyển), 桌 (bàn), 树 (cây)" },
    { char: "草 / 艹", name: "Bộ Thảo", meaning: "cỏ, thực vật", strokes: 3, examples: "茶 (trà), 花 (hoa), 菜 (rau/món)" },
    { char: "心 / 忄", name: "Bộ Tâm", meaning: "trái tim, cảm xúc", strokes: 4, examples: "想 (nghĩ/nhớ), 忙 (bận), 快 (nhanh)" },
    { char: "手 / 扌", name: "Bộ Thủ", meaning: "bàn tay, hành động", strokes: 3, examples: "打 (đánh/gọi), 找 (tìm), 把 (cầm/đem)" },
    { char: "言 / 讠", name: "Bộ Ngôn", meaning: "lời nói", strokes: 2, examples: "说 (nói), 请 (mời), 谢 (cảm ơn)" },
    { char: "足 / ⻊", name: "Bộ Túc", meaning: "bàn chân", strokes: 7, examples: "跑 (chạy), 路 (đường), 踢 (đá)" },
    { char: "门", name: "Bộ Môn", meaning: "cánh cửa", strokes: 3, examples: "问 (hỏi), 间 (gian/phòng), 闲 (nhàn)" },
    { char: "宀", name: "Bộ Miên", meaning: "mái nhà", strokes: 3, examples: "家 (nhà), 安 (bình an), 字 (chữ)" },
    { char: "土", name: "Bộ Thổ", meaning: "đất", strokes: 3, examples: "地 (đất), 坐 (ngồi), 城 (thành phố)" },
    { char: "金 / 钅", name: "Bộ Kim", meaning: "kim loại, tiền", strokes: 5, examples: "钱 (tiền), 钟 (đồng hồ), 错 (sai)" },
    { char: "食 / 饣", name: "Bộ Thực", meaning: "thức ăn", strokes: 3, examples: "饭 (cơm), 饿 (đói), 饮 (đồ uống)" },
    { char: "目", name: "Bộ Mục", meaning: "con mắt", strokes: 5, examples: "看 (nhìn), 睡 (ngủ), 眼 (mắt)" },
    { char: "辶", name: "Bộ Xước", meaning: "bước đi, di chuyển", strokes: 3, examples: "这 (này), 进 (vào), 远 (xa)" },
    { char: "雨", name: "Bộ Vũ", meaning: "mưa, thời tiết", strokes: 8, examples: "雪 (tuyết), 云 (mây), 零 (số 0)" },
    { char: "马", name: "Bộ Mã", meaning: "con ngựa", strokes: 3, examples: "妈 (mẹ - mượn âm), 骑 (cưỡi), 验 (kiểm nghiệm)" },
    { char: "贝", name: "Bộ Bối", meaning: "vỏ sò, tiền bạc", strokes: 4, examples: "贵 (đắt), 买 (mua), 费 (chi phí)" }
  ];

  // 5. KHO TỪ VỰNG CHÍNH (NHẬP MÔN + HSK 1 + HSK 2 + HSK 3)
  const VOCAB = [
    // --- NHẬP MÔN (HSK 0) ---
    { id: "v0_01", level: "HSK0", topic: "Số đếm & Cơ bản", hanzi: "一", pinyin: "yī", meaning: "số một (1)", pos: "Số từ", example: "我有一个苹果。", exPinyin: "Wǒ yǒu yí gè píngguǒ.", exVi: "Tôi có một quả táo.", tip: "Một nét ngang duy nhất (1 nét)." },
    { id: "v0_02", level: "HSK0", topic: "Số đếm & Cơ bản", hanzi: "二", pinyin: "èr", meaning: "số hai (2)", pos: "Số từ", example: "今天是二号。", exPinyin: "Jīntiān shì èr hào.", exVi: "Hôm nay là ngày mùng 2.", tip: "Hai nét ngang: trên ngắn, dưới dài (2 nét)." },
    { id: "v0_03", level: "HSK0", topic: "Số đếm & Cơ bản", hanzi: "三", pinyin: "sān", meaning: "số ba (3)", pos: "Số từ", example: "我有三本书。", exPinyin: "Wǒ yǒu sān běn shū.", exVi: "Tôi có ba quyển sách.", tip: "Ba nét ngang tượng trưng Thiên - Nhân - Địa." },
    { id: "v0_04", level: "HSK0", topic: "Số đếm & Cơ bản", hanzi: "十", pinyin: "shí", meaning: "số mười (10)", pos: "Số từ", example: "现在十点了。", exPinyin: "Xiànzài shí diǎn le.", exVi: "Bây giờ là 10 giờ rồi.", tip: "Hình chữ thập: viết ngang trước, sổ sau." },
    { id: "v0_05", level: "HSK0", topic: "Chữ tượng hình", hanzi: "人", pinyin: "rén", meaning: "người", pos: "Danh từ", example: "他是中国人。", exPinyin: "Tā shì Zhōngguórén.", exVi: "Anh ấy là người Trung Quốc.", tip: "Hai nét phẩy và mác như dáng người đang bước đi." },
    { id: "v0_06", level: "HSK0", topic: "Chữ tượng hình", hanzi: "大", pinyin: "dà", meaning: "to, lớn", pos: "Tính từ", example: "这个房间很大。", exPinyin: "Zhège fángjiān hěn dà.", exVi: "Căn phòng này rất lớn.", tip: "Chữ 人 (người) dang rộng hai tay tạo thành chữ 大 (to lớn)." },
    { id: "v0_07", level: "HSK0", topic: "Chữ tượng hình", hanzi: "小", pinyin: "xiǎo", meaning: "nhỏ, bé", pos: "Tính từ", example: "这只小猫很可爱。", exPinyin: "Zhè zhī xiǎo māo hěn kě'ài.", exVi: "Chú mèo nhỏ này rất dễ thương.", tip: "Viết nét sổ móc ở giữa trước, rồi chấm hai bên." },
    { id: "v0_08", level: "HSK0", topic: "Chữ tượng hình", hanzi: "口", pinyin: "kǒu", meaning: "miệng / nhân khẩu", pos: "Danh từ", example: "你家有几口人？", exPinyin: "Nǐ jiā yǒu jǐ kǒu rén?", exVi: "Nhà bạn có mấy người?", tip: "Hình vuông như cái miệng đang mở (3 nét)." },
    { id: "v0_09", level: "HSK0", topic: "Chữ tượng hình", hanzi: "日", pinyin: "rì", meaning: "mặt trời, ngày", pos: "Danh từ", example: "今天是十月一日。", exPinyin: "Jīntiān shì shíyuè yī rì.", exVi: "Hôm nay là ngày 1 tháng 10.", tip: "Tượng hình ông mặt trời tròn có một điểm sáng ở giữa." },
    { id: "v0_10", level: "HSK0", topic: "Chữ tượng hình", hanzi: "月", pinyin: "yuè", meaning: "mặt trăng, tháng", pos: "Danh từ", example: "下个月我去北京。", exPinyin: "Xià gè yuè wǒ qù Běijīng.", exVi: "Tháng sau tôi đi Bắc Kinh.", tip: "Tượng hình vầng trăng khuyết." },
    { id: "v0_11", level: "HSK0", topic: "Chữ tượng hình", hanzi: "水", pinyin: "shuǐ", meaning: "nước", pos: "Danh từ", example: "请给我一杯水。", exPinyin: "Qǐng gěi wǒ yì bēi shuǐ.", exVi: "Làm ơn cho tôi một cốc nước.", tip: "Tượng hình dòng nước chảy ở giữa và bọt nước hai bên." },
    { id: "v0_12", level: "HSK0", topic: "Chữ tượng hình", hanzi: "火", pinyin: "huǒ", meaning: "lửa", pos: "Danh từ", example: "小心火！", exPinyin: "Xiǎoxīn huǒ!", exVi: "Cẩn thận lửa!", tip: "Chữ 人 ở giữa kèm hai đốm tia lửa bùng lên hai bên." },
    { id: "v0_13", level: "HSK0", topic: "Chữ tượng hình", hanzi: "山", pinyin: "shān", meaning: "ngọn núi", pos: "Danh từ", example: "这座山很高。", exPinyin: "Zhè zuò shān hěn gāo.", exVi: "Ngọn núi này rất cao.", tip: "Tượng hình ba đỉnh núi nhấp nhô (viết nét giữa trước)." },
    { id: "v0_14", level: "HSK0", topic: "Chữ tượng hình", hanzi: "木", pinyin: "mù", meaning: "cây, gỗ", pos: "Danh từ", example: "这是木头桌子。", exPinyin: "Zhè shì mùtou zhuōzi.", exVi: "Đây là cái bàn gỗ.", tip: "Thân cây thẳng, cành lá ngang trên và rễ tỏa xuống dưới." },
    { id: "v0_15", level: "HSK0", topic: "Chữ tượng hình", hanzi: "好", pinyin: "hǎo", meaning: "tốt, khỏe, được", pos: "Tính từ", example: "你好！最近好吗？", exPinyin: "Nǐ hǎo! Zuìjìn hǎo ma?", exVi: "Xin chào! Dạo này bạn khỏe không?", tip: "Bộ Nữ (女) + Bộ Tử (子): có mẹ có con là điều tốt đẹp." },
    { id: "v0_16", level: "HSK0", topic: "Chữ tượng hình", hanzi: "明", pinyin: "míng", meaning: "sáng, ngày mai", pos: "Tính từ", example: "明天见！", exPinyin: "Míngtiān jiàn!", exVi: "Ngày mai gặp lại nhé!", tip: "Mặt trời (日) + Mặt trăng (月) cùng chiếu rọi = rất sáng (明)." },

    // --- HSK 1 ---
    { id: "v1_01", level: "HSK1", topic: "Chào hỏi", hanzi: "你好", pinyin: "nǐ hǎo", meaning: "xin chào", pos: "Câu giao tiếp", example: "你好，很高兴认识你。", exPinyin: "Nǐ hǎo, hěn gāoxìng rènshi nǐ.", exVi: "Xin chào, rất vui được làm quen với bạn.", tip: "Khi 2 thanh 3 đứng cạnh nhau, chữ đầu đọc thành thanh 2 (ní hǎo)." },
    { id: "v1_02", level: "HSK1", topic: "Chào hỏi", hanzi: "谢谢", pinyin: "xièxie", meaning: "cảm ơn", pos: "Động từ", example: "谢谢你的帮助！", exPinyin: "Xièxie nǐ de bāngzhù!", exVi: "Cảm ơn sự giúp đỡ của bạn!", tip: "Chữ 谢 thứ hai đọc thanh nhẹ." },
    { id: "v1_03", level: "HSK1", topic: "Chào hỏi", hanzi: "不客气", pinyin: "bú kèqi", meaning: "đừng khách sáo, không có gì", pos: "Câu giao tiếp", example: "谢谢你！— 不客气。", exPinyin: "Xièxie nǐ! — Bú kèqi.", exVi: "Cảm ơn bạn! — Không có gì.", tip: "不 đứng trước thanh 4 (kè) đổi âm đọc thành bú." },
    { id: "v1_04", level: "HSK1", topic: "Chào hỏi", hanzi: "对不起", pinyin: "duìbuqǐ", meaning: "xin lỗi", pos: "Câu giao tiếp", example: "对不起，我来晚了。", exPinyin: "Duìbuqǐ, wǒ lái wǎn le.", exVi: "Xin lỗi, tôi đến muộn rồi.", tip: "Đáp lại lời xin lỗi thường dùng 没关系 (méi guānxi - không sao đâu)." },
    { id: "v1_05", level: "HSK1", topic: "Chào hỏi", hanzi: "再见", pinyin: "zàijiàn", meaning: "tạm biệt", pos: "Động từ", example: "老师，再见！", exPinyin: "Lǎoshī, zàijiàn!", exVi: "Em chào thầy/cô ạ!", tip: "再 (lại) + 见 (gặp) = hẹn gặp lại." },
    { id: "v1_06", level: "HSK1", topic: "Gia đình & Người", hanzi: "老师", pinyin: "lǎoshī", meaning: "giáo viên, thầy/cô", pos: "Danh từ", example: "王老师教我们汉语。", exPinyin: "Wáng lǎoshī jiāo wǒmen Hànyǔ.", exVi: "Thầy Vương dạy chúng tôi tiếng Hán.", tip: "Họ + 老师 là cách gọi thầy cô chuẩn nhất (vd: 李老师)." },
    { id: "v1_07", level: "HSK1", topic: "Gia đình & Người", hanzi: "学生", pinyin: "xuésheng", meaning: "học sinh, sinh viên", pos: "Danh từ", example: "我是越南学生。", exPinyin: "Wǒ shì Yuènán xuésheng.", exVi: "Tôi là sinh viên Việt Nam.", tip: "学 (học) + 生 (sinh)." },
    { id: "v1_08", level: "HSK1", topic: "Gia đình & Người", hanzi: "朋友", pinyin: "péngyou", meaning: "bạn bè", pos: "Danh từ", example: "他是我的好朋友。", exPinyin: "Tā shì wǒ de hǎo péngyou.", exVi: "Anh ấy là bạn tốt của tôi.", tip: "朋 gồm hai chữ 月 đứng cạnh nhau như hai người bạn đồng hành." },
    { id: "v1_09", level: "HSK1", topic: "Gia đình & Người", hanzi: "医生", pinyin: "yīshēng", meaning: "bác sĩ", pos: "Danh từ", example: "我姐姐是一名医生。", exPinyin: "Wǒ jiějie shì yì míng yīshēng.", exVi: "Chị gái tôi là một bác sĩ.", tip: "医 (y học) + 生 (người làm nghề)." },
    { id: "v1_10", level: "HSK1", topic: "Gia đình & Người", hanzi: "爸爸", pinyin: "bàba", meaning: "bố, ba", pos: "Danh từ", example: "我爸爸喜欢喝茶。", exPinyin: "Wǒ bàba xǐhuan hē chá.", exVi: "Bố tôi thích uống trà.", tip: "Âm tiết sau đọc thanh nhẹ." },
    { id: "v1_11", level: "HSK1", topic: "Gia đình & Người", hanzi: "妈妈", pinyin: "māma", meaning: "mẹ, má", pos: "Danh từ", example: "妈妈做的菜很好吃。", exPinyin: "Māma zuò de cài hěn hǎochī.", exVi: "Món mẹ nấu rất ngon.", tip: "Bộ Nữ (女) biểu nghĩa + chữ Mã (马) biểu âm." },
    { id: "v1_12", level: "HSK1", topic: "Học tập", hanzi: "汉语", pinyin: "Hànyǔ", meaning: "tiếng Hán, tiếng Trung", pos: "Danh từ", example: "我每天学习汉语。", exPinyin: "Wǒ měitiān xuéxí Hànyǔ.", exVi: "Mỗi ngày tôi đều học tiếng Trung.", tip: "汉 (Hán) + 语 (ngôn ngữ)." },
    { id: "v1_13", level: "HSK1", topic: "Học tập", hanzi: "学习", pinyin: "xuéxí", meaning: "học tập", pos: "Động từ", example: "你在哪儿学习中文？", exPinyin: "Nǐ zài nǎr xuéxí Zhōngwén?", exVi: "Bạn học tiếng Trung ở đâu?", tip: "学 (học) + 习 (luyện tập)." },
    { id: "v1_14", level: "HSK1", topic: "Học tập", hanzi: "写", pinyin: "xiě", meaning: "viết", pos: "Động từ", example: "我会写很多汉字。", exPinyin: "Wǒ huì xiě hěn duō Hànzì.", exVi: "Tôi biết viết rất nhiều chữ Hán.", tip: "Phân biệt với 读 (dú - đọc) và 说 (shuō - nói)." },
    { id: "v1_15", level: "HSK1", topic: "Học tập", hanzi: "听", pinyin: "tīng", meaning: "nghe", pos: "Động từ", example: "我喜欢听中文歌。", exPinyin: "Wǒ xǐhuan tīng Zhōngwén gē.", exVi: "Tôi thích nghe nhạc tiếng Trung.", tip: "Có bộ Khẩu (口) bên trái và 斤 bên phải." },
    { id: "v1_16", level: "HSK1", topic: "Học tập", hanzi: "看", pinyin: "kàn", meaning: "xem, đọc, nhìn", pos: "Động từ", example: "晚上我喜欢看书。", exPinyin: "Wǎnshang wǒ xǐhuan kànshū.", exVi: "Buổi tối tôi thích đọc sách.", tip: "Trên là bàn tay (手), dưới là con mắt (目): đưa tay che trán nhìn xa." },
    { id: "v1_17", level: "HSK1", topic: "Ăn uống", hanzi: "吃", pinyin: "chī", meaning: "ăn", pos: "Động từ", example: "中午你想吃什么？", exPinyin: "Zhōngwǔ nǐ xiǎng chī shénme?", exVi: "Buổi trưa bạn muốn ăn gì?", tip: "Có bộ Khẩu (口) bên trái — liên quan đến miệng." },
    { id: "v1_18", level: "HSK1", topic: "Ăn uống", hanzi: "喝", pinyin: "hē", meaning: "uống", pos: "Động từ", example: "我要喝一杯咖啡。", exPinyin: "Wǒ yào hē yì bēi kāfēi.", exVi: "Tôi muốn uống một ly cà phê.", tip: "Cũng có bộ Khẩu (口) bên trái; đừng nhầm với 渴 (kě - khát, bộ 氵)." },
    { id: "v1_19", level: "HSK1", topic: "Ăn uống", hanzi: "米饭", pinyin: "mǐfàn", meaning: "cơm", pos: "Danh từ", example: "越南人每天都吃米饭。", exPinyin: "Yuènánrén měitiān dōu chī mǐfàn.", exVi: "Người Việt Nam ngày nào cũng ăn cơm.", tip: "米 (gạo) + 饭 (cơm/bữa ăn)." },
    { id: "v1_20", level: "HSK1", topic: "Ăn uống", hanzi: "水果", pinyin: "shuǐguǒ", meaning: "trái cây, hoa quả", pos: "Danh từ", example: "多吃水果对身体好。", exPinyin: "Duō chī shuǐguǒ duì shēntǐ hǎo.", exVi: "Ăn nhiều trái cây tốt cho sức khỏe.", tip: "水 (nước) + 果 (quả) = quả mọng nước." },
    { id: "v1_21", level: "HSK1", topic: "Ăn uống", hanzi: "茶", pinyin: "chá", meaning: "trà", pos: "Danh từ", example: "请喝中国茶。", exPinyin: "Qǐng hē Zhōngguó chá.", exVi: "Mời uống trà Trung Quốc.", tip: "Trên là bộ Thảo (艹 - lá cây), giữa là 人, dưới là 木 (cây)." },
    { id: "v1_22", level: "HSK1", topic: "Thời gian", hanzi: "今天", pinyin: "jīntiān", meaning: "hôm nay", pos: "Danh từ", example: "今天天气非常好。", exPinyin: "Jīntiān tiānqì fēicháng hǎo.", exVi: "Thời tiết hôm nay rất đẹp.", tip: "Nhóm 3 ngày: 昨天 (hôm qua) - 今天 (hôm nay) - 明天 (ngày mai)." },
    { id: "v1_23", level: "HSK1", topic: "Thời gian", hanzi: "明天", pinyin: "míngtiān", meaning: "ngày mai", pos: "Danh từ", example: "明天我们去学校。", exPinyin: "Míngtiān wǒmen qù xuéxiào.", exVi: "Ngày mai chúng tôi đi đến trường.", tip: "明 (sáng) + 天 (ngày) = ngày mới tươi sáng." },
    { id: "v1_24", level: "HSK1", topic: "Thời gian", hanzi: "现在", pinyin: "xiànzài", meaning: "bây giờ", pos: "Danh từ", example: "现在几点了？", exPinyin: "Xiànzài jǐ diǎn le?", exVi: "Bây giờ là mấy giờ rồi?", tip: "Thường đứng đầu câu hoặc ngay sau chủ ngữ." },
    { id: "v1_25", level: "HSK1", topic: "Thời gian", hanzi: "星期", pinyin: "xīngqī", meaning: "tuần, thứ", pos: "Danh từ", example: "今天星期三。", exPinyin: "Jīntiān xīngqīsān.", exVi: "Hôm nay là thứ Tư.", tip: "Lưu ý: 星期一 là Thứ Hai, 星期三 là Thứ Tư, Chủ nhật là 星期日/星期天!" },
    { id: "v1_26", level: "HSK1", topic: "Mua sắm & Đời sống", hanzi: "多少钱", pinyin: "duōshao qián", meaning: "bao nhiêu tiền", pos: "Cụm nghi vấn", example: "这个苹果多少钱？", exPinyin: "Zhège píngguǒ duōshao qián?", exVi: "Quả táo này bao nhiêu tiền?", tip: "多 (nhiều) + 少 (ít) + 钱 (tiền)." },
    { id: "v1_27", level: "HSK1", topic: "Mua sắm & Đời sống", hanzi: "买", pinyin: "mǎi", meaning: "mua", pos: "Động từ", example: "我去商店买衣服。", exPinyin: "Wǒ qù shāngdiàn mǎi yīfu.", exVi: "Tôi đi cửa hàng mua quần áo.", tip: "买 (mǎi - mua) thanh 3; thêm 十 lên đầu thành 卖 (mài - bán) thanh 4." },
    { id: "v1_28", level: "HSK1", topic: "Mua sắm & Đời sống", hanzi: "医院", pinyin: "yīyuàn", meaning: "bệnh viện", pos: "Danh từ", example: "医院离我家很近。", exPinyin: "Yīyuàn lí wǒ jiā hěn jìn.", exVi: "Bệnh viện rất gần nhà tôi.", tip: "医 (y tế) + 院 (viện)." },
    { id: "v1_29", level: "HSK1", topic: "Mua sắm & Đời sống", hanzi: "天气", pinyin: "tiānqì", meaning: "thời tiết", pos: "Danh từ", example: "明天天气怎么样？", exPinyin: "Míngtiān tiānqì zěnmeyàng?", exVi: "Thời tiết ngày mai thế nào?", tip: "天 (trời) + 气 (khí) = khí trời." },
    { id: "v1_30", level: "HSK1", topic: "Mua sắm & Đời sống", hanzi: "高兴", pinyin: "gāoxìng", meaning: "vui vẻ, phấn khởi", pos: "Tính từ", example: "认识你我很高兴。", exPinyin: "Rènshi nǐ wǒ hěn gāoxìng.", exVi: "Quen biết bạn tôi rất vui.", tip: "Thường đi với 很 (hěn) trong câu khẳng định." },
    { id: "v1_31", level: "HSK1", topic: "Động từ cốt lõi", hanzi: "喜欢", pinyin: "xǐhuan", meaning: "thích", pos: "Động từ", example: "我很喜欢学中文。", exPinyin: "Wǒ hěn xǐhuan xué Zhōngwén.", exVi: "Tôi rất thích học tiếng Trung.", tip: "Chữ 欢 đọc thanh nhẹ." },
    { id: "v1_32", level: "HSK1", topic: "Động từ cốt lõi", hanzi: "认识", pinyin: "rènshi", meaning: "quen biết, nhận ra", pos: "Động từ", example: "我认识那个老师。", exPinyin: "Wǒ rènshi nàge lǎoshī.", exVi: "Tôi quen biết thầy giáo kia.", tip: "Cả hai chữ đều có bộ Ngôn (讠)." },
    { id: "v1_33", level: "HSK1", topic: "Động từ cốt lõi", hanzi: "工作", pinyin: "gōngzuò", meaning: "công việc / làm việc", pos: "Động từ / Danh từ", example: "你在哪儿工作？", exPinyin: "Nǐ zài nǎr gōngzuò?", exVi: "Bạn làm việc ở đâu?", tip: "Vừa là danh từ vừa là động từ." },
    { id: "v1_34", level: "HSK1", topic: "Động từ cốt lõi", hanzi: "睡觉", pinyin: "shuìjiào", meaning: "ngủ", pos: "Động từ ly hợp", example: "晚上十一点我睡觉。", exPinyin: "Wǎnshang shíyī diǎn wǒ shuìjiào.", exVi: "11 giờ tối tôi đi ngủ.", tip: "Là động từ ly hợp: 睡八个小时觉 (ngủ 8 tiếng)." },
    { id: "v1_35", level: "HSK1", topic: "Động từ cốt lõi", hanzi: "打电话", pinyin: "dǎ diànhuà", meaning: "gọi điện thoại", pos: "Cụm động từ", example: "我正在给妈妈打电话。", exPinyin: "Wǒ zhèngzài gěi māma dǎ diànhuà.", exVi: "Tôi đang gọi điện cho mẹ.", tip: "Cấu trúc: 给 + ai đó + 打电话." },

    // --- HSK 2 ---
    { id: "v2_01", level: "HSK2", topic: "Đi lại & Du lịch", hanzi: "旅游", pinyin: "lǚyóu", meaning: "du lịch", pos: "Động từ", example: "今年夏天我想去中国旅游。", exPinyin: "Jīnnián xiàtiān wǒ xiǎng qù Zhōngguó lǚyóu.", exVi: "Mùa hè năm nay tôi muốn đi Trung Quốc du lịch.", tip: "Lưu ý phát âm vần ü trong lǚ!" },
    { id: "v2_02", level: "HSK2", topic: "Đi lại & Du lịch", hanzi: "机场", pinyin: "jīchǎng", meaning: "sân bay", pos: "Danh từ", example: "我们九点去机场。", exPinyin: "Wǒmen jiǔ diǎn qù jīchǎng.", exVi: "9 giờ chúng tôi đi sân bay.", tip: "机 (trong 飞机 - máy bay) + 场 (bãi/sân)." },
    { id: "v2_03", level: "HSK2", topic: "Đi lại & Du lịch", hanzi: "公共汽车", pinyin: "gōnggòng qìchē", meaning: "xe buýt", pos: "Danh từ", example: "我每天坐公共汽车上班。", exPinyin: "Wǒ měitiān zuò gōnggòng qìchē shàngbān.", exVi: "Hằng ngày tôi đi xe buýt đi làm.", tip: "Đi xe dùng động từ 坐 (zuò - ngồi)." },
    { id: "v2_04", level: "HSK2", topic: "Đi lại & Du lịch", hanzi: "准备", pinyin: "zhǔnbèi", meaning: "chuẩn bị, dự định", pos: "Động từ", example: "你准备好考试了吗？", exPinyin: "Nǐ zhǔnbèi hǎo kǎoshì le ma?", exVi: "Bạn đã chuẩn bị xong cho kỳ thi chưa?", tip: "Chuẩn bị xong = 准备好." },
    { id: "v2_05", level: "HSK2", topic: "Học tập & Công việc", hanzi: "考试", pinyin: "kǎoshì", meaning: "thi cử, bài thi", pos: "Động từ / Danh từ", example: "下周有HSK考试。", exPinyin: "Xià zhōu yǒu HSK kǎoshì.", exVi: "Tuần sau có kỳ thi HSK.", tip: "Tham gia thi dùng 参加考试." },
    { id: "v2_06", level: "HSK2", topic: "Học tập & Công việc", hanzi: "问题", pinyin: "wèntí", meaning: "câu hỏi, vấn đề", pos: "Danh từ", example: "请问，我可以问一个问题吗？", exPinyin: "Qǐngwèn, wǒ kěyǐ wèn yí gè wèntí ma?", exVi: "Xin hỏi, tôi có thể hỏi một câu hỏi không?", tip: "没问题 (méi wèntí) = Không thành vấn đề!" },
    { id: "v2_07", level: "HSK2", topic: "Học tập & Công việc", hanzi: "帮助", pinyin: "bāngzhù", meaning: "giúp đỡ", pos: "Động từ / Danh từ", example: "谢谢你一直帮助我。", exPinyin: "Xièxie nǐ yìzhí bāngzhù wǒ.", exVi: "Cảm ơn bạn đã luôn giúp đỡ tôi.", tip: "Giúp ai đó: 帮助 + người." },
    { id: "v2_08", level: "HSK2", topic: "Học tập & Công việc", hanzi: "公司", pinyin: "gōngsī", meaning: "công ty", pos: "Danh từ", example: "他在一家大公司工作。", exPinyin: "Tā zài yì jiā dà gōngsī gōngzuò.", exVi: "Anh ấy làm việc ở một công ty lớn.", tip: "Lượng từ cho công ty là 家 (jiā)." },
    { id: "v2_09", level: "HSK2", topic: "Sức khỏe & Sinh hoạt", hanzi: "运动", pinyin: "yùndòng", meaning: "vận động, thể thao", pos: "Động từ / Danh từ", example: "每天运动对身体很好。", exPinyin: "Měitiān yùndòng duì shēntǐ hěn hǎo.", exVi: "Mỗi ngày tập thể thao rất tốt cho cơ thể.", tip: "Cả hai chữ đều liên quan đến sự di chuyển." },
    { id: "v2_10", level: "HSK2", topic: "Sức khỏe & Sinh hoạt", hanzi: "生病", pinyin: "shēngbìng", meaning: "bị ốm, mắc bệnh", pos: "Động từ", example: "他生病了，今天没来上课。", exPinyin: "Tā shēngbìng le, jīntiān méi lái shàngkè.", exVi: "Cậu ấy bị ốm rồi, hôm nay không đến lớp.", tip: "生 (phát sinh) + 病 (bệnh)." },
    { id: "v2_11", level: "HSK2", topic: "Sức khỏe & Sinh hoạt", hanzi: "休息", pinyin: "xiūxi", meaning: "nghỉ ngơi", pos: "Động từ", example: "你太累了，快休息一下吧。", exPinyin: "Nǐ tài lèi le, kuài xiūxi yíxià ba.", exVi: "Bạn mệt quá rồi, mau nghỉ ngơi một chút đi.", tip: "Chữ 休 = người (亻) tựa lưng vào gốc cây (木) để nghỉ ngơi!" },
    { id: "v2_12", level: "HSK2", topic: "Tính từ & Miêu tả", hanzi: "便宜", pinyin: "piányi", meaning: "rẻ", pos: "Tính từ", example: "这家店的水果又新鲜又便宜。", exPinyin: "Zhè jiā diàn de shuǐguǒ yòu xīnxiān yòu piányi.", exVi: "Trái cây tiệm này vừa tươi vừa rẻ.", tip: "Đọc là piányi (không đọc biànyí!), trái nghĩa là 贵 (guì - đắt)." },
    { id: "v2_13", level: "HSK2", topic: "Tính từ & Miêu tả", hanzi: "贵", pinyin: "guì", meaning: "đắt, quý", pos: "Tính từ", example: "这件衣服有点儿贵。", exPinyin: "Zhè jiàn yīfu yǒudiǎnr guì.", exVi: "Bộ quần áo này hơi đắt một chút.", tip: "Có bộ Bối (贝 - tiền bạc) ở dưới." },
    { id: "v2_14", level: "HSK2", topic: "Tính từ & Miêu tả", hanzi: "快乐", pinyin: "kuàilè", meaning: "vui vẻ, hạnh phúc", pos: "Tính từ", example: "祝你生日快乐！", exPinyin: "Zhù nǐ shēngrì kuàilè!", exVi: "Chúc bạn sinh nhật vui vẻ!", tip: "Dùng trong lời chúc: 新年快乐 (Chúc mừng năm mới)." },
    { id: "v2_15", level: "HSK2", topic: "Tính từ & Miêu tả", hanzi: "非常", pinyin: "fēicháng", meaning: "vô cùng, rất", pos: "Phó từ", example: "这道菜非常好吃。", exPinyin: "Zhè dào cài fēicháng hǎochī.", exVi: "Món ăn này vô cùng ngon.", tip: "Mức độ mạnh hơn 很 (hěn)." },
    { id: "v2_16", level: "HSK2", topic: "Ngữ pháp & Liên từ", hanzi: "因为", pinyin: "yīnwèi", meaning: "bởi vì", pos: "Liên từ", example: "因为下雨，所以我们没去公园。", exPinyin: "Yīnwèi xiàyǔ, suǒyǐ wǒmen méi qù gōngyuán.", exVi: "Vì trời mưa nên chúng tôi không đi công viên.", tip: "Thường đi cặp với 所以 (suǒyǐ - cho nên)." },
    { id: "v2_17", level: "HSK2", topic: "Ngữ pháp & Liên từ", hanzi: "所以", pinyin: "suǒyǐ", meaning: "cho nên, vì vậy", pos: "Liên từ", example: "我病了，所以在家休息。", exPinyin: "Wǒ bìng le, suǒyǐ zài jiā xiūxi.", exVi: "Tôi bị ốm nên nghỉ ở nhà.", tip: "Cặp đôi chuẩn: 因为…，所以… (tiếng Trung dùng CẢ HAI cùng lúc rất tự nhiên)." },
    { id: "v2_18", level: "HSK2", topic: "Ngữ pháp & Liên từ", hanzi: "虽然", pinyin: "suīrán", meaning: "mặc dù, tuy rằng", pos: "Liên từ", example: "虽然汉字很难，但是很有意思。", exPinyin: "Suīrán Hànzì hěn nán, dànshì hěn yǒu yìsi.", exVi: "Tuy chữ Hán rất khó nhưng rất thú vị.", tip: "Luôn phối hợp với 但是 (dànshì - nhưng)." },
    { id: "v2_19", level: "HSK2", topic: "Ngữ pháp & Liên từ", hanzi: "但是", pinyin: "dànshì", meaning: "nhưng, nhưng mà", pos: "Liên từ", example: "我想去，但是没有时间。", exPinyin: "Wǒ xiǎng qù, dànshì méiyǒu shíjiān.", exVi: "Tôi muốn đi, nhưng không có thời gian.", tip: "Có thể rút gọn thành 但 (dàn) hoặc 可是 (kěshì)." },
    { id: "v2_20", level: "HSK2", topic: "Ngữ pháp & Liên từ", hanzi: "比", pinyin: "bǐ", meaning: "so với (câu so sánh)", pos: "Giới từ", example: "今天比昨天冷得多。", exPinyin: "Jīntiān bǐ zuótiān lěng de duō.", exVi: "Hôm nay lạnh hơn hôm qua nhiều.", tip: "Cấu trúc: A + 比 + B + Tính từ (không dùng 很 trước tính từ!)." },
    { id: "v2_21", level: "HSK2", topic: "Ngữ pháp & Liên từ", hanzi: "已经", pinyin: "yǐjīng", meaning: "đã ... rồi", pos: "Phó từ", example: "我已经学了一年中文了。", exPinyin: "Wǒ yǐjīng xué le yì nián Zhōngwén le.", exVi: "Tôi đã học tiếng Trung được một năm rồi.", tip: "Thường kết hợp với 了 ở cuối câu." },
    { id: "v2_22", level: "HSK2", topic: "Đời sống", hanzi: "告诉", pinyin: "gàosu", meaning: "nói cho biết, bảo", pos: "Động từ", example: "请告诉我你的电话号码。", exPinyin: "Qǐng gàosu wǒ nǐ de diànhuà hàomǎ.", exVi: "Làm ơn cho tôi biết số điện thoại của bạn.", tip: "Dùng trực tiếp 告诉 + ai đó + việc gì (không cần 给)." },
    { id: "v2_23", level: "HSK2", topic: "Đời sống", hanzi: "希望", pinyin: "xīwàng", meaning: "hy vọng", pos: "Động từ / Danh từ", example: "我希望明天是个晴天。", exPinyin: "Wǒ xīwàng míngtiān shì gè qíngtiān.", exVi: "Tôi hy vọng ngày mai là một ngày nắng đẹp.", tip: "Có thể dùng làm động từ hoặc danh từ (有希望 - có hy vọng)." },
    { id: "v2_24", level: "HSK2", topic: "Đời sống", hanzi: "意思", pinyin: "yìsi", meaning: "ý nghĩa, thú vị", pos: "Danh từ", example: "这个词是什么意思？", exPinyin: "Zhège cí shì shénme yìsi?", exVi: "Từ này có nghĩa là gì?", tip: "有意思 (yǒu yìsi) = thú vị; 不好意思 = ngại quá / xin lỗi." },

    // --- HSK 3 ---
    { id: "v3_01", level: "HSK3", topic: "Giao tiếp & Ý kiến", hanzi: "决定", pinyin: "juédìng", meaning: "quyết định", pos: "Động từ / Danh từ", example: "我决定明年去上海留学。", exPinyin: "Wǒ juédìng míngnián qù Shànghǎi liúxué.", exVi: "Tôi quyết định năm sau đi Thượng Hải du học.", tip: "Làm một quyết định: 做一个决定." },
    { id: "v3_02", level: "HSK3", topic: "Giao tiếp & Ý kiến", hanzi: "习惯", pinyin: "xíguàn", meaning: "thói quen / quen với", pos: "Danh từ / Động từ", example: "我已经习惯早起了。", exPinyin: "Wǒ yǐjīng xíguàn zǎoqǐ le.", exVi: "Tôi đã quen với việc dậy sớm rồi.", tip: "Thói quen tốt = 好习惯." },
    { id: "v3_03", level: "HSK3", topic: "Giao tiếp & Ý kiến", hanzi: "影响", pinyin: "yǐngxiǎng", meaning: "ảnh hưởng", pos: "Động từ / Danh từ", example: "熬夜会影响身体健康。", exPinyin: "Áoyè huì yǐngxiǎng shēntǐ jiànkāng.", exVi: "Thức khuya sẽ ảnh hưởng đến sức khỏe.", tip: "对…有影响 = có ảnh hưởng đối với..." },
    { id: "v3_04", level: "HSK3", topic: "Giao tiếp & Ý kiến", hanzi: "解决", pinyin: "jiějué", meaning: "giải quyết", pos: "Động từ", example: "我们一起解决这个问题吧。", exPinyin: "Wǒmen yìqǐ jiějué zhège wèntí ba.", exVi: "Chúng ta cùng nhau giải quyết vấn đề này nhé.", tip: "Cụm hay gặp: 解决问题 (giải quyết vấn đề), 解决困难." },
    { id: "v3_05", level: "HSK3", topic: "Giao tiếp & Ý kiến", hanzi: "关心", pinyin: "guānxīn", meaning: "quan tâm", pos: "Động từ", example: "父母总是很关心孩子的学习。", exPinyin: "Fùmǔ zǒngshì hěn guānxīn háizi de xuéxí.", exVi: "Cha mẹ luôn rất quan tâm đến việc học của con cái.", tip: "关 + 心 (tâm): đặt tâm trí vào ai đó." },
    { id: "v3_06", level: "HSK3", topic: "Giao tiếp & Ý kiến", hanzi: "同意", pinyin: "tóngyì", meaning: "đồng ý", pos: "Động từ", example: "我完全同意你的看法。", exPinyin: "Wǒ wánquán tóngyì nǐ de kànfǎ.", exVi: "Tôi hoàn toàn đồng ý với quan điểm của bạn.", tip: "同 (cùng) + 意 (ý kiến)." },
    { id: "v3_07", level: "HSK3", topic: "Học tập & Phát triển", hanzi: "提高", pinyin: "tígāo", meaning: "nâng cao, cải thiện", pos: "Động từ", example: "多听多说能提高汉语水平。", exPinyin: "Duō tīng duō shuō néng tígāo Hànyǔ shuǐpíng.", exVi: "Nghe nhiều nói nhiều có thể nâng cao trình độ tiếng Hán.", tip: "Cụm chuẩn: 提高水平 (nâng cao trình độ), 提高效率." },
    { id: "v3_08", level: "HSK3", topic: "Học tập & Phát triển", hanzi: "复习", pinyin: "fùxí", meaning: "ôn tập", pos: "Động từ", example: "考试前要认真复习生词。", exPinyin: "Kǎoshì qián yào rènzhēn fùxí shēngcí.", exVi: "Trước kỳ thi phải ôn tập từ mới nghiêm túc.", tip: "Phân biệt: 预习 (xem trước bài) vs 复习 (ôn lại bài)." },
    { id: "v3_09", level: "HSK3", topic: "Học tập & Phát triển", hanzi: "认真", pinyin: "rènzhēn", meaning: "nghiêm túc, chăm chỉ", pos: "Tính từ", example: "她工作非常认真负责。", exPinyin: "Tā gōngzuò fēicháng rènzhēn fùzé.", exVi: "Cô ấy làm việc vô cùng nghiêm túc và có trách nhiệm.", tip: "Thường làm trạng ngữ: 认真地学习." },
    { id: "v3_10", level: "HSK3", topic: "Học tập & Phát triển", hanzi: "练习", pinyin: "liànxí", meaning: "luyện tập / bài tập", pos: "Động từ / Danh từ", example: "每天做十分钟听力练习。", exPinyin: "Měitiān zuò shí fēnzhōng tīnglì liànxí.", exVi: "Mỗi ngày làm 10 phút bài tập nghe.", tip: "做练习 = làm bài tập luyện." },
    { id: "v3_11", level: "HSK3", topic: "Đời sống & Văn hóa", hanzi: "环境", pinyin: "huánjìng", meaning: "môi trường", pos: "Danh từ", example: "这里的学习环境很安静。", exPinyin: "Zhèlǐ de xuéxí huánjìng hěn ānjìng.", exVi: "Môi trường học tập ở đây rất yên tĩnh.", tip: "保护环境 = bảo vệ môi trường." },
    { id: "v3_12", level: "HSK3", topic: "Đời sống & Văn hóa", hanzi: "健康", pinyin: "jiànkāng", meaning: "sức khỏe, khỏe mạnh", pos: "Tính từ / Danh từ", example: "祝您身体健康！", exPinyin: "Zhù nín shēntǐ jiànkāng!", exVi: "Chúc ngài/ông/bà sức khỏe dồi dào!", tip: "Lời chúc lịch sự cực kỳ phổ biến." },
    { id: "v3_13", level: "HSK3", topic: "Đời sống & Văn hóa", hanzi: "文化", pinyin: "wénhuà", meaning: "văn hóa", pos: "Danh từ", example: "我对中国传统文化很感兴趣。", exPinyin: "Wǒ duì Zhōngguó chuántǒng wénhuà hěn gǎn xìngqù.", exVi: "Tôi rất hứng thú với văn hóa truyền thống Trung Quốc.", tip: "对…感兴趣 = hứng thú với điều gì." },
    { id: "v3_14", level: "HSK3", topic: "Đời sống & Văn hóa", hanzi: "方便", pinyin: "fāngbiàn", meaning: "thuận tiện, tiện lợi", pos: "Tính từ", example: "坐地铁去市中心很方便。", exPinyin: "Zuò dìtiě qù shìzhōngxīn hěn fāngbiàn.", exVi: "Đi tàu điện ngầm vào trung tâm rất tiện.", tip: "Chữ 便 ở đây đọc là biàn (khác với 便宜 piányi!)." },
    { id: "v3_15", level: "HSK3", topic: "Đời sống & Văn hóa", hanzi: "清楚", pinyin: "qīngchu", meaning: "rõ ràng", pos: "Tính từ", example: "老师讲得很清楚，我都听懂了。", exPinyin: "Lǎoshī jiǎng de hěn qīngchu, wǒ dōu tīngdǒng le.", exVi: "Thầy giảng rất rõ ràng, tôi đều nghe hiểu hết.", tip: "Thường làm bổ ngữ kết quả: 看清楚 (nhìn rõ), 听清楚 (nghe rõ)." },
    { id: "v3_16", level: "HSK3", topic: "Cấu trúc HSK 3", hanzi: "除了", pinyin: "chúle", meaning: "ngoài ... ra", pos: "Giới từ", example: "除了汉语以外，我还会说英语。", exPinyin: "Chúle Hànyǔ yǐwài, wǒ hái huì shuō Yīngyǔ.", exVi: "Ngoài tiếng Hán ra, tôi còn biết nói tiếng Anh.", tip: "Cấu trúc: 除了…(以外)，还/也/都…" },
    { id: "v3_17", level: "HSK3", topic: "Cấu trúc HSK 3", hanzi: "如果", pinyin: "rúguǒ", meaning: "nếu như", pos: "Liên từ", example: "如果明天不下雨，我们就去爬山。", exPinyin: "Rúguǒ míngtiān bú xiàyǔ, wǒmen jiù qù páshān.", exVi: "Nếu ngày mai không mưa thì chúng ta đi leo núi.", tip: "Thường đi cặp: 如果…，就…" },
    { id: "v3_18", level: "HSK3", topic: "Cấu trúc HSK 3", hanzi: "必须", pinyin: "bìxū", meaning: "nhất định phải, bắt buộc", pos: "Phó từ", example: "进图书馆必须保持安静。", exPinyin: "Jìn túshūguǎn bìxū bǎochí ānjìng.", exVi: "Vào thư viện bắt buộc phải giữ yên lặng.", tip: "Sau 必须 là động từ hoặc tính từ." },
    { id: "v3_19", level: "HSK3", topic: "Cấu trúc HSK 3", hanzi: "其实", pinyin: "qíshí", meaning: "thực ra, kỳ thực", pos: "Phó từ", example: "其实学好声调并没有那么难。", exPinyin: "Qíshí xuéhǎo shēngdiào bìng méiyǒu nàme nán.", exVi: "Thực ra học tốt thanh điệu cũng không khó đến thế.", tip: "Dùng để nêu sự thật trái với suy nghĩ ban đầu." },
    { id: "v3_20", level: "HSK3", topic: "Cấu trúc HSK 3", hanzi: "终于", pinyin: "zhōngyú", meaning: "cuối cùng thì", pos: "Phó từ", example: "努力了半年，他终于通过了考试。", exPinyin: "Nǔlì le bàn nián, tā zhōngyú tōngguò le kǎoshì.", exVi: "Nỗ lực nửa năm, cuối cùng anh ấy cũng đỗ kỳ thi.", tip: "Diễn tả kết quả mong đợi đạt được sau quá trình dài." },
    { id: "v3_21", level: "HSK3", topic: "Cảm xúc & Quan hệ", hanzi: "担心", pinyin: "dānxīn", meaning: "lo lắng", pos: "Động từ", example: "别担心，一切都会好起来的。", exPinyin: "Bié dānxīn, yíqiè dōu huì hǎo qǐlái de.", exVi: "Đừng lo lắng, mọi chuyện rồi sẽ tốt lên thôi.", tip: "Trái nghĩa là 放心 (fàngxīn - yên tâm)." },
    { id: "v3_22", level: "HSK3", topic: "Cảm xúc & Quan hệ", hanzi: "满意", pinyin: "mǎnyì", meaning: "hài lòng", pos: "Tính từ", example: "经理对这次的结果非常满意。", exPinyin: "Jīnglǐ duì zhè cì de jiéguǒ fēicháng mǎnyì.", exVi: "Giám đốc rất hài lòng với kết quả lần này.", tip: "Cấu trúc: 对 + A + 满意." },
    { id: "v3_23", level: "HSK3", topic: "Cảm xúc & Quan hệ", hanzi: "难过", pinyin: "nánguò", meaning: "buồn bã, khó chịu", pos: "Tính từ", example: "听到这个消息，她很难过。", exPinyin: "Tīngdào zhège xiāoxi, tā hěn nánguò.", exVi: "Nghe thấy tin này, cô ấy rất buồn.", tip: "难 (khó) + 过 (vượt qua) = đau lòng, buồn." },
    { id: "v3_24", level: "HSK3", topic: "Cảm xúc & Quan hệ", hanzi: "突然", pinyin: "tūrán", meaning: "đột nhiên, bỗng nhiên", pos: "Phó từ / Tính từ", example: "天突然下起大雨来了。", exPinyin: "Tiān tūrán xià qǐ dàyǔ lái le.", exVi: "Trời đột nhiên đổ mưa to.", tip: "Có thể đứng trước hoặc sau chủ ngữ." }
  ];

  // 6. BÀI TẬP ĐIỀN TỪ VÀO CHỖ TRỐNG (NGỮ PHÁP HSK 1–3)
  const CLOZE_EXERCISES = [
    // HSK 1
    {
      id: "c1_01", level: "HSK1", grammar: "Câu chữ 是",
      sentence: "我___越南学生。", pinyin: "Wǒ ___ Yuènán xuésheng.",
      translation: "Tôi là sinh viên Việt Nam.",
      options: ["是", "有", "在", "去"], answer: "是",
      explanation: "Dùng 是 (shì - là) để nối chủ ngữ và danh từ chỉ nghề nghiệp/quốc tịch. Không dùng 是 với tính từ đơn thuần."
    },
    {
      id: "c1_02", level: "HSK1", grammar: "Lượng từ 本",
      sentence: "桌子上放着三___汉语书。", pinyin: "Zhuōzi shàng fàngzhe sān ___ Hànyǔ shū.",
      translation: "Trên bàn đặt ba quyển sách tiếng Hán.",
      options: ["本", "杯", "口", "个"], answer: "本",
      explanation: "本 (běn) là lượng từ chuyên dùng cho sách vở, tạp chí, từ điển."
    },
    {
      id: "c1_03", level: "HSK1", grammar: "Động từ năng nguyện 会",
      sentence: "我___写汉字，但是写得不太快。", pinyin: "Wǒ ___ xiě Hànzì, dànshì xiě de bú tài kuài.",
      translation: "Tôi biết viết chữ Hán, nhưng viết chưa nhanh lắm.",
      options: ["会", "是", "在", "有"], answer: "会",
      explanation: "会 (huì) diễn tả kỹ năng học được (biết nói tiếng Trung, biết viết chữ Hán, biết bơi)."
    },
    {
      id: "c1_04", level: "HSK1", grammar: "Phủ định 没有",
      sentence: "我今天___时间，明天再见面吧。", pinyin: "Wǒ jīntiān ___ shíjiān, míngtiān zài jiànmiàn ba.",
      translation: "Hôm nay tôi không có thời gian, ngày mai gặp nhé.",
      options: ["没有", "不是", "不有", "没是"], answer: "没有",
      explanation: "Phủ định của động từ 有 (có) BẮT BUỘC dùng 没有 (méiyǒu), tuyệt đối không nói 不有."
    },
    {
      id: "c1_05", level: "HSK1", grammar: "Đại từ nghi vấn 哪儿",
      sentence: "请问，洗手间在___？", pinyin: "Qǐngwèn, xǐshǒujiān zài ___?",
      translation: "Xin hỏi, nhà vệ sinh ở đâu?",
      options: ["哪儿", "谁", "几", "怎么"], answer: "哪儿",
      explanation: "在哪儿 / 在哪里 dùng để hỏi vị trí địa điểm (ở đâu)."
    },
    {
      id: "c1_06", level: "HSK1", grammar: "Lượng từ 杯",
      sentence: "我想喝一___热茶。", pinyin: "Wǒ xiǎng hē yì ___ rè chá.",
      translation: "Tôi muốn uống một cốc trà nóng.",
      options: ["杯", "本", "件", "张"], answer: "杯",
      explanation: "杯 (bēi) là lượng từ cho đồ uống đựng trong cốc/ly (一杯水, 一杯茶, 一杯咖啡)."
    },
    {
      id: "c1_07", level: "HSK1", grammar: "Trợ từ kết cấu 的",
      sentence: "这是我妈妈___手机。", pinyin: "Zhè shì wǒ māma ___ shǒujī.",
      translation: "Đây là điện thoại của mẹ tôi.",
      options: ["的", "了", "吗", "呢"], answer: "的",
      explanation: "的 (de) biểu thị quan hệ sở hữu 'của': Định ngữ + 的 + Danh từ trung tâm."
    },
    {
      id: "c1_08", level: "HSK1", grammar: "Trợ từ nghi vấn 吗",
      sentence: "你喜欢吃中国菜___？", pinyin: "Nǐ xǐhuan chī Zhōngguó cài ___?",
      translation: "Bạn có thích ăn món Trung Quốc không?",
      options: ["吗", "吧", "的", "在"], answer: "吗",
      explanation: "Thêm 吗 (ma) vào cuối câu trần thuật để tạo thành câu hỏi Có/Không."
    },
    {
      id: "c1_09", level: "HSK1", grammar: "Trạng ngữ chỉ nơi chốn 在",
      sentence: "我姐姐___医院工作。", pinyin: "Wǒ jiějie ___ yīyuàn gōngzuò.",
      translation: "Chị gái tôi làm việc ở bệnh viện.",
      options: ["在", "去", "到", "给"], answer: "在",
      explanation: "Cấu trúc chuẩn tiếng Trung: Chủ ngữ + 在 + Địa điểm + Động từ (địa điểm đứng TRƯỚC động từ!)."
    },
    {
      id: "c1_10", level: "HSK1", grammar: "Lượng từ 口 cho gia đình",
      sentence: "我家有四___人：爸爸、妈妈、弟弟和我。", pinyin: "Wǒ jiā yǒu sì ___ rén: bàba, māma, dìdi hé wǒ.",
      translation: "Nhà tôi có bốn người: bố, mẹ, em trai và tôi.",
      options: ["口", "本", "杯", "只"], answer: "口",
      explanation: "Khi đếm số thành viên trong gia đình (nhân khẩu), người Trung Quốc thường dùng lượng từ 口 (kǒu)."
    },

    // HSK 2
    {
      id: "c2_01", level: "HSK2", grammar: "Câu so sánh 比",
      sentence: "今天的天气___昨天暖和一点儿。", pinyin: "Jīntiān de tiānqì ___ zuótiān nuǎnhuo yìdiǎnr.",
      translation: "Thời tiết hôm nay ấm hơn hôm qua một chút.",
      options: ["比", "跟", "从", "离"], answer: "比",
      explanation: "Cấu trúc so sánh hơn: A + 比 + B + Tính từ (+ 一点儿 / 得多). Lưu ý không dùng 很 trong câu chữ 比."
    },
    {
      id: "c2_02", level: "HSK2", grammar: "Cặp liên từ 因为…所以…",
      sentence: "因为路上堵车，___我迟到了十分钟。", pinyin: "Yīnwèi lùshang dǔchē, ___ wǒ chídào le shí fēnzhōng.",
      translation: "Bởi vì trên đường tắc xe, cho nên tôi đến muộn 10 phút.",
      options: ["所以", "但是", "虽然", "还是"], answer: "所以",
      explanation: "因为 (bởi vì) luôn đi cùng 所以 (cho nên) để chỉ quan hệ nguyên nhân - kết quả."
    },
    {
      id: "c2_03", level: "HSK2", grammar: "Phân biệt 二 và 两",
      sentence: "我在北京住了___年了。", pinyin: "Wǒ zài Běijīng zhù le ___ nián le.",
      translation: "Tôi đã sống ở Bắc Kinh hai năm rồi.",
      options: ["两", "二", "双", "重"], answer: "两",
      explanation: "Trước lượng từ và các từ như 年, 天, 个, 本, 点 (giờ), ta dùng 两 (liǎng), không dùng 二 (èr)."
    },
    {
      id: "c2_04", level: "HSK2", grammar: "Trợ từ động thái 过",
      sentence: "你去___中国吗？", pinyin: "Nǐ qù ___ Zhōngguó ma?",
      translation: "Bạn đã từng đi Trung Quốc chưa?",
      options: ["过", "着", "的", "地"], answer: "过",
      explanation: "Động từ + 过 (guo) diễn tả kinh nghiệm đã từng trải qua trong quá khứ."
    },
    {
      id: "c2_05", level: "HSK2", grammar: "Câu hỏi lựa chọn 还是",
      sentence: "你想喝咖啡___喝茶？", pinyin: "Nǐ xiǎng hē kāfēi ___ hē chá?",
      translation: "Bạn muốn uống cà phê hay là uống trà?",
      options: ["还是", "或者", "但是", "因为"], answer: "还是",
      explanation: "还是 (háishi) dùng trong CÂU HỎI lựa chọn; còn 或者 (huòzhě) dùng trong câu trần thuật."
    },
    {
      id: "c2_06", level: "HSK2", grammar: "Khoảng cách với 离",
      sentence: "学校___我家不远，走路十分钟就到。", pinyin: "Xuéxiào ___ wǒ jiā bù yuǎn, zǒulù shí fēnzhōng jiù dào.",
      translation: "Trường học cách nhà tôi không xa, đi bộ 10 phút là tới.",
      options: ["离", "从", "在", "到"], answer: "离",
      explanation: "Diễn tả khoảng cách giữa hai địa điểm dùng cấu trúc: A + 离 + B + 远 / 近 / bao nhiêu km."
    },
    {
      id: "c2_07", level: "HSK2", grammar: "Bổ ngữ trạng thái 得",
      sentence: "他汉语说___非常流利。", pinyin: "Tā Hànyǔ shuō ___ fēicháng liúlì.",
      translation: "Anh ấy nói tiếng Hán vô cùng lưu loát.",
      options: ["得", "的", "地", "了"], answer: "得",
      explanation: "Phân biệt 3 chữ de: 的 đứng trước danh từ, 地 đứng trước động từ, 得 đứng SAU động từ để đánh giá mức độ/trạng thái!"
    },
    {
      id: "c2_08", level: "HSK2", grammar: "Cặp liên từ 虽然…但是…",
      sentence: "___这个词很长，但是很容易记住。", pinyin: "___ zhège cí hěn cháng, dànshì hěn róngyì jìzhù.",
      translation: "Mặc dù từ này rất dài, nhưng rất dễ nhớ.",
      options: ["虽然", "因为", "如果", "除了"], answer: "虽然",
      explanation: "虽然…，但是… (Tuy rằng… nhưng…) biểu thị quan hệ chuyển ngoặt."
    },
    {
      id: "c2_09", level: "HSK2", grammar: "Hành động đang diễn ra 正在",
      sentence: "别吵，弟弟___写作业呢。", pinyin: "Bié chǎo, dìdi ___ xiě zuòyè ne.",
      translation: "Đừng ồn, em trai đang làm bài tập đấy.",
      options: ["正在", "已经", "刚才", "以前"], answer: "正在",
      explanation: "正在 + Động từ + (呢) diễn tả hành động đang xảy ra ngay lúc nói."
    },
    {
      id: "c2_10", level: "HSK2", grammar: "Lượng từ 件",
      sentence: "这___白色衬衫很适合你。", pinyin: "Zhè ___ báisè chènshān hěn shìhé nǐ.",
      translation: "Chiếc áo sơ mi trắng này rất hợp với bạn.",
      options: ["件", "条", "双", "本"], answer: "件",
      explanation: "件 (jiàn) dùng cho áo (衣服, 衬衫) và sự việc (一件事); còn 条 dùng cho quần/váy dài."
    },

    // HSK 3
    {
      id: "c3_01", level: "HSK3", grammar: "Câu chữ 把",
      sentence: "请___窗户关上，外面风很大。", pinyin: "Qǐng ___ chuānghu guānshàng, wàimiàn fēng hěn dà.",
      translation: "Làm ơn đóng cửa sổ lại, bên ngoài gió rất to.",
      options: ["把", "被", "对", "跟"], answer: "把",
      explanation: "Câu chữ 把 (bǎ) nhấn mạnh tác động làm thay đổi trạng thái/vị trí của tân ngữ xác định: 把 + Tân ngữ + Động từ + Bổ ngữ (关上)."
    },
    {
      id: "c3_02", level: "HSK3", grammar: "Câu bị động 被",
      sentence: "我的雨伞___弟弟拿走了。", pinyin: "Wǒ de yǔsǎn ___ dìdi názǒu le.",
      translation: "Cái ô của tôi bị em trai cầm đi mất rồi.",
      options: ["被", "把", "让给", "给把"], answer: "被",
      explanation: "Câu bị động: Đối tượng chịu tác động + 被 + Người gây ra + Động từ + thành phần khác (拿走了)."
    },
    {
      id: "c3_03", level: "HSK3", grammar: "Phân biệt 一点儿 và 有点儿",
      sentence: "这双鞋___小，能换大一号的吗？", pinyin: "Zhè shuāng xié ___ xiǎo, néng huàn dà yí hào de ma?",
      translation: "Đôi giày này hơi nhỏ một chút, có thể đổi cỡ lớn hơn một số không?",
      options: ["有点儿", "一点儿", "一下儿", "一会儿"], answer: "有点儿",
      explanation: "有点儿 đứng TRƯỚC tính từ (mang nghĩa hơi chê/không như ý: 有点儿小, 有点儿贵); còn 一点儿 đứng SAU tính từ (大一点儿)."
    },
    {
      id: "c3_04", level: "HSK3", grammar: "Cấu trúc 除了…以外，还…",
      sentence: "___星期天以外，我每天都要早起上班。", pinyin: "___ xīngqītiān yǐwài, wǒ měitiān dōu yào zǎoqǐ shàngbān.",
      translation: "Trừ Chủ nhật ra, ngày nào tôi cũng phải dậy sớm đi làm.",
      options: ["除了", "因为", "虽然", "如果"], answer: "除了",
      explanation: "除了 + A + 以外，都… mang nghĩa loại trừ A ('Trừ A ra thì tất cả đều...')."
    },
    {
      id: "c3_05", level: "HSK3", grammar: "Cấu trúc 越…越…",
      sentence: "中文越学___有意思。", pinyin: "Zhōngwén yuè xué ___ yǒu yìsi.",
      translation: "Tiếng Trung càng học càng thú vị.",
      options: ["越", "更", "最", "很"], answer: "越",
      explanation: "Cấu trúc 越 A 越 B = Càng A càng B (chỉ mức độ tăng tiến theo điều kiện)."
    },
    {
      id: "c3_06", level: "HSK3", grammar: "Giới từ 对",
      sentence: "我对中国书法非常___兴趣。", pinyin: "Wǒ duì Zhōngguó shūfǎ fēicháng ___ xìngqù.",
      translation: "Tôi vô cùng hứng thú với thư pháp Trung Quốc.",
      options: ["感", "有", "做", "看"], answer: "感",
      explanation: "Cụm cố định HSK 3: 对 + A + (很/非常) 感兴趣 = rất hứng thú với A."
    },
    {
      id: "c3_07", level: "HSK3", grammar: "Phó từ 终于",
      sentence: "等了半个小时，公共汽车___来了！", pinyin: "Děng le bàn gè xiǎoshí, gōnggòng qìchē ___ lái le!",
      translation: "Đợi nửa tiếng đồng hồ, cuối cùng xe buýt cũng tới rồi!",
      options: ["终于", "突然", "其实", "必须"], answer: "终于",
      explanation: "终于 (zhōngyú - cuối cùng thì) thể hiện kết quả mong chờ xuất hiện sau thời gian dài chờ đợi/nỗ lực."
    },
    {
      id: "c3_08", level: "HSK3", grammar: "Trợ từ kết cấu 地",
      sentence: "同学们都在认真___听老师讲课。", pinyin: "Tóngxuémen dōu zài rènzhēn ___ tīng lǎoshī jiǎngkè.",
      translation: "Các bạn học đều đang nghiêm túc nghe thầy giảng bài.",
      options: ["地", "的", "得", "着"], answer: "地",
      explanation: "Tính từ + 地 (de) + Động từ: dùng để tạo trạng ngữ miêu tả cách thức thực hiện hành động."
    },
    {
      id: "c3_09", level: "HSK3", grammar: "Cấu trúc 如果…就…",
      sentence: "___你有不懂的地方，就随时问我。", pinyin: "___ nǐ yǒu bù dǒng de dìfang, jiù suíshí wèn wǒ.",
      translation: "Nếu bạn có chỗ nào chưa hiểu thì cứ hỏi tôi bất cứ lúc nào.",
      options: ["如果", "虽然", "终于", "刚才"], answer: "如果",
      explanation: "如果…，就… diễn tả câu điều kiện giả thiết (Nếu... thì...)."
    },
    {
      id: "c3_10", level: "HSK3", grammar: "Bổ ngữ khả năng",
      sentence: "字太小了，我坐得太远，看___清楚。", pinyin: "Zì tài xiǎo le, wǒ zuò de tài yuǎn, kàn ___ qīngchu.",
      translation: "Chữ nhỏ quá, tôi ngồi xa quá, nhìn không rõ.",
      options: ["不", "没", "别", "没有"], answer: "不",
      explanation: "Bổ ngữ khả năng dạng phủ định là: Động từ + 不 + Bổ ngữ kết quả (看不清楚 = nhìn không rõ, 听不懂 = nghe không hiểu)."
    },
    {
      id: "c1_11", level: "HSK1", grammar: "Lượng từ động vật 只",
      sentence: "椅子下面有一___可爱的小猫。", pinyin: "Yǐzi xiàmian yǒu yì ___ kě'ài de xiǎo māo.",
      translation: "Dưới ghế có một chú mèo con đáng yêu.",
      options: ["只", "本", "杯", "件"], answer: "只",
      explanation: "只 (zhī) là lượng từ chuẩn dùng cho các loài vật nhỏ như mèo (猫), chó (狗), chim (鸟)."
    },
    {
      id: "c2_11", level: "HSK2", grammar: "Phân biệt 眼镜 & 眼睛",
      sentence: "我忘戴___了，看不清黑板上的字。", pinyin: "Wǒ wàng dài ___ le, kànbuqīng hēibǎn shàng de zì.",
      translation: "Tôi quên đeo kính mắt rồi, nhìn không rõ chữ trên bảng đen.",
      options: ["眼镜", "眼睛", "手表", "衣服"], answer: "眼镜",
      explanation: "Đeo kính dùng động từ 戴 (dài) + 眼镜 (yǎnjìng - mắt kính, có bộ 钅); còn 眼睛 (yǎnjing) là đôi mắt."
    },
    {
      id: "c3_11", level: "HSK3", grammar: "Cấu trúc 一边…一边…",
      sentence: "他喜欢___听音乐，一边复习生词。", pinyin: "Tā xǐhuan ___ tīng yīnyuè, yìbiān fùxí shēngcí.",
      translation: "Anh ấy thích vừa nghe nhạc vừa ôn tập từ mới.",
      options: ["一边", "因为", "虽然", "如果"], answer: "一边",
      explanation: "Cấu trúc 一边 + Động từ 1，一边 + Động từ 2 diễn tả hai hành động diễn ra song song cùng lúc ('vừa... vừa...')."
    }
  ];

  // 7. BÀI TẬP SẮP XẾP CÂU (SENTENCE SCRAMBLE HSK 1–3)
  const SCRAMBLE_EXERCISES = [
    // HSK 1
    {
      id: "s1_01", level: "HSK1", grammar: "Chào hỏi & Giới thiệu",
      tokens: ["我", "是", "越南", "学生", "。"],
      answer: "我是越南学生。",
      pinyin: "Wǒ shì Yuènán xuésheng.",
      translation: "Tôi là sinh viên Việt Nam.",
      explanation: "Trật tự câu cơ bản: Chủ ngữ (我) + 是 + Định ngữ (越南) + Danh từ (学生)."
    },
    {
      id: "s1_02", level: "HSK1", grammar: "Trạng ngữ địa điểm 在",
      tokens: ["我", "在", "学校", "学习", "汉语", "。"],
      answer: "我在学校学习汉语。",
      pinyin: "Wǒ zài xuéxiào xuéxí Hànyǔ.",
      translation: "Tôi học tiếng Hán ở trường học.",
      explanation: "Khác với tiếng Việt ('học ở trường'), tiếng Trung đặt '在 + địa điểm' TRƯỚC động từ: 在学校学习."
    },
    {
      id: "s1_03", level: "HSK1", grammar: "Thời gian trong câu",
      tokens: ["明天", "下午", "我", "去", "买", "水果", "。"],
      answer: "明天下午我去买水果。",
      pinyin: "Míngtiān xiàwǔ wǒ qù mǎi shuǐguǒ.",
      translation: "Chiều mai tôi đi mua trái cây.",
      explanation: "Thời gian xếp từ lớn đến nhỏ (明天 -> 下午), đứng đầu câu hoặc ngay sau chủ ngữ."
    },
    {
      id: "s1_04", level: "HSK1", grammar: "Cụm động từ thích",
      tokens: ["妈妈", "很", "喜欢", "喝", "中国茶", "。"],
      answer: "妈妈很喜欢喝中国茶。",
      pinyin: "Māma hěn xǐhuan hē Zhōngguó chá.",
      translation: "Mẹ rất thích uống trà Trung Quốc.",
      explanation: "Chủ ngữ + 很喜欢 + Động từ + Tân ngữ."
    },
    {
      id: "s1_05", level: "HSK1", grammar: "Hỏi giá tiền",
      tokens: ["这本", "汉语书", "多少", "钱", "？"],
      answer: "这本汉语书多少钱？",
      pinyin: "Zhè běn Hànyǔ shū duōshao qián?",
      translation: "Quyển sách tiếng Hán này bao nhiêu tiền?",
      explanation: "Đại từ chỉ thị + Lượng từ + Danh từ (这本汉语书) + 多少钱?"
    },
    {
      id: "s1_06", level: "HSK1", grammar: "Câu với 给...打电话",
      tokens: ["我", "正在", "给", "朋友", "打电话", "。"],
      answer: "我正在给朋友打电话。",
      pinyin: "Wǒ zhèngzài gěi péngyou dǎ diànhuà.",
      translation: "Tôi đang gọi điện thoại cho bạn.",
      explanation: "Cụm giới từ '给 + đối tượng' luôn đặt TRƯỚC động từ 打电话."
    },

    // HSK 2
    {
      id: "s2_01", level: "HSK2", grammar: "Câu so sánh 比",
      tokens: ["今天", "比", "昨天", "冷", "得多", "。"],
      answer: "今天比昨天冷得多。",
      pinyin: "Jīntiān bǐ zuótiān lěng de duō.",
      translation: "Hôm nay lạnh hơn hôm qua rất nhiều.",
      explanation: "Công thức so sánh hơn mức độ nhiều: A + 比 + B + Tính từ + 得多."
    },
    {
      id: "s2_02", level: "HSK2", grammar: "Quan hệ nhân quả",
      tokens: ["因为", "下雨", "，", "所以", "我", "没去", "公园", "。"],
      answer: "因为下雨，所以我没去公园。",
      pinyin: "Yīnwèi xiàyǔ, suǒyǐ wǒ méi qù gōngyuán.",
      translation: "Vì trời mưa nên tôi không đi công viên.",
      explanation: "Vế nguyên nhân đứng trước (因为下雨), vế kết quả theo sau (所以我没去公园)."
    },
    {
      id: "s2_03", level: "HSK2", grammar: "Kinh nghiệm với 过",
      tokens: ["我", "以前", "去过", "两次", "北京", "。"],
      answer: "我以前去过两次北京。",
      pinyin: "Wǒ yǐqián qùguo liǎng cì Běijīng.",
      translation: "Trước đây tôi đã từng đi Bắc Kinh hai lần.",
      explanation: "Bổ ngữ động lượng (两次) đứng giữa động từ (去过) và tên địa danh (北京)."
    },
    {
      id: "s2_04", level: "HSK2", grammar: "Khoảng cách với 离",
      tokens: ["机场", "离", "市中心", "很远", "。"],
      answer: "机场离市中心很远。",
      pinyin: "Jīchǎng lí shìzhōngxīn hěn yuǎn.",
      translation: "Sân bay cách trung tâm thành phố rất xa.",
      explanation: "Địa điểm A + 离 + Địa điểm B + 很远/很近."
    },
    {
      id: "s2_05", level: "HSK2", grammar: "Cặp 虽然…但是…",
      tokens: ["虽然", "汉字", "很难", "，", "但是", "很", "有意思", "。"],
      answer: "虽然汉字很难，但是很有意思。",
      pinyin: "Suīrán Hànzì hěn nán, dànshì hěn yǒu yìsi.",
      translation: "Tuy chữ Hán rất khó, nhưng rất thú vị.",
      explanation: "Cấu trúc nhượng bộ kinh điển HSK 2: 虽然…，但是…"
    },
    {
      id: "s2_06", level: "HSK2", grammar: "Phương tiện đi lại",
      tokens: ["我", "每天", "坐", "公共汽车", "去", "公司", "。"],
      answer: "我每天坐公共汽车去公司。",
      pinyin: "Wǒ měitiān zuò gōnggòng qìchē qù gōngsī.",
      translation: "Mỗi ngày tôi đều đi xe buýt đến công ty.",
      explanation: "Câu liên động: hành động phương tiện (坐公共汽车) đứng trước mục đích (去公司)."
    },

    // HSK 3
    {
      id: "s3_01", level: "HSK3", grammar: "Câu chữ 把",
      tokens: ["请", "把", "这杯", "咖啡", "放在", "桌子上", "。"],
      answer: "请把这杯咖啡放在桌子上。",
      pinyin: "Qǐng bǎ zhè bēi kāfēi fàngzài zhuōzi shàng.",
      translation: "Làm ơn đặt ly cà phê này lên trên bàn.",
      explanation: "Câu chữ 把 di chuyển vị trí: 把 + Tân ngữ + Động từ + 在 + Vị trí."
    },
    {
      id: "s3_02", level: "HSK3", grammar: "Câu bị động 被",
      tokens: ["桌子上的", "蛋糕", "被", "小猫", "吃掉了", "。"],
      answer: "桌子上的蛋糕被小猫吃掉了。",
      pinyin: "Zhuōzi shàng de dàngāo bèi xiǎo māo chīdiào le.",
      translation: "Chiếc bánh kem trên bàn bị chú mèo nhỏ ăn mất rồi.",
      explanation: "Bị động: Tân ngữ bị tác động + 被 + Chủ thể gây ra + Động từ + kết quả (吃掉了)."
    },
    {
      id: "s3_03", level: "HSK3", grammar: "Cấu trúc 除了…以外",
      tokens: ["除了", "汉语", "以外", "，", "我", "还会", "说", "英语", "。"],
      answer: "除了汉语以外，我还会说英语。",
      pinyin: "Chúle Hànyǔ yǐwài, wǒ hái huì shuō Yīngyǔ.",
      translation: "Ngoài tiếng Hán ra, tôi còn biết nói tiếng Anh.",
      explanation: "除了…以外 đi với 还/也 mang nghĩa bổ sung thêm (không chỉ A mà còn B)."
    },
    {
      id: "s3_04", level: "HSK3", grammar: "Cấu trúc 越…越…",
      tokens: ["雨", "越下", "越大", "，", "我们", "打车", "回去吧", "。"],
      answer: "雨越下越大，我们打车回去吧。",
      pinyin: "Yǔ yuè xià yuè dà, wǒmen dǎchē huíqù ba.",
      translation: "Mưa càng rơi càng to, chúng ta bắt taxi về nhé.",
      explanation: "越下越大 = càng rơi càng to."
    },
    {
      id: "s3_05", level: "HSK3", grammar: "Cấu trúc 对…感兴趣",
      tokens: ["我", "对", "中国", "传统文化", "很", "感兴趣", "。"],
      answer: "我对中国传统文化很感兴趣。",
      pinyin: "Wǒ duì Zhōngguó chuántǒng wénhuà hěn gǎn xìngqù.",
      translation: "Tôi rất hứng thú với văn hóa truyền thống Trung Quốc.",
      explanation: "A + 对 + B + (很/非常) 感兴趣."
    },
    {
      id: "s3_06", level: "HSK3", grammar: "Câu điều kiện 如果…就…",
      tokens: ["如果", "明天", "不下雨", "，", "我们", "就去", "爬山", "。"],
      answer: "如果明天不下雨，我们就去爬山。",
      pinyin: "Rúguǒ míngtiān bú xiàyǔ, wǒmen jiù qù páshān.",
      translation: "Nếu ngày mai không mưa, chúng ta sẽ đi leo núi.",
      explanation: "Vế giả thiết mở đầu bằng 如果, vế kết quả dùng phó từ 就 ngay trước động từ."
    }
  ];

  // 8. BÀI TẬP ĐỌC HIỂU (READING COMPREHENSION HSK 1–3)
  const READING_PASSAGES = [
    {
      id: "r1_01", level: "HSK1", title: "Giới thiệu bản thân · 自我介绍",
      sentences: [
        { zh: "大家好！我叫小明，今年二十岁。", py: "Dàjiā hǎo! Wǒ jiào Xiǎomíng, jīnnián èrshí suì.", vi: "Chào mọi người! Tôi tên là Tiểu Minh, năm nay 20 tuổi." },
        { zh: "我是越南人，现在在河内大学学习汉语。", py: "Wǒ shì Yuènánrén, xiànzài zài Hénèi Dàxué xuéxí Hànyǔ.", vi: "Tôi là người Việt Nam, hiện đang học tiếng Hán ở Đại học Hà Nội." },
        { zh: "我每天早上七点起床，八点去学校上课。", py: "Wǒ měitiān zǎoshang qī diǎn qǐchuáng, bā diǎn qù xuéxiào shàngkè.", vi: "Mỗi sáng tôi dậy lúc 7 giờ, 8 giờ đi đến trường lên lớp." },
        { zh: "我非常喜欢听中文歌和看中国电影。", py: "Wǒ fēicháng xǐhuan tīng Zhōngwén gē hé kàn Zhōngguó diànyǐng.", vi: "Tôi vô cùng thích nghe nhạc tiếng Trung và xem phim Trung Quốc." }
      ],
      questions: [
        {
          q: "小明今年多大了？ (Tiểu Minh năm nay bao nhiêu tuổi?)",
          options: ["18岁", "20岁", "22岁", "25岁"],
          answer: "20岁",
          explanation: "Câu đầu tiên nêu rõ: '今年二十岁' (năm nay 20 tuổi)."
        },
        {
          q: "小明每天几点去学校？ (Mỗi ngày Tiểu Minh mấy giờ đi học?)",
          options: ["六点", "七点", "八点", "九点"],
          answer: "八点",
          explanation: "7 giờ dậy (七点起床), 8 giờ đi đến trường lên lớp (八点去学校上课)."
        },
        {
          q: "小明喜欢做什么？ (Tiểu Minh thích làm gì?)",
          options: ["打篮球和游泳", "听中文歌和看中国电影", "做饭和买衣服", "去医院工作"],
          answer: "听中文歌和看中国电影",
          explanation: "Câu cuối: '我非常喜欢听中文歌和看中国电影'."
        }
      ]
    },
    {
      id: "r1_02", level: "HSK1", title: "Cuối tuần đi mua sắm · 周末买东西",
      sentences: [
        { zh: "今天是星期六，天气很好，不冷也不热。", py: "Jīntiān shì xīngqīliù, tiānqì hěn hǎo, bù lěng yě bú rè.", vi: "Hôm nay là thứ Bảy, thời tiết rất đẹp, không lạnh cũng không nóng." },
        { zh: "上午我和好朋友小兰一起去商店买水果。", py: "Shàngwǔ wǒ hé hǎo péngyou Xiǎolán yìqǐ qù shāngdiàn mǎi shuǐguǒ.", vi: "Buổi sáng tôi và bạn thân Tiểu Lan cùng đi cửa hàng mua trái cây." },
        { zh: "我们买了五个苹果和一些香蕉，一共花了三十块钱。", py: "Wǒmen mǎi le wǔ gè píngguǒ hé yìxiē xiāngjiāo, yígòng huā le sānshí kuài qián.", vi: "Chúng tôi mua 5 quả táo và ít chuối, tổng cộng hết 30 tệ." },
        { zh: "中午我们在商店旁边的饭馆吃了米饭和炒菜。", py: "Zhōngwǔ wǒmen zài shāngdiàn pángbiān de fànguǎn chī le mǐfàn hé chǎocài.", vi: "Buổi trưa chúng tôi ăn cơm và món xào ở quán ăn cạnh cửa hàng." }
      ],
      questions: [
        {
          q: "今天的天气怎么样？ (Thời tiết hôm nay thế nào?)",
          options: ["很冷", "很热", "在下雨", "不冷也不热，很好"],
          answer: "不冷也不热，很好",
          explanation: "Đoạn văn nói: '天气很好，不冷也不热'."
        },
        {
          q: "他们买水果花了多少钱？ (Họ mua trái cây hết bao nhiêu tiền?)",
          options: ["十五块钱", "二十块钱", "三十块钱", "五十块钱"],
          answer: "三十块钱",
          explanation: "Câu thứ 3: '一共花了三十块钱' (tổng cộng hết 30 đồng)."
        }
      ]
    },
    {
      id: "r2_01", level: "HSK2", title: "Kế hoạch du lịch Bắc Kinh · 去北京旅游",
      sentences: [
        { zh: "下个月我要放假了，我准备和家人一起去北京旅游。", py: "Xià gè yuè wǒ yào fàngjià le, wǒ zhǔnbèi hé jiārén yìqǐ qù Běijīng lǚyóu.", vi: "Tháng sau tôi sắp được nghỉ rồi, tôi dự định cùng gia đình đi Bắc Kinh du lịch." },
        { zh: "虽然坐飞机比坐火车贵一点儿，但是快得多，只需要三个小时。", py: "Suīrán zuò fēijī bǐ zuò huǒchē guì yìdiǎnr, dànshì kuài de duō, zhǐ xūyào sān gè xiǎoshí.", vi: "Tuy đi máy bay đắt hơn đi tàu hỏa một chút, nhưng nhanh hơn nhiều, chỉ cần 3 tiếng." },
        { zh: "到了北京，我最想去爬长城，还想尝一尝有名的北京烤鸭。", py: "Dào le Běijīng, wǒ zuì xiǎng qù pá Chángchéng, hái xiǎng cháng yì cháng yǒumíng de Běijīng kǎoyā.", vi: "Đến Bắc Kinh, tôi muốn nhất là đi leo Vạn Lý Trường Thành, còn muốn nếm thử vịt quay Bắc Kinh nổi tiếng." },
        { zh: "我已经开始每天复习常用的旅游汉语了。", py: "Wǒ yǐjīng kāishǐ měitiān fùxí chángyòng de lǚyóu Hànyǔ le.", vi: "Tôi đã bắt đầu mỗi ngày ôn lại tiếng Trung du lịch thông dụng rồi." }
      ],
      questions: [
        {
          q: "他们打算怎么去北京？ (Họ định đi Bắc Kinh bằng gì?)",
          options: ["坐公共汽车", "坐火车", "坐飞机", "骑自行车"],
          answer: "坐飞机",
          explanation: "Đoạn văn nhấn mạnh tuy máy bay đắt hơn tàu nhưng nhanh hơn nhiều (chỉ mất 3 tiếng)."
        },
        {
          q: "作者到北京最想做什么？ (Tác giả đến Bắc Kinh muốn làm gì nhất?)",
          options: ["去公司上班", "爬长城和吃北京烤鸭", "去医院看朋友", "买新电脑"],
          answer: "爬长城和吃北京烤鸭",
          explanation: "Câu 3: '我最想去爬长城，还想尝一尝有名的北京烤鸭'."
        }
      ]
    },
    {
      id: "r3_01", level: "HSK3", title: "Bí quyết học tốt tiếng Trung · 学好汉语的秘诀",
      sentences: [
        { zh: "很多人刚开始学汉语的时候，觉得声调和汉字太难了，很容易放弃。", py: "Hěn duō rén gāng kāishǐ xué Hànyǔ de shíhou, juéde shēngdiào hé Hànzì tài nán le, hěn róngyì fàngqì.", vi: "Rất nhiều người khi mới bắt đầu học tiếng Hán cảm thấy thanh điệu và chữ Hán quá khó nên rất dễ bỏ cuộc." },
        { zh: "其实，只要养成每天练习的好习惯，水平就会慢慢提高。", py: "Qíshí, zhǐyào yǎngchéng měitiān liànxí de hǎo xíguàn, shuǐpíng jiù huì mànmàn tígāo.", vi: "Thực ra, chỉ cần tạo thói quen tốt luyện tập mỗi ngày thì trình độ sẽ dần nâng cao." },
        { zh: "除了上课认真听讲以外，还应该多听录音、多跟朋友用中文聊天。", py: "Chúle shàngkè rènzhēn tīngjiǎng yǐwài, hái yīnggāi duō tīng lùyīn, duō gēn péngyou yòng Zhōngwén liáotiān.", vi: "Ngoài việc lên lớp chăm chú nghe giảng ra, còn nên nghe băng nhiều và trò chuyện tiếng Trung nhiều với bạn bè." },
        { zh: "不要害怕说错，因为每一次改正错误，都能帮助你记得更清楚。", py: "Búyào hàipà shuōcuò, yīnwèi měi yí cì gǎizhèng cuòwù, dōu néng bāngzhù nǐ jìde gèng qīngchu.", vi: "Đừng sợ nói sai, bởi vì mỗi lần sửa lỗi đều có thể giúp bạn nhớ rõ ràng hơn." }
      ],
      questions: [
        {
          q: "为什么很多人刚开始学汉语容易放弃？ (Tại sao nhiều người mới học dễ bỏ cuộc?)",
          options: ["因为没有好老师", "因为觉得声调和汉字太难了", "因为书太贵了", "因为没有时间旅游"],
          answer: "因为觉得声调和汉字太难了",
          explanation: "Câu 1 chỉ rõ nguyên nhân: '觉得声调和汉字太难了'."
        },
        {
          q: "根据短文，说错了应该怎么办？ (Theo đoạn văn, khi nói sai nên nghĩ thế nào?)",
          options: ["不要再说话了", "马上换别的语言", "不要害怕，改正错误能帮自己记得更清楚", "只写字不说话"],
          answer: "不要害怕，改正错误能帮自己记得更清楚",
          explanation: "Câu cuối: '不要害怕说错，因为每一次改正错误，都能帮助你记得更清楚'."
        }
      ]
    }
  ];

  // 9. KHO CHỮ HÁN TẬP VIẾT (ĐÃ CHUẨN HÓA BÚT THUẬN THEO QUY PHẠM QUỐC GIA GB)
  const WRITING_CHARS = [
    { char: "一", pinyin: "yī", level: "HSK0", meaning: "một (1)", strokes: 1, radical: "一", order: "1 nét: 横 (ngang) từ trái sang phải.", example: "一个 (một cái)" },
    { char: "二", pinyin: "èr", level: "HSK0", meaning: "hai (2)", strokes: 2, radical: "二", order: "横 (ngang trên ngắn) → 横 (ngang dưới dài).", example: "二月 (tháng Hai)" },
    { char: "三", pinyin: "sān", level: "HSK0", meaning: "ba (3)", strokes: 3, radical: "一", order: "横 (ngang 1 vừa) → 横 (ngang 2 ngắn) → 横 (ngang 3 dài nhất).", example: "三天 (ba ngày)" },
    { char: "十", pinyin: "shí", level: "HSK0", meaning: "mười (10)", strokes: 2, radical: "十", order: "Quy tắc Ngang trước Sổ sau: 横 (ngang) → 竖 (sổ thẳng).", example: "十点 (10 giờ)" },
    { char: "人", pinyin: "rén", level: "HSK0", meaning: "người", strokes: 2, radical: "人", order: "Quy tắc Phẩy trước Mác sau: 撇 (phẩy) → 捺 (mác).", example: "中国人 (người Trung Quốc)" },
    { char: "大", pinyin: "dà", level: "HSK0", meaning: "to, lớn", strokes: 3, radical: "大", order: "横 (ngang) → 撇 (phẩy) → 捺 (mác).", example: "大学 (đại học)" },
    { char: "小", pinyin: "xiǎo", level: "HSK0", meaning: "nhỏ, bé", strokes: 3, radical: "小", order: "Quy tắc Giữa trước hai bên sau: 竖钩 (sổ móc giữa) → 撇 (phẩy trái) → 点 (chấm phải).", example: "小猫 (mèo con)" },
    { char: "口", pinyin: "kǒu", level: "HSK0", meaning: "miệng", strokes: 3, radical: "口", order: "竖 (sổ trái) → 横折 (ngang gập) → 横 (ngang đáy đóng kín).", example: "人口 (dân số)" },
    { char: "日", pinyin: "rì", level: "HSK0", meaning: "mặt trời, ngày", strokes: 4, radical: "日", order: "竖 → 横折 → 横 (nét ngang bên trong) → 横 (đóng đáy).", example: "生日 (sinh nhật)" },
    { char: "月", pinyin: "yuè", level: "HSK0", meaning: "trăng, tháng", strokes: 4, radical: "月", order: "撇 (phẩy trái) → 横折钩 (ngang gập móc) → 横 → 横.", example: "五月 (tháng Năm)" },
    { char: "山", pinyin: "shān", level: "HSK0", meaning: "núi", strokes: 3, radical: "山", order: "竖 (sổ giữa trước) → 竖折 (sổ gập ngang bên trái) → 竖 (sổ phải).", example: "爬山 (leo núi)" },
    { char: "水", pinyin: "shuǐ", level: "HSK0", meaning: "nước", strokes: 4, radical: "水", order: "竖钩 (sổ móc giữa) → 横撇 (ngang phẩy trái) → 撇 (phẩy phải) → 捺 (mác phải).", example: "水果 (trái cây)" },
    { char: "火", pinyin: "huǒ", level: "HSK0", meaning: "lửa", strokes: 4, radical: "火", order: "点 (chấm trái) → 撇 (phẩy ngắn phải) → 撇 (phẩy dài giữa) → 捺 (mác phải).", example: "火车 (tàu hỏa)" },
    { char: "木", pinyin: "mù", level: "HSK0", meaning: "cây, gỗ", strokes: 4, radical: "木", order: "横 (ngang) → 竖 (sổ giữa) → 撇 (phẩy trái) → 捺 (mác phải).", example: "木头 (gỗ)" },
    { char: "女", pinyin: "nǚ", level: "HSK0", meaning: "nữ, phụ nữ", strokes: 3, radical: "女", order: "撇点 (phẩy chấm) → 撇 (phẩy) → 横 (ngang dài).", example: "女儿 (con gái)" },
    { char: "子", pinyin: "zǐ", level: "HSK0", meaning: "con cái", strokes: 3, radical: "子", order: "横撇 (ngang phẩy) → 弯钩 (cong móc dọc) → 横 (ngang giữa).", example: "孩子 (trẻ em)" },
    { char: "你", pinyin: "nǐ", level: "HSK1", meaning: "bạn, anh, chị", strokes: 7, radical: "亻", order: "Bộ 亻 (撇, 竖) → Phần 尔 (撇, 横钩, 竖钩, 撇, 点).", example: "你好 (xin chào)" },
    { char: "好", pinyin: "hǎo", level: "HSK1", meaning: "tốt, khỏe", strokes: 6, radical: "女", order: "Bộ 女 bên trái (撇点, 撇, 提 — nét ngang hơi hất lên) → Bộ 子 (横撇, 弯钩, 横).", example: "很好 (rất tốt)" },
    { char: "我", pinyin: "wǒ", level: "HSK1", meaning: "tôi, ta", strokes: 7, radical: "戈", order: "撇 (phẩy ngắn đỉnh) → 横 → 竖钩 → 提 (hất) → 斜钩 (nghiêng móc dài) → 撇 → 点.", example: "我们 (chúng tôi)" },
    { char: "中", pinyin: "zhōng", level: "HSK1", meaning: "giữa, Trung Quốc", strokes: 4, radical: "丨", order: "Khung 口 (竖, 横折, 横) → 竖 (nét sổ thẳng xuyên giữa cuối cùng).", example: "中文 (tiếng Trung)" },
    { char: "国", pinyin: "guó", level: "HSK1", meaning: "đất nước", strokes: 8, radical: "囗", order: "Khung 囗 (竖, 横折) → Chữ 玉 bên trong (横, 横, 竖, 横, 点) → 横 (đóng đáy cuối cùng).", example: "中国 (Trung Quốc)" },
    { char: "学", pinyin: "xué", level: "HSK1", meaning: "học", strokes: 8, radical: "子", order: "点 → 点 → 撇 → 点 → 横钩 (mái 冖) → 横撇 → 弯钩 → 横 (chữ 子).", example: "学习 (học tập)" },
    { char: "汉", pinyin: "hàn", level: "HSK1", meaning: "Hán", strokes: 5, radical: "氵", order: "Bộ 氵 (点, 点, 提 — nét thứ 3 hất lên) → Chữ 又 (横撇, 捺).", example: "汉字 (chữ Hán)" },
    { char: "字", pinyin: "zì", level: "HSK1", meaning: "chữ viết", strokes: 6, radical: "子", order: "Mái 宀 (点, 点, 横钩) → Chữ 子 (横撇, 弯钩, 横).", example: "写字 (viết chữ)" },
    { char: "吃", pinyin: "chī", level: "HSK1", meaning: "ăn", strokes: 6, radical: "口", order: "Bộ 口 (竖, 横折, 横) → Phần 乞 (撇, 横, 横折弯钩).", example: "吃饭 (ăn cơm)" },
    { char: "茶", pinyin: "chá", level: "HSK1", meaning: "trà", strokes: 9, radical: "艹", order: "Bộ 艹 (横, 竖, 竖) → 人 (撇, 捺) → Phần dưới (横, 竖钩, 撇, 点).", example: "喝茶 (uống trà)" },
    { char: "爱", pinyin: "ài", level: "HSK1", meaning: "yêu, thích", strokes: 10, radical: "爫", order: "Bộ 爫 (撇, 点, 点, 撇) → Mái 冖 (点, 横钩) → Chữ 友 (横, 撇, 横撇, 捺).", example: "我爱你 (anh yêu em)" },
    { char: "家", pinyin: "jiā", level: "HSK1", meaning: "nhà, gia đình", strokes: 10, radical: "宀", order: "Mái 宀 (点, 点, 横钩) → Chữ 豕 (横, 撇, 弯钩, 撇, 撇, 撇, 捺).", example: "回家 (về nhà)" },
    { char: "书", pinyin: "shū", level: "HSK1", meaning: "sách", strokes: 4, radical: "乙", order: "横折 → 横折钩 → 竖 (sổ xuyên giữa) → 点 (chấm trên phải).", example: "看书 (đọc sách)" },
    { char: "明", pinyin: "míng", level: "HSK1", meaning: "sáng, mai", strokes: 8, radical: "日", order: "Chữ 日 (竖, 横折, 横, 横) → Chữ 月 (撇, 横折钩, 横, 横).", example: "明天 (ngày mai)" },
    { char: "休", pinyin: "xiū", level: "HSK2", meaning: "nghỉ ngơi", strokes: 6, radical: "亻", order: "Bộ 亻 (撇, 竖) → Chữ 木 (横, 竖, 撇, 捺).", example: "休息 (nghỉ ngơi)" },
    { char: "问", pinyin: "wèn", level: "HSK2", meaning: "hỏi", strokes: 6, radical: "门", order: "Bộ 门 (点, 竖, 横折钩) → Chữ 口 (竖, 横折, 横).", example: "问题 (câu hỏi)" },
    { char: "比", pinyin: "bǐ", level: "HSK2", meaning: "so sánh", strokes: 4, radical: "比", order: "横 → 竖提 (sổ hất) → 撇 (phẩy ngắn) → 竖弯钩 (sổ cong móc).", example: "比较 (tương đối)" },
    { char: "贵", pinyin: "guì", level: "HSK2", meaning: "đắt, quý", strokes: 9, radical: "贝", order: "Phần trên (竖, 横折, 横, 竖, 横) → Bộ 贝 (竖, 横折, 撇, 点).", example: "很贵 (rất đắt)" },
    { char: "乐", pinyin: "lè", level: "HSK2", meaning: "vui vẻ", strokes: 5, radical: "丿", order: "撇 (phẩy ngang đỉnh) → 竖折 → 竖钩 → 撇 (phẩy trái) → 点 (chấm phải).", example: "快乐 (vui vẻ)" },
    { char: "因", pinyin: "yīn", level: "HSK2", meaning: "nguyên nhân", strokes: 6, radical: "囗", order: "Khung 囗 (竖, 横折) → Chữ 大 bên trong (横, 撇, 点 — nét cuối thu thành chấm) → 横 (đóng đáy).", example: "因为 (bởi vì)" },
    { char: "心", pinyin: "xīn", level: "HSK2", meaning: "trái tim", strokes: 4, radical: "心", order: "点 (chấm trái) → 卧钩 (nét nằm móc) → 点 (chấm giữa) → 点 (chấm phải).", example: "关心 (quan tâm)" },
    { char: "把", pinyin: "bǎ", level: "HSK3", meaning: "cầm, đem (câu chữ 把)", strokes: 7, radical: "扌", order: "Bộ 扌 (横, 竖钩, 提) → Chữ 巴 (横折, 竖, 横, 竖弯钩).", example: "把手 (tay cầm)" },
    { char: "决", pinyin: "jué", level: "HSK3", meaning: "quyết định", strokes: 6, radical: "冫", order: "Bộ 冫 (点, 提) → Phần 夬 (横折, 横, 撇, 捺).", example: "决定 (quyết định)" },
    { char: "习", pinyin: "xí", level: "HSK3", meaning: "luyện tập, quen", strokes: 3, radical: "乙", order: "横折钩 (ngang gập móc) → 点 (chấm) → 提 (hất lên).", example: "复习 (ôn tập)" }
  ];

  // Cấp bậc học viên theo XP (ký hiệu ấn triện Hán tự chuẩn)
  const RANKS = [
    { minXp: 0, title: "Nhập Môn · 入门", icon: "入" },
    { minXp: 150, title: "Đồng Sinh · 童生", icon: "童" },
    { minXp: 400, title: "Tú Tài · 秀才", icon: "秀" },
    { minXp: 800, title: "Cử Nhân · 举人", icon: "举" },
    { minXp: 1500, title: "Tiến Sĩ · 进士", icon: "进" },
    { minXp: 2600, title: "Trạng Nguyên · 状元", icon: "状" }
  ];

  // Helper tô màu thanh điệu theo Pinyin (luôn dùng font Noto Sans chuẩn dấu thanh)
  function detectTone(syllable) {
    if (/[āēīōūǖ]/.test(syllable)) return 1;
    if (/[áéíóúǘ]/.test(syllable)) return 2;
    if (/[ǎěǐǒǔǚ]/.test(syllable)) return 3;
    if (/[àèìòùǜ]/.test(syllable)) return 4;
    return 5;
  }

  function colorizePinyinHtml(pinyin, enabled) {
    if (!pinyin) return "";
    const safe = String(pinyin)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;");
    if (!enabled) return '<span class="pinyin-text">' + safe + "</span>";
    const colored = safe.replace(/[A-Za-züÜāáǎàēéěèīíǐìōóǒòūúǔùǖǘǚǜ']+/g, function (tok) {
      const t = detectTone(tok.toLowerCase());
      return '<span class="tone-' + t + '">' + tok + "</span>";
    });
    return '<span class="pinyin-text">' + colored + "</span>";
  }

  return {
    TONES,
    PINYIN_INITIALS,
    PINYIN_FINALS,
    TONE_DRILLS,
    RADICALS,
    VOCAB,
    CLOZE_EXERCISES,
    SCRAMBLE_EXERCISES,
    READING_PASSAGES,
    WRITING_CHARS,
    RANKS,
    detectTone,
    colorizePinyinHtml
  };
})();
