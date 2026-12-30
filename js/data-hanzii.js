/* ==========================================================================
   Tiếng Trung San San — Dữ liệu Hán–Việt, Chiết tự (Lục thư), Chuỗi nét bút,
   Bảng Bộ thủ theo số nét & Phân biệt từ dễ nhầm (Học tập chuẩn Hanzii)
   ========================================================================== */

window.HANYU_HANZII = (function () {
  // 1. BẢNG ÂM HÁN–VIỆT CHUẨN CHO TOÀN BỘ TỪ VỰNG HSK 0–3
  const HAN_VIET_MAP = {
    // HSK 0
    "一": "NHẤT", "二": "NHỊ", "三": "TAM", "十": "THẬP",
    "人": "NHÂN", "大": "ĐẠI", "小": "TIỂU", "口": "KHẨU",
    "日": "NHẬT", "月": "NGUYỆT", "水": "THỦY", "火": "HỎA",
    "山": "SƠN", "木": "MỘC", "好": "HẢO", "明": "MINH",
    // HSK 1
    "你好": "NHĨ HẢO", "谢谢": "TẠ TẠ", "不客气": "BẤT KHÁCH KHÍ",
    "对不起": "ĐỐI BẤT KHỞI", "再见": "TÁI KIẾN", "没关系": "MỘT QUAN HỆ",
    "叫": "KHIẾU", "什么": "THẬP MA", "说": "THUYẾT", "读": "ĐỘC",
    "老师": "LÃO SƯ", "学生": "HỌC SINH", "朋友": "BẰNG HỮU",
    "医生": "Y SINH", "爸爸": "BA BA", "妈妈": "MA MA",
    "汉语": "HÁN NGỮ", "学习": "HỌC TẬP", "写": "TẢ",
    "听": "THÍNH", "看": "KHÁN", "吃": "NGẬT", "喝": "HÁT",
    "米饭": "MỄ PHẠN", "水果": "THỦY QUẢ", "茶": "TRÀ",
    "今天": "KIM THIÊN", "明天": "MINH THIÊN", "现在": "HIỆN TẠI",
    "星期": "TINH KỲ", "多少钱": "ĐA THIỂU TIỀN", "买": "MÃI",
    "医院": "Y VIỆN", "天气": "THIÊN KHÍ", "高兴": "CAO HỨNG",
    "喜欢": "HỶ HOAN", "认识": "NHẬN THỨC", "工作": "CÔNG TÁC",
    "睡觉": "THỤY GIÁC", "打电话": "ĐẢ ĐIỆN THOẠI",
    // HSK 2
    "旅游": "LỮ DU", "机场": "CƠ TRƯỜNG", "公共汽车": "CÔNG CỘNG KHÍ XA",
    "准备": "CHUẨN BỊ", "考试": "KHẢO THÍ", "问题": "VẤN ĐỀ",
    "帮助": "BANG TRỢ", "公司": "CÔNG TY", "运动": "VẬN ĐỘNG",
    "生病": "SINH BỆNH", "休息": "HƯU TỨC", "便宜": "TIỆN NGHI",
    "贵": "QUÝ", "快乐": "KHOÁI LẠC", "非常": "PHI THƯỜNG",
    "因为": "NHÂN VI", "所以": "SỞ DĨ", "虽然": "TUY NHIÊN",
    "但是": "ĐÃN THỊ", "比": "TỶ", "已经": "DĨ KINH",
    "告诉": "CÁO TỐ", "希望": "HY VỌNG", "意思": "Ý TỨ",
    "离": "LY", "飞机": "PHI CƠ", "还是": "HOÀN THỊ",
    "身体": "THÂN THỂ", "累": "LỤY",
    // HSK 3
    "决定": "QUYẾT ĐỊNH", "习惯": "TẬP QUÁN", "影响": "ẢNH HƯỞNG",
    "解决": "GIẢI QUYẾT", "关心": "QUAN TÂM", "同意": "ĐỒNG Ý",
    "提高": "ĐỀ CAO", "复习": "PHỤC TẬP", "认真": "NHẬN CHÂN",
    "练习": "LUYỆN TẬP", "环境": "HOÀN CẢNH", "健康": "KIỆN KHANG",
    "文化": "VĂN HÓA", "方便": "PHƯƠNG TIỆN", "清楚": "THANH SỞ",
    "除了": "TRỪ LIỄU", "如果": "NHƯ QUẢ", "必须": "TẤT TU",
    "其实": "KỲ THỰC", "终于": "CHUNG Ư", "担心": "ĐAM TÂM",
    "满意": "MÃN Ý", "难过": "NAN QUÁ", "突然": "ĐỘT NHIÊN",
    "把": "BẢ", "被": "BỊ",
    // Mẫu bộ đề riêng
    "奶茶": "NÃI TRÀ", "少糖": "THIỂU ĐƯỜNG", "去冰": "KHỨ BĂNG",
    "打包": "ĐẢ BAO", "买单": "MÃI ĐƠN"
  };

  // 2. DỮ LIỆU CHIẾT TỰ HÁN TỰ CHI TIẾT (Lục thư, Thành phần, Chuỗi nét bút, Từ ghép)
  const CHAR_DETAILS = {
    "学": {
      hv: "HỌC", pinyin: "xué", traditional: "學", radical: "子 (TỬ)", structure: "Trên – Dưới (⿱)",
      lucThu: "Hội ý", components: ["⺍ (3 nét trên)", "冖 (MỊCH — mái che)", "子 (TỬ — đứa trẻ)"],
      strokeSeq: "丶丶ノ丶フフ丨一",
      meaning: "học, học tập, môn học",
      compounds: ["学习 (học tập)", "学生 (học sinh)", "大学 (đại học)", "学校 (trường học)"],
      mnemonic: "Đứa trẻ (子) ngồi dưới mái nhà (冖) chăm chú tiếp thu kiến thức (⺍) → HỌC."
    },
    "习": {
      hv: "TẬP", pinyin: "xí", traditional: "習", radical: "乙 (ẤT)", structure: "Bao trên phải (⿹)",
      lucThu: "Hội ý (giản thể từ 習)", components: ["𠃌 (một cánh chim)", "丶 (chấm)", "㇀ (hất)"],
      strokeSeq: "フ丶㇀",
      meaning: "luyện tập, ôn tập, thói quen",
      compounds: ["学习 (học tập)", "复习 (ôn tập)", "练习 (luyện tập)", "习惯 (thói quen)"],
      mnemonic: "Chữ phồn thể 習 gồm 羽 (cánh chim) + 白: chim non vỗ cánh luyện bay nhiều lần → TẬP."
    },
    "你": {
      hv: "NHĨ", pinyin: "nǐ", traditional: "你", radical: "亻 (NHÂN)", structure: "Trái – Phải (⿰)",
      lucThu: "Hình thanh", components: ["亻 (NHÂN — người)", "尔 (NHĨ — biểu âm)"],
      strokeSeq: "ノ丨ノフ丨ノ丶",
      meaning: "bạn, anh, chị (ngôi thứ 2)",
      compounds: ["你好 (xin chào)", "你们 (các bạn)", "你的 (của bạn)"],
      mnemonic: "Bên trái là bộ Nhân đứng 亻 (người), bên phải 尔 biểu âm → người đối diện là BẠN."
    },
    "好": {
      hv: "HẢO", pinyin: "hǎo", traditional: "好", radical: "女 (NỮ)", structure: "Trái – Phải (⿰)",
      lucThu: "Hội ý", components: ["女 (NỮ — người mẹ)", "子 (TỬ — con cái)"],
      strokeSeq: "フノ一フ丨一",
      meaning: "tốt, đẹp, khỏe, được",
      compounds: ["你好 (xin chào)", "很好 (rất tốt)", "好吃 (ngon)", "好看 (đẹp)"],
      mnemonic: "Người mẹ (女) ôm đứa con (子) tạo nên cảnh tượng ấm áp, tốt đẹp → HẢO."
    },
    "我": {
      hv: "NGÃ", pinyin: "wǒ", traditional: "我", radical: "戈 (QUA)", structure: "Độc thể / Hợp thể",
      lucThu: "Tượng hình", components: ["手 (biến thể bàn tay)", "戈 (QUA — binh khí)"],
      strokeSeq: "ノ一丨㇀㇂ノ丶",
      meaning: "tôi, ta, mình",
      compounds: ["我们 (chúng tôi)", "我的 (của tôi)", "自我 (bản thân)"],
      mnemonic: "Dáng tay cầm binh khí (戈) bảo vệ bản thân → TÔI (NGÃ)."
    },
    "中": {
      hv: "TRUNG", pinyin: "zhōng", traditional: "中", radical: "丨 (CỔN)", structure: "Độc thể",
      lucThu: "Chỉ sự", components: ["口 (khung vuông)", "丨 (trục chính giữa)"],
      strokeSeq: "丨フ一丨",
      meaning: "ở giữa, Trung Quốc",
      compounds: ["中国 (Trung Quốc)", "中文 (tiếng Trung)", "中午 (buổi trưa)", "中心 (trung tâm)"],
      mnemonic: "Một nét sổ thẳng chia đôi khung vuông 口 đúng chính giữa → TRUNG."
    },
    "国": {
      hv: "QUỐC", pinyin: "guó", traditional: "國", radical: "囗 (VI)", structure: "Bao kín (⿴)",
      lucThu: "Hội ý", components: ["囗 (VI — biên giới)", "玉 (NGỌC — quốc bảo)"],
      strokeSeq: "丨フ一一丨一丶一",
      meaning: "đất nước, quốc gia",
      compounds: ["中国 (Trung Quốc)", "国家 (quốc gia)", "外国 (nước ngoài)"],
      mnemonic: "Bên trong đường biên giới (囗) cất giữ viên ngọc quý của nhà vua (玉) → QUỐC GIA."
    },
    "汉": {
      hv: "HÁN", pinyin: "hàn", traditional: "漢", radical: "氵 (THỦY)", structure: "Trái – Phải (⿰)",
      lucThu: "Hình thanh", components: ["氵 (THỦY — nước/sông)", "又 (HỰU — bàn tay)"],
      strokeSeq: "丶丶㇀フ丶",
      meaning: "Hán (sông Hán, dân tộc Hán, tiếng Hán)",
      compounds: ["汉语 (tiếng Hán)", "汉字 (chữ Hán)", "汉越 (Hán Việt)"],
      mnemonic: "3 chấm thủy (氵) gợi sông Hán Thủy, bên phải chữ 又 giản lược."
    },
    "字": {
      hv: "TỰ", pinyin: "zì", traditional: "字", radical: "子 (TỬ)", structure: "Trên – Dưới (⿱)",
      lucThu: "Hội ý kiêm hình thanh", components: ["宀 (MIÊN — mái nhà)", "子 (TỬ — con trẻ)"],
      strokeSeq: "丶丶フフ丨一",
      meaning: "chữ viết, văn tự",
      compounds: ["汉字 (chữ Hán)", "写字 (viết chữ)", "名字 (tên)", "字典 (từ điển)"],
      mnemonic: "Sinh con (子) nuôi dưỡng dưới mái nhà (宀), nghĩa rộng là chữ viết được sinh sôi nảy nở → TỰ."
    },
    "谢": {
      hv: "TẠ", pinyin: "xiè", traditional: "謝", radical: "讠 (NGÔN)", structure: "Trái – Giữa – Phải (⿲)",
      lucThu: "Hình thanh", components: ["讠 (NGÔN — lời nói)", "身 (THÂN)", "寸 (THỐN — tấc)"],
      strokeSeq: "丶フノ丨フ一一一ノ一丨丶",
      meaning: "cảm ơn, tạ ơn",
      compounds: ["谢谢 (cảm ơn)", "感谢 (cảm tạ)", "多谢 (đa tạ)"],
      mnemonic: "Dùng lời nói (讠) kết hợp cúi mình (身) đúng chừng mực (寸) → CẢM ƠN (TẠ)."
    },
    "吃": {
      hv: "NGẬT", pinyin: "chī", traditional: "吃", radical: "口 (KHẨU)", structure: "Trái – Phải (⿰)",
      lucThu: "Hình thanh", components: ["口 (KHẨU — miệng)", "乞 (KHẤT — biểu âm)"],
      strokeSeq: "丨フ一ノ一フ",
      meaning: "ăn",
      compounds: ["吃饭 (ăn cơm)", "好吃 (ngon)", "吃药 (uống thuốc)"],
      mnemonic: "Có bộ Khẩu 口 (miệng) bên trái — mọi hành động đưa vào miệng."
    },
    "喝": {
      hv: "HÁT", pinyin: "hē", traditional: "喝", radical: "口 (KHẨU)", structure: "Trái – Phải (⿰)",
      lucThu: "Hình thanh", components: ["口 (KHẨU — miệng)", "曷 (HẠT — biểu âm)"],
      strokeSeq: "丨フ一丨フ一一ノフノ丶フ",
      meaning: "uống",
      compounds: ["喝茶 (uống trà)", "喝水 (uống nước)", "喝咖啡 (uống cà phê)"],
      mnemonic: "Uống bằng miệng (口) → 喝 (hē). Phân biệt với 渴 (kě - khát, bộ 氵)."
    },
    "茶": {
      hv: "TRÀ", pinyin: "chá", traditional: "茶", radical: "艹 (THẢO)", structure: "Trên – Giữa – Dưới (⿳)",
      lucThu: "Hình thanh", components: ["艹 (THẢO — lá cây)", "人 (NHÂN — người)", "朩 (MỘC — thân cây)"],
      strokeSeq: "一丨丨ノ丶一丨ノ丶",
      meaning: "trà, chè",
      compounds: ["喝茶 (uống trà)", "奶茶 (trà sữa)", "绿茶 (trà xanh)", "中国茶 (trà Trung Quốc)"],
      mnemonic: "Người (人) hái lá thảo mộc (艹) trên cây (朩) để pha thành TRÀ!"
    },
    "家": {
      hv: "GIA", pinyin: "jiā", traditional: "家", radical: "宀 (MIÊN)", structure: "Trên – Dưới (⿱)",
      lucThu: "Hội ý", components: ["宀 (MIÊN — mái nhà)", "豕 (THỈ — con lợn)"],
      strokeSeq: "丶丶フ一ノフノノノ丶",
      meaning: "nhà, gia đình",
      compounds: ["回家 (về nhà)", "大家 (mọi người)", "家人 (người nhà)", "国家 (quốc gia)"],
      mnemonic: "Người xưa có mái nhà (宀) và nuôi gia súc/lợn (豕) bên dưới là lập thành một GIA ĐÌNH."
    },
    "爱": {
      hv: "ÁI", pinyin: "ài", traditional: "愛", radical: "爫 (TRẢO)", structure: "Trên – Giữa – Dưới (⿳)",
      lucThu: "Hội ý", components: ["爫 (bàn tay)", "冖 (mái che)", "友 (HỮU — bạn bè)"],
      strokeSeq: "ノ丶丶ノ丶フ一ノフ丶",
      meaning: "yêu, yêu thích",
      compounds: ["爱好 (sở thích)", "可爱 (dễ thương)", "我爱你 (anh yêu em)"],
      mnemonic: "Dùng bàn tay (爫) che chở (冖) người bạn thân thiết (友) → YÊU THƯƠNG (ÁI)."
    },
    "明": {
      hv: "MINH", pinyin: "míng", traditional: "明", radical: "日 (NHẬT)", structure: "Trái – Phải (⿰)",
      lucThu: "Hội ý", components: ["日 (NHẬT — mặt trời)", "月 (NGUYỆT — mặt trăng)"],
      strokeSeq: "丨フ一一ノフ一一",
      meaning: "sáng sủa, rõ ràng, ngày mai",
      compounds: ["明天 (ngày mai)", "明白 (hiểu rõ)", "明年 (năm sau)"],
      mnemonic: "Mặt trời (日) và Mặt trăng (月) cùng chiếu sáng → SÁNG (MINH)."
    },
    "休": {
      hv: "HƯU", pinyin: "xiū", traditional: "休", radical: "亻 (NHÂN)", structure: "Trái – Phải (⿰)",
      lucThu: "Hội ý", components: ["亻 (NHÂN — người)", "木 (MỘC — gốc cây)"],
      strokeSeq: "ノ丨一丨ノ丶",
      meaning: "nghỉ ngơi",
      compounds: ["休息 (nghỉ ngơi)", "午休 (nghỉ trưa)", "退休 (nghỉ hưu)"],
      mnemonic: "Người đi đường (亻) dừng lại tựa lưng vào gốc cây mát (木) → NGHỈ NGƠI (HƯU)."
    },
    "问": {
      hv: "VẤN", pinyin: "wèn", traditional: "問", radical: "门 (MÔN)", structure: "Bao trên (⿵)",
      lucThu: "Hội ý kiêm hình thanh", components: ["门 (MÔN — cánh cửa)", "口 (KHẨU — miệng)"],
      strokeSeq: "丶丨フ丨フ一",
      meaning: "hỏi, hỏi thăm",
      compounds: ["问题 (câu hỏi/vấn đề)", "请问 (xin hỏi)", "访问 (thăm hỏi)"],
      mnemonic: "Ghé miệng (口) vào khe cửa (门) để lên tiếng HỎI (VẤN)."
    },
    "把": {
      hv: "BẢ", pinyin: "bǎ", traditional: "把", radical: "扌 (THỦ)", structure: "Trái – Phải (⿰)",
      lucThu: "Hình thanh", components: ["扌 (THỦ — bàn tay)", "巴 (BA — biểu âm)"],
      strokeSeq: "一丨㇀フ丨一フ",
      meaning: "cầm, nắm, đem (giới từ câu chữ 把)",
      compounds: ["一把伞 (một chiếc ô)", "把握 (nắm chắc)", "把手 (tay cầm)"],
      mnemonic: "Bàn tay (扌) nắm lấy vật gì đó → dùng trong câu chữ 把 để xử lý tân ngữ."
    },
    "比": {
      hv: "TỶ", pinyin: "bǐ", traditional: "比", radical: "比 (TỶ)", structure: "Trái – Phải (⿰)",
      lucThu: "Hội ý", components: ["匕 (người quay phải)", "匕 (người quay phải)"],
      strokeSeq: "一㇀ノフ",
      meaning: "so sánh, so với",
      compounds: ["比较 (tương đối)", "比赛 (thi đấu)", "对比 (đối chiếu)"],
      mnemonic: "Hai dáng người đứng sóng đôi cạnh nhau để đọ chiều cao → SO SÁNH (TỶ)."
    },
    "贵": {
      hv: "QUÝ", pinyin: "guì", traditional: "貴", radical: "贝 (BỐI)", structure: "Trên – Dưới (⿱)",
      lucThu: "Hội ý", components: ["中 + 一 (đồ vật nâng lên)", "贝 (BỐI — vỏ sò/tiền bạc)"],
      strokeSeq: "丨フ一丨一丨フノ丶",
      meaning: "đắt, quý giá",
      compounds: ["很贵 (rất đắt)", "贵姓 (quý danh/họ gì)", "宝贵 (quý báu)"],
      mnemonic: "Có bộ Bối 贝 (tiền cổ bằng vỏ sò) ở dưới — liên quan trực tiếp đến giá trị tiền bạc."
    },
    "心": {
      hv: "TÂM", pinyin: "xīn", traditional: "心", radical: "心 (TÂM)", structure: "Độc thể",
      lucThu: "Tượng hình", components: ["心 (trái tim)"],
      strokeSeq: "丶フ丶丶",
      meaning: "trái tim, tấm lòng, tâm trí",
      compounds: ["关心 (quan tâm)", "担心 (lo lắng)", "开心 (vui vẻ)", "小心 (cẩn thận)"],
      mnemonic: "Tượng hình trái tim người với 3 đốm chấm xung quanh."
    },
    "书": {
      hv: "THƯ", pinyin: "shū", traditional: "書", radical: "乙 (ẤT)", structure: "Độc thể",
      lucThu: "Hội ý (giản thể từ 書)", components: ["𠃌 (gập)", "丨 (trục)", "丶 (chấm)"],
      strokeSeq: "フフ丨丶",
      meaning: "sách, thư từ, chữ viết",
      compounds: ["看书 (đọc sách)", "书店 (hiệu sách)", "图书馆 (thư viện)", "书法 (thư pháp)"],
      mnemonic: "Giản thể từ dáng tay cầm bút viết lên sách."
    },
    "人": {
      hv: "NHÂN", pinyin: "rén", traditional: "人", radical: "人 (NHÂN)", structure: "Độc thể",
      lucThu: "Tượng hình", components: ["人 (dáng người bước đi)"],
      strokeSeq: "ノ丶",
      meaning: "người",
      compounds: ["中国人 (người Trung Quốc)", "越南人 (người Việt Nam)", "大人 (người lớn)"],
      mnemonic: "Hai nét phẩy và mác nương tựa vào nhau như dáng người đang bước đi."
    },
    "大": {
      hv: "ĐẠI", pinyin: "dà", traditional: "大", radical: "大 (ĐẠI)", structure: "Độc thể",
      lucThu: "Tượng hình", components: ["人 (người)", "一 (hai tay dang rộng)"],
      strokeSeq: "一ノ丶",
      meaning: "to, lớn",
      compounds: ["大学 (đại học)", "大家 (mọi người)", "很大 (rất to)"],
      mnemonic: "Người (人) dang rộng hai tay hết cỡ để tỏ vẻ to lớn → ĐẠI."
    },
    "小": {
      hv: "TIỂU", pinyin: "xiǎo", traditional: "小", radical: "小 (TIỂU)", structure: "Độc thể",
      lucThu: "Tượng hình / Chỉ sự", components: ["亅 (trục giữa)", "ノ丶 (hai hạt nhỏ)"],
      strokeSeq: "丨ノ丶",
      meaning: "nhỏ, bé",
      compounds: ["小猫 (mèo con)", "小心 (cẩn thận)", "小学 (tiểu học)"],
      mnemonic: "Ba chấm hạt cát nhỏ bé phân tách nhau → TIỂU."
    },
    "水": {
      hv: "THỦY", pinyin: "shuǐ", traditional: "水", radical: "水 (THỦY)", structure: "Độc thể",
      lucThu: "Tượng hình", components: ["水 (dòng suối chảy)"],
      strokeSeq: "丨フノ丶",
      meaning: "nước",
      compounds: ["水果 (trái cây)", "喝水 (uống nước)", "水平 (trình độ)"],
      mnemonic: "Dòng nước chảy ở giữa và bọt sóng bắn hai bên → THỦY."
    },
    "火": {
      hv: "HỎA", pinyin: "huǒ", traditional: "火", radical: "火 (HỎA)", structure: "Độc thể",
      lucThu: "Tượng hình", components: ["火 (ngọn lửa bùng cháy)"],
      strokeSeq: "丶ノノ丶",
      meaning: "lửa",
      compounds: ["火车 (tàu hỏa)", "火锅 (lẩu)", "发火 (nổi giận)"],
      mnemonic: "Ngọn lửa bùng lên cùng tia lửa bắn ra hai bên → HỎA."
    },
    "日": {
      hv: "NHẬT", pinyin: "rì", traditional: "日", radical: "日 (NHẬT)", structure: "Độc thể",
      lucThu: "Tượng hình", components: ["日 (mặt trời)"],
      strokeSeq: "丨フ一一",
      meaning: "mặt trời, ngày",
      compounds: ["生日 (sinh nhật)", "日子 (ngày tháng)", "星期日 (Chủ nhật)"],
      mnemonic: "Vầng mặt trời tròn có một vệt sáng chính giữa → NHẬT."
    },
    "月": {
      hv: "NGUYỆT", pinyin: "yuè", traditional: "月", radical: "月 (NGUYỆT)", structure: "Độc thể",
      lucThu: "Tượng hình", components: ["月 (vầng trăng khuyết)"],
      strokeSeq: "ノフ一一",
      meaning: "mặt trăng, tháng",
      compounds: ["一月 (tháng Một)", "月亮 (mặt trăng)", "下个月 (tháng sau)"],
      mnemonic: "Hình lưỡi liềm của vầng trăng khuyết trên trời đêm → NGUYỆT."
    },
    "木": {
      hv: "MỘC", pinyin: "mù", traditional: "木", radical: "木 (MỘC)", structure: "Độc thể",
      lucThu: "Tượng hình", components: ["木 (cây cối)"],
      strokeSeq: "一丨ノ丶",
      meaning: "cây, gỗ",
      compounds: ["木头 (gỗ)", "树木 (cây cối)", "木耳 (mộc nhĩ)"],
      mnemonic: "Thân cây thẳng đứng, cành ngang trên và rễ tỏa xuống dưới → MỘC."
    },
    "山": {
      hv: "SƠN", pinyin: "shān", traditional: "山", radical: "山 (SƠN)", structure: "Độc thể",
      lucThu: "Tượng hình", components: ["山 (ba đỉnh núi)"],
      strokeSeq: "丨フ丨",
      meaning: "núi",
      compounds: ["爬山 (leo núi)", "山水 (sơn thủy)", "火山 (núi lửa)"],
      mnemonic: "Ba ngọn núi nhấp nhô, đỉnh ở giữa cao nhất → SƠN."
    },
    "口": {
      hv: "KHẨU", pinyin: "kǒu", traditional: "口", radical: "口 (KHẨU)", structure: "Độc thể",
      lucThu: "Tượng hình", components: ["口 (cái miệng)"],
      strokeSeq: "丨フ一",
      meaning: "miệng, nhân khẩu, cửa ngõ",
      compounds: ["人口 (dân số)", "出口 (lối ra)", "口语 (khẩu ngữ)"],
      mnemonic: "Hình vuông tượng trưng cho cái miệng đang mở → KHẨU."
    },
    "因": {
      hv: "NHÂN", pinyin: "yīn", traditional: "因", radical: "囗 (VI)", structure: "Bao kín (⿴)",
      lucThu: "Hội ý", components: ["囗 (tấm chiếu)", "大 (người nằm)"],
      strokeSeq: "丨フ一ノ丶一",
      meaning: "nguyên nhân, bởi vì",
      compounds: ["因为 (bởi vì)", "原因 (nguyên nhân)", "因此 (do đó)"],
      mnemonic: "Chữ 大 nằm trọn bên trong khung 囗 (lưu ý nét cuối của 大 viết thành chấm 点)."
    },
    "决": {
      hv: "QUYẾT", pinyin: "jué", traditional: "決", radical: "冫 (BĂNG)", structure: "Trái – Phải (⿰)",
      lucThu: "Hình thanh", components: ["冫 (BĂNG — 2 chấm)", "夬 (QUÁI — biểu âm)"],
      strokeSeq: "丶㇀フ一ノ丶",
      meaning: "quyết định, dứt khoát",
      compounds: ["决定 (quyết định)", "解决 (giải quyết)", "坚决 (kiên quyết)"],
      mnemonic: "Bên trái 2 chấm băng (冫 — sắc lạnh, dứt khoát), bên phải 夬."
    },
    "乐": {
      hv: "LẠC / NHẠC", pinyin: "lè / yuè", traditional: "樂", radical: "丿 (PHIỆT)", structure: "Độc thể",
      lucThu: "Tượng hình", components: ["乐 (nhạc cụ dây cổ)"],
      strokeSeq: "ノフ丨ノ丶",
      meaning: "vui vẻ (lè) · âm nhạc (yuè)",
      compounds: ["快乐 (vui vẻ)", "音乐 (âm nhạc)", "可乐 (Coca-Cola)"],
      mnemonic: "Đa âm tự quan trọng: 快乐 đọc kuàilè (vui), 音乐 đọc yīnyuè (âm nhạc)."
    }
  };

  // 3. BẢNG PHÂN BIỆT TỪ DỄ NHẦM HSK 1–3 (GIỐNG MỤC "PHÂN BIỆT TỪ" CỦA HANZII)
  const WORD_COMPARISONS = [
    {
      id: "cmp_yidianr",
      level: "HSK3",
      pair: ["一点儿", "有点儿"],
      pinyins: ["yìdiǎnr", "yǒudiǎnr"],
      keywords: ["一点儿", "有点儿", "小", "贵", "大"],
      same: "Cả hai đều mang nghĩa 'một chút, một ít' dùng để chỉ số lượng hoặc mức độ nhẹ.",
      diff: [
        "有点儿 đứng TRƯỚC tính từ (有点儿 + Adj), thường mang sắc thái hơi phàn nàn / không như ý (VD: 有点儿贵 = hơi đắt, 有点儿小 = hơi chật).",
        "一点儿 đứng SAU tính từ (Adj + 一点儿 — thường dùng để so sánh/yêu cầu: 大一点儿 = to hơn chút) hoặc đứng TRƯỚC danh từ (喝一点儿水 = uống chút nước)."
      ],
      examples: [
        { zh: "这双鞋有点儿小，能换大一点儿的吗？", py: "Zhè shuāng xié yǒudiǎnr xiǎo, néng huàn dà yìdiǎnr de ma?", vi: "Đôi giày này hơi nhỏ một chút, có thể đổi đôi to hơn chút không?" }
      ]
    },
    {
      id: "cmp_er_liang",
      level: "HSK2",
      pair: ["二", "两"],
      pinyins: ["èr", "liǎng"],
      keywords: ["二", "两", "年", "点"],
      same: "Đều biểu thị con số 2.",
      diff: [
        "两 (liǎng) dùng TRƯỚC lượng từ và các từ đo thời gian (两个人, 两本书, 两年, 两点钟 = 2 giờ).",
        "二 (èr) dùng khi đếm số (一、二、三), số thứ tự (第二), ngày tháng (二月二日), số điện thoại và hàng chục (二十, 十二)."
      ],
      examples: [
        { zh: "我在北京住了两年了，二月准备回国。", py: "Wǒ zài Běijīng zhù le liǎng nián le, èryuè zhǔnbèi huíguó.", vi: "Tôi sống ở Bắc Kinh 2 năm rồi, tháng Hai dự định về nước." }
      ]
    },
    {
      id: "cmp_de3",
      level: "HSK3",
      pair: ["的", "地", "得"],
      pinyins: ["de", "de", "de"],
      keywords: ["的", "地", "得", "认真", "流利"],
      same: "Cả ba đều đọc thanh nhẹ là 'de' và là trợ từ kết cấu cực kỳ quan trọng.",
      diff: [
        "的 đứng TRƯỚC danh từ (Định ngữ + 的 + Danh từ): 我的书 (sách của tôi), 好看的衣服.",
        "地 đứng TRƯỚC động từ (Tính từ + 地 + Động từ): 认真地学习 (học tập một cách nghiêm túc).",
        "得 đứng SAU động từ (Động từ + 得 + Đánh giá): 说得很流利 (nói rất lưu loát), 写得很好看."
      ],
      examples: [
        { zh: "我的同学都在认真地听课，大家汉语说得非常流利。", py: "Wǒ de tóngxué dōu zài rènzhēn de tīngkè, dàjiā Hànyǔ shuō de fēicháng liúlì.", vi: "Bạn học của tôi đều đang chăm chú nghe giảng, mọi người nói tiếng Hán rất lưu loát." }
      ]
    },
    {
      id: "cmp_haishi_huozhe",
      level: "HSK2",
      pair: ["还是", "或者"],
      pinyins: ["háishi", "huòzhě"],
      keywords: ["还是", "或者", "咖啡", "茶"],
      same: "Đều mang nghĩa 'hay là, hoặc là' để nối hai phương án lựa chọn.",
      diff: [
        "还是 (háishi) dùng trong CÂU HỎI lựa chọn (và không cần thêm 吗 ở cuối câu).",
        "或者 (huòzhě) dùng trong CÂU TRẦN THUẬT (câu kể / đề xuất)."
      ],
      examples: [
        { zh: "你想喝咖啡还是喝茶？— 咖啡或者茶都可以。", py: "Nǐ xiǎng hē kāfēi háishi hē chá? — Kāfēi huòzhě chá dōu kěyǐ.", vi: "Bạn muốn uống cà phê hay trà? — Cà phê hoặc trà đều được." }
      ]
    },
    {
      id: "cmp_bu_mei",
      level: "HSK1",
      pair: ["不", "没 / 没有"],
      pinyins: ["bù", "méi / méiyǒu"],
      keywords: ["不", "没", "没有", "有"],
      same: "Đều là phó từ phủ định ('không / chưa').",
      diff: [
        "不 phủ định ý muốn chủ quan, thói quen hiện tại/tương lai, tính từ và chữ 是 (不是, 不喜欢, 不去, 不贵).",
        "没 / 没有 phủ định động từ 有 (没有时间 — tuyệt đối không nói 不有!) và phủ định hành động ĐÃ XẢY RA trong quá khứ (昨天我没去学校)."
      ],
      examples: [
        { zh: "昨天我没去公园，明天我也不想去。", py: "Zuótiān wǒ méi qù gōngyuán, míngtiān wǒ yě bù xiǎng qù.", vi: "Hôm qua tôi không đi công viên, ngày mai tôi cũng không muốn đi." }
      ]
    },
    {
      id: "cmp_ba_bei",
      level: "HSK3",
      pair: ["把", "被"],
      pinyins: ["bǎ", "bèi"],
      keywords: ["把", "被", "关上", "拿走", "蛋糕"],
      same: "Đều nhấn mạnh kết quả tác động lên một đối tượng cụ thể (động từ phía sau cần có bổ ngữ/thành phần khác).",
      diff: [
        "Câu chữ 把 (chủ động xử lý): Chủ thể hành động + 把 + Tân ngữ + Động từ + Kết quả (请把窗户关上 = Hãy đóng cửa sổ lại).",
        "Câu chữ 被 (bị động): Đối tượng chịu tác động + 被 + (Người gây ra) + Động từ + Kết quả (蛋糕被小猫吃掉了 = Bánh bị mèo ăn mất rồi)."
      ],
      examples: [
        { zh: "我把咖啡放在桌子上，结果被弟弟喝完了。", py: "Wǒ bǎ kāfēi fàngzài zhuōzi shàng, jiéguǒ bèi dìdi hēwán le.", vi: "Tôi đặt ly cà phê lên bàn, kết quả bị em trai uống hết sạch rồi." }
      ]
    },
    {
      id: "cmp_hui_neng_keyi",
      level: "HSK2",
      pair: ["会", "能", "可以"],
      pinyins: ["huì", "néng", "kěyǐ"],
      keywords: ["会", "能", "可以", "学习", "写"],
      same: "Đều là động từ năng nguyện chỉ khả năng hoặc sự cho phép ('biết / có thể').",
      diff: [
        "会 nhấn mạnh KỸ NĂNG học được (我会说汉语, 我会写汉字) hoặc dự đoán tương lai (明天会下雨).",
        "能 nhấn mạnh điều kiện khách quan/năng lực cho phép (今天我生病了，不能去上班).",
        "可以 dùng xin phép lịch sự (请问，我可以坐在这儿吗？)."
      ],
      examples: [
        { zh: "我会开车，但是今天喝了酒，不能开车。", py: "Wǒ huì kāichē, dànshì jīntiān hē le jiǔ, bù néng kāichē.", vi: "Tôi biết lái xe, nhưng hôm nay uống rượu nên không thể lái." }
      ]
    },
    {
      id: "cmp_chule",
      level: "HSK3",
      pair: ["除了…还/也", "除了…都"],
      pinyins: ["chúle…hái/yě", "chúle…dōu"],
      keywords: ["除了", "以外", "还", "都"],
      same: "Đều dùng cấu trúc 除了 + A + (以外).",
      diff: [
        "Đi với 还 / 也 mang nghĩa BỔ SUNG ('Không chỉ A mà còn B'): 除了汉语以外，我还会说英语.",
        "Đi với 都 mang nghĩa LOẠI TRỪ ('Trừ A ra thì tất cả đều...'): 除了星期天以外，我每天都要上班."
      ],
      examples: [
        { zh: "除了星期天以外，我每天都学汉语；除了汉语以外，我还学英语。", py: "Chúle xīngqītiān yǐwài, wǒ měitiān dōu xué Hànyǔ; chúle Hànyǔ yǐwài, wǒ hái xué Yīngyǔ.", vi: "Trừ Chủ nhật ra ngày nào tôi cũng học tiếng Hán; ngoài tiếng Hán tôi còn học tiếng Anh." }
      ]
    }
  ];

  // 4. BẢNG BỘ THỦ TRA CỨU PHÂN THEO SỐ NÉT (KIỂU HANZII)
  const RADICAL_GROUPS = [
    { strokes: 1, items: ["一", "丨", "丿", "乙"] },
    { strokes: 2, items: ["人", "亻", "冫", "讠", "十", "厂", "又", "力"] },
    { strokes: 3, items: ["口", "囗", "土", "大", "女", "子", "宀", "小", "山", "氵", "扌", "艹", "辶", "门", "马", "饣", "忄"] },
    { strokes: 4, items: ["心", "手", "日", "月", "木", "水", "火", "比", "贝", "王", "见", "车"] },
    { strokes: 5, items: ["目", "石", "禾", "立", "钅", "白", "田"] },
    { strokes: 6, items: ["竹", "米", "糸", "肉", "自", "衣"] },
    { strokes: 7, items: ["言", "足", "身", "走"] },
    { strokes: 8, items: ["金", "雨", "食", "青"] }
  ];

  function getHanViet(hanzi) {
    if (!hanzi) return "";
    if (HAN_VIET_MAP[hanzi]) return HAN_VIET_MAP[hanzi];
    // Tự ghép từng chữ nếu có trong CHAR_DETAILS
    const chars = Array.from(hanzi);
    const parts = chars.map((ch) => (CHAR_DETAILS[ch] && CHAR_DETAILS[ch].hv) || HAN_VIET_MAP[ch] || "");
    if (parts.every(Boolean)) return parts.join(" ");
    return "";
  }

  function getCharDetail(ch) {
    if (CHAR_DETAILS[ch]) return CHAR_DETAILS[ch];
    const wc = window.HANYU_DATA.WRITING_CHARS.find((c) => c.char === ch);
    return {
      hv: HAN_VIET_MAP[ch] || "",
      pinyin: wc ? wc.pinyin : "",
      traditional: ch,
      radical: wc && wc.radical ? wc.radical : "Đang cập nhật",
      structure: "Chữ Hán giản thể",
      lucThu: "Chữ thông dụng",
      components: wc && wc.radical ? [`Bộ ${wc.radical}`] : [],
      strokeSeq: "",
      meaning: wc ? wc.meaning : "Chữ Hán giản thể",
      compounds: wc && wc.example ? [wc.example] : [],
      mnemonic: wc ? wc.order : "Bấm xem minh họa từng nét chuẩn bên trái để ghi nhớ bút thuận."
    };
  }

  return {
    HAN_VIET_MAP,
    CHAR_DETAILS,
    WORD_COMPARISONS,
    RADICAL_GROUPS,
    getHanViet,
    getCharDetail
  };
})();
