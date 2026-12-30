/* ==========================================================================
   Tiếng Trung San San — Dữ liệu Nâng cao (Học tập từ HelloChinese, SuperChinese,
   Du Chinese, Pleco, Skritter, Hack Chinese & AllSet Learning Grammar Wiki)
   Bao gồm: 18 Lượng từ cốt lõi, 12 Nhóm chữ gần giống, Câu luyện nói/Shadowing,
   Lỗi ngữ pháp thường gặp & Bộ tách từ thông minh (Tap-to-Lookup).
   ========================================================================== */

window.HANYU_EXTRAS = (function () {
  // 1. 18 LƯỢNG TỪ CỐT LÕI HSK 1–3 (MEASURE WORDS — 量词)
  const MEASURE_WORDS = [
    { mw: "个", pinyin: "gè", hv: "CÁ", level: "HSK1", usage: "Lượng từ đa năng nhất: người, trái cây, vấn đề, thời gian...", example: "一个苹果", exVi: "một quả táo", question: "一___朋友", answer: "个", options: ["个", "本", "杯", "件"] },
    { mw: "本", pinyin: "běn", hv: "BẢN", level: "HSK1", usage: "Sách vở, từ điển, tạp chí, sổ tay (có đóng gáy)", example: "三本书", exVi: "ba quyển sách", question: "两___汉语词典", answer: "本", options: ["本", "张", "杯", "口"] },
    { mw: "杯", pinyin: "bēi", hv: "BÔI", level: "HSK1", usage: "Đồ uống đựng trong cốc / ly (nước, trà, cà phê, sữa)", example: "一杯茶", exVi: "một cốc trà", question: "一___冰咖啡", answer: "杯", options: ["杯", "本", "条", "辆"] },
    { mw: "口", pinyin: "kǒu", hv: "KHẨU", level: "HSK1", usage: "Đếm số thành viên gia đình (nhân khẩu) hoặc ngụm nước", example: "四口人", exVi: "bốn người trong nhà", question: "你家有几___人？", answer: "口", options: ["口", "件", "张", "双"] },
    { mw: "块", pinyin: "kuài", hv: "KHỐI", level: "HSK1", usage: "Đơn vị tiền (tệ/đồng văn nói), miếng bánh, cục xà phòng", example: "五块钱", exVi: "năm tệ", question: "这支笔十___钱。", answer: "块", options: ["块", "本", "只", "位"] },
    { mw: "岁", pinyin: "suì", hv: "TUẾ", level: "HSK1", usage: "Tuổi (dùng trực tiếp sau số, không cần 个)", example: "二十岁", exVi: "20 tuổi", question: "我弟弟今年八___。", answer: "岁", options: ["岁", "口", "位", "次"] },
    { mw: "件", pinyin: "jiàn", hv: "KIỆN", level: "HSK2", usage: "Áo (áo sơ mi, áo khoác), hành lý, sự việc", example: "一件衣服", exVi: "một chiếc áo", question: "这___白色衬衫很好看。", answer: "件", options: ["件", "条", "本", "杯"] },
    { mw: "条", pinyin: "tiáo", hv: "ĐIỀU", level: "HSK2", usage: "Vật dài/mềm/dẹt: quần, váy, con cá, con đường, tin nhắn", example: "一条裤子", exVi: "một chiếc quần", question: "她买了一___蓝色的裙子。", answer: "条", options: ["条", "件", "张", "双"] },
    { mw: "双", pinyin: "shuāng", hv: "SONG", level: "HSK2", usage: "Đồ đi theo đôi: giày, tất, đũa, tay, mắt", example: "一双鞋", exVi: "một đôi giày", question: "这___运动鞋有点儿小。", answer: "双", options: ["双", "件", "张", "本"] },
    { mw: "张", pinyin: "zhāng", hv: "TRƯƠNG", level: "HSK2", usage: "Vật có bề mặt phẳng: bàn, giường, giấy, vé, ảnh, miệng", example: "一张桌子", exVi: "một cái bàn", question: "请给我两___电影票。", answer: "张", options: ["张", "本", "把", "只"] },
    { mw: "只", pinyin: "zhī", hv: "CHÍCH", level: "HSK2", usage: "Động vật nhỏ (mèo, chó, chim) hoặc 1 chiếc trong đôi", example: "一只小猫", exVi: "một chú mèo con", question: "我家养了一___可爱的小狗。", answer: "只", options: ["只", "本", "辆", "座"] },
    { mw: "辆", pinyin: "liàng", hv: "LƯỢNG", level: "HSK2", usage: "Xe cộ có bánh: ô tô, xe buýt, xe đạp, xe máy", example: "一辆公共汽车", exVi: "một chiếc xe buýt", question: "爸爸买了一___新车。", answer: "辆", options: ["辆", "件", "条", "把"] },
    { mw: "位", pinyin: "wèi", hv: "VỊ", level: "HSK2", usage: "Lượng từ lịch sự chỉ người (thầy cô, khách hàng, quý vị)", example: "一位老师", exVi: "một vị giáo viên", question: "那___先生是我们公司的经理。", answer: "位", options: ["位", "条", "只", "辆"] },
    { mw: "次", pinyin: "cì", hv: "THỨ", level: "HSK2", usage: "Số lần hành động xảy ra", example: "去过两次北京", exVi: "đi Bắc Kinh hai lần", question: "我已经去过两___上海了。", answer: "次", options: ["次", "本", "张", "口"] },
    { mw: "把", pinyin: "bǎ", hv: "BẢ", level: "HSK3", usage: "Vật có tay cầm: ô/dù, ghế, dao, kéo, chìa khóa", example: "一把伞", exVi: "một chiếc ô", question: "下雨了，快拿一___雨伞。", answer: "把", options: ["把", "张", "件", "辆"] },
    { mw: "瓶", pinyin: "píng", hv: "BÌNH", level: "HSK3", usage: "Chai / lọ (nước khoáng, bia, nước hoa, sữa)", example: "一瓶水", exVi: "một chai nước", question: "请帮我买两___矿泉水。", answer: "瓶", options: ["瓶", "把", "双", "座"] },
    { mw: "间", pinyin: "jiān", hv: "GIAN", level: "HSK3", usage: "Phòng ốc (phòng ngủ, phòng học, căn hộ)", example: "一间教室", exVi: "một phòng học", question: "这个酒店有三___空房间。", answer: "间", options: ["间", "位", "瓶", "次"] },
    { mw: "座", pinyin: "zuò", hv: "TỌA", level: "HSK3", usage: "Công trình lớn, núi, cầu, thành phố cố định", example: "一座山", exVi: "một ngọn núi", question: "这___山很高，风景非常美。", answer: "座", options: ["座", "把", "条", "双"] }
  ];

  // 2. 12 NHÓM CHỮ HÁN GẦN GIỐNG DỄ NHẦM (SIMILAR-LOOKING HANZI)
  const SIMILAR_HANZI = [
    {
      id: "sim_mai",
      level: "HSK1",
      chars: [
        { char: "买", pinyin: "mǎi", hv: "MÃI", meaning: "mua", diff: "KHÔNG có nét chữ 十 trên đầu." },
        { char: "卖", pinyin: "mài", hv: "MẠI", meaning: "bán", diff: "Có chữ 十 (thêm 10 đồng để bán!) trên đầu." }
      ],
      tip: "Đi mua (买) thì bỏ ít nét; bán (卖) thì cộng thêm chữ 十 lên đầu!",
      quizPrompt: "Chữ nào có nghĩa là “BÁN” (mài)?",
      answer: "卖",
      options: ["买", "卖", "实", "头"]
    },
    {
      id: "sim_he_ke",
      level: "HSK1",
      chars: [
        { char: "喝", pinyin: "hē", hv: "HÁT", meaning: "uống", diff: "Bên trái bộ 口 (miệng — hành động uống)." },
        { char: "渴", pinyin: "kě", hv: "KHÁT", meaning: "khát nước", diff: "Bên trái bộ 氵 (3 chấm thủy — thiếu nước)." }
      ],
      tip: "Uống bằng miệng (口) là 喝; khát vì cần nước (氵) là 渴!",
      quizPrompt: "Chữ nào có nghĩa là “KHÁT NƯỚC” (kě)?",
      answer: "渴",
      options: ["喝", "渴", "唱", "洗"]
    },
    {
      id: "sim_ri_mu",
      level: "HSK0",
      chars: [
        { char: "日", pinyin: "rì", hv: "NHẬT", meaning: "mặt trời, ngày", diff: "Chỉ có 1 nét ngang ở giữa (4 nét)." },
        { char: "目", pinyin: "mù", hv: "MỤC", meaning: "con mắt", diff: "Có 2 nét ngang bên trong (5 nét)." },
        { char: "白", pinyin: "bái", hv: "BẠCH", meaning: "màu trắng", diff: "Trên 日 có thêm nét phẩy ngắn ノ ở đỉnh." }
      ],
      tip: "Mắt (目) có 2 mí nên 2 nét ngang; mặt trời (日) có 1 nét ngang!",
      quizPrompt: "Chữ nào có nghĩa là “CON MẮT” (mù)?",
      answer: "目",
      options: ["日", "目", "白", "自"]
    },
    {
      id: "sim_ren_ru_ba",
      level: "HSK0",
      chars: [
        { char: "人", pinyin: "rén", hv: "NHÂN", meaning: "người", diff: "Nét phẩy ノ dài hơn và nằm ở đỉnh." },
        { char: "入", pinyin: "rù", hv: "NHẬP", meaning: "vào (lối vào)", diff: "Nét mác 丶 dài hơn và phủ lên trên." },
        { char: "八", pinyin: "bā", hv: "BÁT", meaning: "số tám (8)", diff: "Hai nét tách rời nhau ở đỉnh." }
      ],
      tip: "Đi vào (入) đội mũ nghiêng phải; Người (人) tựa phẩy vào mác; Tám (八) mở rộng không chạm.",
      quizPrompt: "Chữ nào có nghĩa là “VÀO” (rù — 入口 lối vào)?",
      answer: "入",
      options: ["人", "入", "八", "个"]
    },
    {
      id: "sim_da_tai_tian",
      level: "HSK0",
      chars: [
        { char: "大", pinyin: "dà", hv: "ĐẠI", meaning: "to, lớn", diff: "Chữ cơ bản 3 nét (横, 撇, 捺)." },
        { char: "太", pinyin: "tài", hv: "THÁI", meaning: "quá, rất", diff: "Thêm 1 nét chấm 丶 ở dưới chữ 大." },
        { char: "天", pinyin: "tiān", hv: "THIÊN", meaning: "trời, ngày", diff: "Thêm 1 nét ngang 一 lên trên đỉnh chữ 大." }
      ],
      tip: "Lớn (大) thêm ngang trên đầu là Trời (天); thêm chấm dưới bụng là Quá (太).",
      quizPrompt: "Chữ nào có nghĩa là “TRỜI / NGÀY” (tiān)?",
      answer: "天",
      options: ["大", "太", "天", "夫"]
    },
    {
      id: "sim_wu_niu",
      level: "HSK1",
      chars: [
        { char: "午", pinyin: "wǔ", hv: "NGỌ", meaning: "buổi trưa", diff: "Nét sổ 丨 KHÔNG nhô lên khỏi ngang trên." },
        { char: "牛", pinyin: "niú", hv: "NGƯU", meaning: "con bò", diff: "Nét sổ 丨 NHÔ CAO lên khỏi ngang trên (như sừng bò!)." }
      ],
      tip: "Con bò (牛) phải có sừng nhô lên; Buổi trưa (午) mặt phẳng không nhô!",
      quizPrompt: "Chữ nào dùng trong 中午 (buổi trưa — wǔ)?",
      answer: "午",
      options: ["午", "牛", "年", "千"]
    },
    {
      id: "sim_qing_series",
      level: "HSK2",
      chars: [
        { char: "请", pinyin: "qǐng", hv: "THỈNH", meaning: "mời, xin", diff: "Bộ 讠 (ngôn — lời nói)." },
        { char: "清", pinyin: "qīng", hv: "THANH", meaning: "trong, rõ (清楚)", diff: "Bộ 氵 (nước — nước trong)." },
        { char: "情", pinyin: "qíng", hv: "TÌNH", meaning: "tình cảm, sự việc", diff: "Bộ 忄 (tâm — cảm xúc)." },
        { char: "晴", pinyin: "qíng", hv: "TÌNH", meaning: "trời nắng", diff: "Bộ 日 (mặt trời — nắng đẹp)." }
      ],
      tip: "Cùng phần âm 青 (qīng): đổi bộ thủ bên trái sẽ ra nghĩa hoàn toàn khác!",
      quizPrompt: "Chữ nào dùng trong 晴天 (trời nắng đẹp)?",
      answer: "晴",
      options: ["请", "清", "情", "晴"]
    },
    {
      id: "sim_wen_jian",
      level: "HSK2",
      chars: [
        { char: "问", pinyin: "wèn", hv: "VẤN", meaning: "hỏi", diff: "Trong cửa 门 có bộ 口 (miệng — lên tiếng hỏi)." },
        { char: "间", pinyin: "jiān", hv: "GIAN", meaning: "gian phòng, khoảng giữa", diff: "Trong cửa 门 có bộ 日 (ánh nắng chiếu qua khe cửa)." }
      ],
      tip: "Miệng (口) ở cửa để Hỏi (问); Mặt trời (日) rọi qua cửa là Thời gian / Phòng (间).",
      quizPrompt: "Chữ nào dùng trong 时间 (thời gian — shíjiān)?",
      answer: "间",
      options: ["问", "间", "闪", "闲"]
    },
    {
      id: "sim_zuo_you",
      level: "HSK1",
      chars: [
        { char: "左", pinyin: "zuǒ", hv: "TẢ", meaning: "bên trái", diff: "Phía dưới là chữ 工 (công)." },
        { char: "右", pinyin: "yòu", hv: "HỮU", meaning: "bên phải", diff: "Phía dưới là chữ 口 (miệng — tay phải cầm đũa ăn!)." }
      ],
      tip: "Tay phải (右) hay cầm đũa đưa vào miệng (口); tay trái (左) giữ dụng cụ (工).",
      quizPrompt: "Chữ nào có nghĩa là “BÊN PHẢI” (yòu)?",
      answer: "右",
      options: ["左", "右", "石", "在"]
    },
    {
      id: "sim_wei_mo",
      level: "HSK3",
      chars: [
        { char: "未", pinyin: "wèi", hv: "VỊ", meaning: "chưa (未来 tương lai)", diff: "Nét ngang trên NGẮN, dưới DÀI." },
        { char: "末", pinyin: "mò", hv: "MẠT", meaning: "cuối cùng (周末 cuối tuần)", diff: "Nét ngang trên DÀI, dưới NGẮN." }
      ],
      tip: "Cuối tuần (周末): ngọn cây (末) tán trên dài hơn gốc; tương lai (未来): chưa lớn hết nên trên ngắn!",
      quizPrompt: "Chữ nào dùng trong 周末 (cuối tuần — zhōumò)?",
      answer: "末",
      options: ["未", "末", "本", "木"]
    },
    {
      id: "sim_yi_ji",
      level: "HSK2",
      chars: [
        { char: "已", pinyin: "yǐ", hv: "DĨ", meaning: "đã (已经 đã rồi)", diff: "Nét sổ gập ngang chạm MỘT NỬA." },
        { char: "己", pinyin: "jǐ", hv: "KỶ", meaning: "bản thân (自己 tự mình)", diff: "HỞ HOÀN TOÀN (không chạm)." },
        { char: "巳", pinyin: "sì", hv: "TỴ", meaning: "giờ Tỵ / rắn", diff: "ĐÓNG KÍN HOÀN TOÀN." }
      ],
      tip: "Khẩu quyết Trung Quốc: 己 (mở hoàn toàn), 已 (mở nửa), 巳 (đóng kín)!",
      quizPrompt: "Chữ nào dùng trong 已经 (đã... rồi — yǐjīng)?",
      answer: "已",
      options: ["已", "己", "巳", "记"]
    },
    {
      id: "sim_wan_shuo",
      level: "HSK2",
      chars: [
        { char: "找", pinyin: "zhǎo", hv: "TRẢO", meaning: "tìm kiếm", diff: "Bên trái là bộ 扌 (tay — đi tìm), phải là 戈." },
        { char: "我", pinyin: "wǒ", hv: "NGÃ", meaning: "tôi, ta", diff: "Chữ độc lập 7 nét bắt đầu bằng phẩy ngắn trên đỉnh." }
      ],
      tip: "Đừng nhầm 我 (tôi) và 找 (tìm): 找 có bộ tay 扌 rõ ràng bên trái!",
      quizPrompt: "Chữ nào có nghĩa là “TÌM KIẾM” (zhǎo)?",
      answer: "找",
      options: ["我", "找", "钱", "线"]
    }
  ];

  // 3. CÂU LUYỆN NÓI & SHADOWING (HELLOCHINESE / SUPERCHINESE STYLE)
  const SPEAKING_PHRASES = [
    { id: "sp1_1", level: "HSK1", zh: "你好，很高兴认识你", py: "Nǐ hǎo, hěn gāoxìng rènshi nǐ", vi: "Xin chào, rất vui được quen biết bạn." },
    { id: "sp1_2", level: "HSK1", zh: "谢谢你的帮助", py: "Xièxie nǐ de bāngzhù", vi: "Cảm ơn sự giúp đỡ của bạn." },
    { id: "sp1_3", level: "HSK1", zh: "请问这个多少钱", py: "Qǐngwèn zhège duōshao qián", vi: "Xin hỏi cái này bao nhiêu tiền?" },
    { id: "sp1_4", level: "HSK1", zh: "我在学校学习汉语", py: "Wǒ zài xuéxiào xuéxí Hànyǔ", vi: "Tôi học tiếng Hán ở trường." },
    { id: "sp1_5", level: "HSK1", zh: "我想喝一杯热茶", py: "Wǒ xiǎng hē yì bēi rè chá", vi: "Tôi muốn uống một cốc trà nóng." },
    { id: "sp1_6", level: "HSK1", zh: "明天见，再见", py: "Míngtiān jiàn, zàijiàn", vi: "Ngày mai gặp lại nhé, tạm biệt!" },
    { id: "sp2_1", level: "HSK2", zh: "今天的天气比昨天冷得多", py: "Jīntiān de tiānqì bǐ zuótiān lěng de duō", vi: "Thời tiết hôm nay lạnh hơn hôm qua nhiều." },
    { id: "sp2_2", level: "HSK2", zh: "因为下雨所以我没去公园", py: "Yīnwèi xiàyǔ suǒyǐ wǒ méi qù gōngyuán", vi: "Vì trời mưa nên tôi không đi công viên." },
    { id: "sp2_3", level: "HSK2", zh: "我以前去过两次北京", py: "Wǒ yǐqián qùguo liǎng cì Běijīng", vi: "Trước đây tôi từng đi Bắc Kinh hai lần." },
    { id: "sp2_4", level: "HSK2", zh: "虽然汉字很难但是很有意思", py: "Suīrán Hànzì hěn nán dànshì hěn yǒu yìsi", vi: "Tuy chữ Hán khó nhưng rất thú vị." },
    { id: "sp2_5", level: "HSK2", zh: "你想喝咖啡还是喝茶", py: "Nǐ xiǎng hē kāfēi háishi hē chá", vi: "Bạn muốn uống cà phê hay uống trà?" },
    { id: "sp3_1", level: "HSK3", zh: "请把这杯咖啡放在桌子上", py: "Qǐng bǎ zhè bēi kāfēi fàngzài zhuōzi shàng", vi: "Làm ơn đặt ly cà phê này lên trên bàn." },
    { id: "sp3_2", level: "HSK3", zh: "中文越学越有意思", py: "Zhōngwén yuè xué yuè yǒu yìsi", vi: "Tiếng Trung càng học càng thú vị." },
    { id: "sp3_3", level: "HSK3", zh: "除了汉语以外我还会说英语", py: "Chúle Hànyǔ yǐwài wǒ hái huì shuō Yīngyǔ", vi: "Ngoài tiếng Hán ra tôi còn biết nói tiếng Anh." },
    { id: "sp3_4", level: "HSK3", zh: "我对中国传统文化很感兴趣", py: "Wǒ duì Zhōngguó chuántǒng wénhuà hěn gǎn xìngqù", vi: "Tôi rất hứng thú với văn hóa truyền thống Trung Quốc." }
  ];

  // 4. LỖI NGỮ PHÁP NGƯỜI VIỆT HAY MẮC (ALLSET LEARNING STYLE)
  const GRAMMAR_PITFALLS = [
    {
      level: "HSK1",
      title: "Đặt sai vị trí địa điểm 在",
      wrong: "我学习汉语在学校。",
      right: "我在学校学习汉语。",
      explain: "Trong tiếng Trung, trạng ngữ nơi chốn (在 + địa điểm) luôn đứng TRƯỚC động từ."
    },
    {
      level: "HSK1",
      title: "Dùng sai 是 với tính từ",
      wrong: "他是很高兴。",
      right: "他很高兴。",
      explain: "Nối chủ ngữ với tính từ trong câu khẳng định dùng 很, KHÔNG dùng 是."
    },
    {
      level: "HSK1",
      title: "Phủ định của 有 dùng 不有",
      wrong: "我不有时间。",
      right: "我没有时间。",
      explain: "Phủ định của 有 bắt buộc dùng 没有 (méiyǒu)."
    },
    {
      level: "HSK2",
      title: "Thêm 很 trong câu so sánh 比",
      wrong: "今天比昨天很冷。",
      right: "今天比昨天冷得多。",
      explain: "Cấm dùng 很 / 非常 trước tính từ trong câu chữ 比. Dùng 得多 hoặc 一点儿 ở SAU tính từ."
    },
    {
      level: "HSK2",
      title: "Dùng nhầm 二 trước lượng từ",
      wrong: "二个人 / 二年",
      right: "两个人 / 两年",
      explain: "Trước lượng từ, 年, 天, 点 (giờ) luôn dùng 两 (liǎng)."
    },
    {
      level: "HSK3",
      title: "Động từ trơ trụi trong câu chữ 把",
      wrong: "请把窗户关。",
      right: "请把窗户关上。",
      explain: "Câu chữ 把 nhấn mạnh kết quả tác động nên bắt buộc có bổ ngữ (关上 / 放在 / 吃完 / 了) sau động từ."
    },
    {
      level: "HSK3",
      title: "Đảo vị trí 有点儿 và 一点儿",
      wrong: "这件衣服一点儿贵。",
      right: "这件衣服有点儿贵。",
      explain: "有点儿 + Tính từ (hơi chê); Tính từ + 一点儿 (hơn một chút)."
    }
  ];

  // 5. BỘ TÁCH TỪ THÔNG MINH CHO TÍNH NĂNG CHẠM TỪ TRA NGAY (DU CHINESE / PLECO STYLE)
  let cachedLexicon = null;
  function getLexiconMap() {
    if (cachedLexicon) return cachedLexicon;
    const map = new Map();
    const addEntry = (hanzi, pinyin, meaning, level, hv) => {
      if (!hanzi) return;
      if (!map.has(hanzi)) {
        map.set(hanzi, {
          hanzi,
          pinyin: pinyin || "",
          meaning: meaning || "",
          level: level || "",
          hv: hv || (window.HANYU_HANZII ? window.HANYU_HANZII.getHanViet(hanzi) : "")
        });
      }
    };
    (window.HANYU_DATA.VOCAB || []).forEach((w) => addEntry(w.hanzi, w.pinyin, w.meaning, w.level));
    // Bổ sung các từ cực phổ biến trong hội thoại & đọc hiểu
    const extras = [
      ["大家", "dàjiā", "mọi người", "HSK1"], ["今年", "jīnnián", "năm nay", "HSK1"],
      ["二十", "èrshí", "hai mươi (20)", "HSK1"], ["岁", "suì", "tuổi", "HSK1"],
      ["河内", "Hénèi", "Hà Nội", "HSK1"], ["大学", "dàxué", "đại học", "HSK1"],
      ["每天", "měitiān", "mỗi ngày", "HSK1"], ["早上", "zǎoshang", "buổi sáng", "HSK1"],
      ["起床", "qǐchuáng", "thức dậy", "HSK2"], ["上课", "shàngkè", "lên lớp", "HSK2"],
      ["中文", "Zhōngwén", "tiếng Trung", "HSK1"], ["电影", "diànyǐng", "phim ảnh", "HSK1"],
      ["星期六", "xīngqīliù", "thứ Bảy", "HSK1"], ["星期三", "xīngqīsān", "thứ Tư", "HSK1"],
      ["星期天", "xīngqītiān", "Chủ nhật", "HSK1"], ["上午", "shàngwǔ", "buổi sáng", "HSK1"],
      ["中午", "zhōngwǔ", "buổi trưa", "HSK1"], ["下午", "xiàwǔ", "buổi chiều", "HSK1"],
      ["一起", "yìqǐ", "cùng nhau", "HSK2"], ["商店", "shāngdiàn", "cửa hàng", "HSK1"],
      ["苹果", "píngguǒ", "quả táo", "HSK1"], ["香蕉", "xiāngjiāo", "quả chuối", "HSK2"],
      ["一共", "yígòng", "tổng cộng", "HSK2"], ["三十", "sānshí", "ba mươi (30)", "HSK1"],
      ["饭馆", "fànguǎn", "quán ăn", "HSK1"], ["旁边", "pángbiān", "bên cạnh", "HSK2"],
      ["炒菜", "chǎocài", "món xào", "HSK2"], ["放假", "fàngjià", "được nghỉ", "HSK3"],
      ["家人", "jiārén", "người nhà", "HSK1"], ["北京", "Běijīng", "Bắc Kinh", "HSK1"],
      ["上海", "Shànghǎi", "Thượng Hải", "HSK1"], ["飞机", "fēijī", "máy bay", "HSK1"],
      ["火车", "huǒchē", "tàu hỏa", "HSK2"], ["小时", "xiǎoshí", "tiếng đồng hồ", "HSK2"],
      ["长城", "Chángchéng", "Vạn Lý Trường Thành", "HSK3"], ["烤鸭", "kǎoyā", "vịt quay", "HSK3"],
      ["名字", "míngzi", "tên", "HSK1"], ["请问", "qǐngwèn", "xin hỏi", "HSK1"],
      ["越南", "Yuènán", "Việt Nam", "HSK1"], ["中国", "Zhōngguó", "Trung Quốc", "HSK1"],
      ["学校", "xuéxiào", "trường học", "HSK1"], ["咖啡", "kāfēi", "cà phê", "HSK2"],
      ["一点儿", "yìdiǎnr", "một chút", "HSK1"], ["有点儿", "yǒudiǎnr", "hơi...", "HSK2"],
      ["时候", "shíhou", "lúc, khi", "HSK1"], ["声调", "shēngdiào", "thanh điệu", "HSK2"],
      ["汉字", "Hànzì", "chữ Hán", "HSK1"], ["放弃", "fàngqì", "bỏ cuộc", "HSK3"],
      ["录音", "lùyīn", "ghi âm / băng nghe", "HSK3"], ["聊天", "liáotiān", "trò chuyện", "HSK3"],
      ["害怕", "hàipà", "sợ hãi", "HSK3"], ["改正", "gǎizhèng", "sửa lỗi", "HSK3"],
      ["错误", "cuòwù", "lỗi sai", "HSK3"], ["水平", "shuǐpíng", "trình độ", "HSK3"],
      ["生词", "shēngcí", "từ mới", "HSK2"], ["公园", "gōngyuán", "công viên", "HSK2"],
      ["下雨", "xiàyǔ", "trời mưa", "HSK1"], ["堵车", "dǔchē", "tắc đường", "HSK3"],
      ["迟到", "chídào", "đến muộn", "HSK3"], ["流利", "liúlì", "lưu loát", "HSK3"],
      ["地铁", "dìtiě", "tàu điện ngầm", "HSK3"], ["图书馆", "túshūguǎn", "thư viện", "HSK3"],
      ["熬夜", "áoyè", "thức khuya", "HSK3"], ["传统", "chuántǒng", "truyền thống", "HSK3"],
      ["留学", "liúxué", "du học", "HSK3"], ["雨伞", "yǔsǎn", "cái ô", "HSK3"],
      ["窗户", "chuānghu", "cửa sổ", "HSK3"], ["关上", "guānshàng", "đóng lại", "HSK3"],
      ["昨天", "zuótiān", "hôm qua", "HSK1"], ["冷", "lěng", "lạnh", "HSK1"],
      ["热", "rè", "nóng", "HSK1"], ["很", "hěn", "rất", "HSK1"],
      ["我", "wǒ", "tôi", "HSK1"], ["你", "nǐ", "bạn", "HSK1"],
      ["他", "tā", "anh ấy", "HSK1"], ["她", "tā", "cô ấy", "HSK1"],
      ["我们", "wǒmen", "chúng tôi", "HSK1"], ["是", "shì", "là", "HSK1"],
      ["有", "yǒu", "có", "HSK1"], ["在", "zài", "ở, đang", "HSK1"],
      ["的", "de", "của (trợ từ)", "HSK1"], ["地", "de", "trợ từ trạng ngữ", "HSK3"],
      ["得", "de", "trợ từ bổ ngữ", "HSK2"], ["了", "le", "rồi (trợ từ)", "HSK1"],
      ["吗", "ma", "không? (hỏi)", "HSK1"], ["呢", "ne", "thì sao / đang", "HSK1"],
      ["吧", "ba", "nhé / đi", "HSK2"], ["过", "guo", "đã từng", "HSK2"],
      ["去", "qù", "đi", "HSK1"], ["来", "lái", "đến", "HSK1"],
      ["做", "zuò", "làm", "HSK1"], ["坐", "zuò", "ngồi / đi xe", "HSK1"],
      ["说", "shuō", "nói", "HSK1"], ["读", "dú", "đọc", "HSK1"],
      ["问", "wèn", "hỏi", "HSK2"], ["给", "gěi", "cho", "HSK2"],
      ["叫", "jiào", "tên là, gọi", "HSK1"], ["什么", "shénme", "cái gì", "HSK1"],
      ["哪儿", "nǎr", "ở đâu", "HSK1"], ["几", "jǐ", "mấy", "HSK1"],
      ["都", "dōu", "đều", "HSK1"], ["也", "yě", "cũng", "HSK1"],
      ["还", "hái", "còn, vẫn", "HSK2"], ["就", "jiù", "thì, liền", "HSK2"],
      ["不", "bù", "không", "HSK1"], ["没", "méi", "chưa / không có", "HSK1"],
      ["这", "zhè", "này", "HSK1"], ["那", "nà", "kia", "HSK1"],
      ["和", "hé", "và", "HSK1"], ["对", "duì", "đối với / đúng", "HSK2"],
      ["跟", "gēn", "cùng với", "HSK2"], ["快", "kuài", "nhanh / tệ", "HSK2"],
      ["贵", "guì", "đắt", "HSK2"], ["难", "nán", "khó", "HSK2"],
      ["家", "jiā", "nhà", "HSK1"], ["年", "nián", "năm", "HSK1"],
      ["钱", "qián", "tiền", "HSK1"], ["歌", "gē", "bài hát", "HSK2"],
      ["书", "shū", "sách", "HSK1"], ["猫", "māo", "con mèo", "HSK1"],
      ["狗", "gǒu", "con chó", "HSK1"], ["会", "huì", "biết / sẽ", "HSK1"],
      ["能", "néng", "có thể", "HSK1"], ["想", "xiǎng", "muốn / nghĩ", "HSK1"],
      ["要", "yào", "muốn / cần", "HSK1"], ["可以", "kěyǐ", "có thể (cho phép)", "HSK2"],
      ["因为", "yīnwèi", "bởi vì", "HSK2"], ["所以", "suǒyǐ", "cho nên", "HSK2"],
      ["虽然", "suīrán", "mặc dù", "HSK2"], ["但是", "dànshì", "nhưng", "HSK2"],
      ["如果", "rúguǒ", "nếu như", "HSK3"], ["除了", "chúle", "ngoài / trừ ra", "HSK3"],
      ["以外", "yǐwài", "trở ra", "HSK3"], ["怎么", "zěnme", "thế nào", "HSK1"],
      ["怎么样", "zěnmeyàng", "thế nào rồi?", "HSK1"]
    ];
    extras.forEach((e) => addEntry(e[0], e[1], e[2], e[3]));
    if (window.HANYU_HANZII && window.HANYU_HANZII.CHAR_DETAILS) {
      Object.entries(window.HANYU_HANZII.CHAR_DETAILS).forEach(([ch, d]) => {
        addEntry(ch, d.pinyin, d.meaning, "Chữ Hán", d.hv);
      });
    }
    cachedLexicon = map;
    return map;
  }

  function refreshLexicon() {
    cachedLexicon = null;
    getLexiconMap();
  }

  // Render một câu tiếng Trung thành các thẻ từ bấm được để tra ngay!
  function renderInteractiveSentenceHtml(text) {
    const map = getLexiconMap();
    const chars = Array.from(String(text || ""));
    let out = "";
    let i = 0;
    const escHtml = (s) =>
      String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

    while (i < chars.length) {
      let matched = null;
      for (let len = 4; len >= 1; len--) {
        if (i + len <= chars.length) {
          const slice = chars.slice(i, i + len).join("");
          if (map.has(slice)) {
            matched = { text: slice, len };
            break;
          }
        }
      }
      if (matched) {
        out += `<span class="tap-word" data-tap-word="${escHtml(matched.text)}" lang="zh-Hans">${escHtml(matched.text)}</span>`;
        i += matched.len;
      } else {
        out += escHtml(chars[i]);
        i += 1;
      }
    }
    return out;
  }

  function lookupToken(word) {
    const map = getLexiconMap();
    if (map.has(word)) return map.get(word);
    return {
      hanzi: word,
      pinyin: "",
      meaning: "Bấm Chiết tự hoặc Từ điển để xem chi tiết.",
      level: "",
      hv: window.HANYU_HANZII ? window.HANYU_HANZII.getHanViet(word) : ""
    };
  }

  return {
    MEASURE_WORDS,
    SIMILAR_HANZI,
    SPEAKING_PHRASES,
    GRAMMAR_PITFALLS,
    renderInteractiveSentenceHtml,
    lookupToken,
    refreshLexicon
  };
})();
