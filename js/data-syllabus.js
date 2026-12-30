/* ==========================================================================
   Tiếng Trung San San — Giáo án Riêng biệt HSK 1 · HSK 2 · HSK 3
   Mỗi cấp độ là 1 giáo trình hoàn chỉnh gồm 5 Bài học (15 bài tổng cộng),
   mỗi bài gồm: Mục tiêu, Từ vựng bài, Hội thoại mẫu, Ngữ pháp trọng tâm,
   Bài tập áp dụng riêng (Trắc nghiệm, Điền từ, Sắp xếp, Đọc hiểu) & Tập viết.
   ========================================================================== */

window.HANYU_SYLLABUS = (function () {
  const COURSES = {
    HSK1: {
      id: "HSK1",
      code: "HSK 1",
      levelNum: 1,
      accentClass: "course-hsk1",
      badgeClass: "badge-jade",
      title: "Giáo án HSK 1 — Nền tảng giao tiếp cơ bản",
      subtitle: "Dành cho người mới học: 5 bài học cốt lõi từ chào hỏi, gia đình, học tập, thời gian đến ăn uống & mua sắm.",
      targetSummary: "150 từ nền tảng · 15 mẫu câu giao tiếp · 25 chữ Hán cơ bản",
      lessons: [
        {
          id: "hsk1_b1",
          number: 1,
          title: "Bài 1: Chào hỏi & Làm quen",
          zhTitle: "打招呼与认识",
          duration: "25 phút",
          goal: "Chào hỏi tự nhiên, nói cảm ơn – xin lỗi, giới thiệu tên & quốc tịch bằng câu chữ 是.",
          vocabIds: ["v1_01", "v1_02", "v1_03", "v1_04", "v1_05", "v1_30", "v1_32"],
          extraWords: [
            { id: "h1b1_e1", level: "HSK1", topic: "Chào hỏi", hanzi: "没关系", pinyin: "méi guānxi", meaning: "không sao đâu", pos: "Câu giao tiếp", example: "对不起！— 没关系。", exPinyin: "Duìbuqǐ! — Méi guānxi.", exVi: "Xin lỗi! — Không sao đâu.", tip: "Câu đáp lịch sự cho 对不起." },
            { id: "h1b1_e2", level: "HSK1", topic: "Chào hỏi", hanzi: "叫", pinyin: "jiào", meaning: "tên là, gọi là", pos: "Động từ", example: "我叫珊珊。", exPinyin: "Wǒ jiào Shānshān.", exVi: "Tôi tên là San San.", tip: "Dùng để giới thiệu tên: 我叫 + Tên." },
            { id: "h1b1_e3", level: "HSK1", topic: "Chào hỏi", hanzi: "什么", pinyin: "shénme", meaning: "cái gì, gì", pos: "Đại từ", example: "你叫什么名字？", exPinyin: "Nǐ jiào shénme míngzi?", exVi: "Bạn tên là gì?", tip: "Đứng ở vị trí tân ngữ (không đảo lên đầu câu như tiếng Anh)." }
          ],
          dialogueTitle: "Hội thoại: Lần đầu gặp mặt",
          dialogue: [
            { speaker: "A", zh: "你好！请问你叫什么名字？", py: "Nǐ hǎo! Qǐngwèn nǐ jiào shénme míngzi?", vi: "Xin chào! Xin hỏi bạn tên là gì?" },
            { speaker: "B", zh: "你好！我叫小明，我是越南学生。你呢？", py: "Nǐ hǎo! Wǒ jiào Xiǎomíng, wǒ shì Yuènán xuésheng. Nǐ ne?", vi: "Chào bạn! Tôi tên là Tiểu Minh, tôi là sinh viên Việt Nam. Còn bạn?" },
            { speaker: "A", zh: "我叫小兰。认识你我很高兴！", py: "Wǒ jiào Xiǎolán. Rènshi nǐ wǒ hěn gāoxìng!", vi: "Tôi tên Tiểu Lan. Rất vui được quen biết bạn!" },
            { speaker: "B", zh: "谢谢！明天见，再见！", py: "Xièxie! Míngtiān jiàn, zàijiàn!", vi: "Cảm ơn! Ngày mai gặp lại nhé, tạm biệt!" }
          ],
          grammar: [
            {
              title: "1. Câu chữ 是 (Là...)",
              formula: "Chủ ngữ + 是 / 不是 + Danh từ",
              explain: "Dùng để giới thiệu quốc tịch, nghề nghiệp, danh tính. Lưu ý: KHÔNG dùng 是 trước tính từ đơn thuần (không nói 我是高兴, phải nói 我很高兴).",
              examples: [
                { zh: "我是越南学生。", py: "Wǒ shì Yuènán xuésheng.", vi: "Tôi là sinh viên Việt Nam." },
                { zh: "他不是老师。", py: "Tā bú shì lǎoshī.", vi: "Anh ấy không phải là giáo viên." }
              ]
            },
            {
              title: "2. Câu hỏi Có/Không với 吗",
              formula: "Câu trần thuật + 吗？",
              explain: "Chỉ cần thêm trợ từ 吗 (ma - thanh nhẹ) vào cuối câu khẳng định, giữ nguyên trật tự từ.",
              examples: [
                { zh: "你是中国人吗？", py: "Nǐ shì Zhōngguórén ma?", vi: "Bạn là người Trung Quốc phải không?" },
                { zh: "你认识王老师吗？", py: "Nǐ rènshi Wáng lǎoshī ma?", vi: "Bạn có quen thầy Vương không?" }
              ]
            },
            {
              title: "3. Biến điệu quan trọng khi chào hỏi",
              formula: "Thanh 3 + Thanh 3 → Thanh 2 + Thanh 3 | 不 + Thanh 4 → bú",
              explain: "Khi đọc 你好 (nǐ hǎo), chữ đầu tự động đọc thành thanh 2 (ní hǎo). Tương tự 不客气 đọc là bú kèqi.",
              examples: [
                { zh: "你好！(đọc: ní hǎo)", py: "Nǐ hǎo!", vi: "Xin chào!" },
                { zh: "不客气！(đọc: bú kèqi)", py: "Bú kèqi!", vi: "Đừng khách sáo!" }
              ]
            }
          ],
          clozeIds: ["c1_01", "c1_08"],
          scrambleIds: ["s1_01"],
          writingChars: ["你", "好", "我", "中", "国"]
        },
        {
          id: "hsk1_b2",
          number: 2,
          title: "Bài 2: Gia đình, Nghề nghiệp & Số đếm",
          zhTitle: "家庭与职业",
          duration: "25 phút",
          goal: "Giới thiệu thành viên gia đình, nghề nghiệp, sở hữu với 的 và dùng lượng từ 口.",
          vocabIds: ["v1_06", "v1_07", "v1_08", "v1_09", "v1_10", "v1_11", "v1_33", "v0_01", "v0_02", "v0_03", "v0_04", "v0_08"],
          extraWords: [],
          dialogueTitle: "Hội thoại: Gia đình bạn có mấy người?",
          dialogue: [
            { speaker: "A", zh: "你家有几口人？", py: "Nǐ jiā yǒu jǐ kǒu rén?", vi: "Nhà bạn có mấy người?" },
            { speaker: "B", zh: "我家有四口人：爸爸、妈妈、姐姐和我。", py: "Wǒ jiā yǒu sì kǒu rén: bàba, māma, jiějie hé wǒ.", vi: "Nhà tôi có 4 người: bố, mẹ, chị gái và tôi." },
            { speaker: "A", zh: "你姐姐做什么工作？", py: "Nǐ jiějie zuò shénme gōngzuò?", vi: "Chị gái bạn làm nghề gì?" },
            { speaker: "B", zh: "她是医生，她在医院工作。", py: "Tā shì yīshēng, tā zài yīyuàn gōngzuò.", vi: "Chị ấy là bác sĩ, chị làm việc ở bệnh viện." }
          ],
          grammar: [
            {
              title: "1. Câu chữ 有 (Có) & Phủ định 没有",
              formula: "A + 有 / 没有 + Danh từ",
              explain: "Phủ định của 有 BẮT BUỘC dùng 没有 (méiyǒu), tuyệt đối không nói 不有.",
              examples: [
                { zh: "我家有四口人。", py: "Wǒ jiā yǒu sì kǒu rén.", vi: "Nhà tôi có bốn người." },
                { zh: "我今天没有时间。", py: "Wǒ jīntiān méiyǒu shíjiān.", vi: "Hôm nay tôi không có thời gian." }
              ]
            },
            {
              title: "2. Trợ từ sở hữu 的 (Của)",
              formula: "Người sở hữu + 的 + Danh từ",
              explain: "Dùng 的 để chỉ quan hệ sở hữu. Với người thân ruột thịt có thể lược 的 (vd: 我妈妈 = mẹ tôi).",
              examples: [
                { zh: "他是我的好朋友。", py: "Tā shì wǒ de hǎo péngyou.", vi: "Anh ấy là bạn tốt của tôi." },
                { zh: "这是我妈妈的手机。", py: "Zhè shì wǒ māma de shǒujī.", vi: "Đây là điện thoại của mẹ tôi." }
              ]
            }
          ],
          clozeIds: ["c1_04", "c1_07", "c1_10"],
          scrambleIds: ["s1_01"],
          writingChars: ["一", "二", "三", "十", "人", "口", "家"]
        },
        {
          id: "hsk1_b3",
          number: 3,
          title: "Bài 3: Học tập & Kỹ năng tiếng Hán",
          zhTitle: "学习汉语",
          duration: "25 phút",
          goal: "Nói về việc học tiếng Trung, khả năng với 会 và đặt đúng vị trí trạng ngữ nơi chốn 在.",
          vocabIds: ["v1_12", "v1_13", "v1_14", "v1_15", "v1_16", "v1_31"],
          extraWords: [
            { id: "h1b3_e1", level: "HSK1", topic: "Học tập", hanzi: "说", pinyin: "shuō", meaning: "nói", pos: "Động từ", example: "我会说一点儿汉语。", exPinyin: "Wǒ huì shuō yìdiǎnr Hànyǔ.", exVi: "Tôi biết nói một chút tiếng Hán.", tip: "Bộ Ngôn (讠) bên trái liên quan tới lời nói." },
            { id: "h1b3_e2", level: "HSK1", topic: "Học tập", hanzi: "读", pinyin: "dú", meaning: "đọc (thành tiếng)", pos: "Động từ", example: "请跟我读这个词。", exPinyin: "Qǐng gēn wǒ dú zhège cí.", exVi: "Hãy đọc theo tôi từ này.", tip: "读 là đọc phát ra tiếng; 看书 là đọc/xem sách bằng mắt." }
          ],
          dialogueTitle: "Hội thoại: Bạn học tiếng Hán ở đâu?",
          dialogue: [
            { speaker: "A", zh: "你会说汉语吗？", py: "Nǐ huì shuō Hànyǔ ma?", vi: "Bạn biết nói tiếng Hán không?" },
            { speaker: "B", zh: "我会说一点儿，也会写一些汉字。", py: "Wǒ huì shuō yìdiǎnr, yě huì xiě yìxiē Hànzì.", vi: "Tôi biết nói một chút, cũng biết viết một ít chữ Hán." },
            { speaker: "A", zh: "你在哪儿学习汉语？", py: "Nǐ zài nǎr xuéxí Hànyǔ?", vi: "Bạn học tiếng Hán ở đâu?" },
            { speaker: "B", zh: "我在学校学习汉语，我很喜欢听中文歌。", py: "Wǒ zài xuéxiào xuéxí Hànyǔ, wǒ hěn xǐhuan tīng Zhōngwén gē.", vi: "Tôi học tiếng Hán ở trường, tôi rất thích nghe nhạc tiếng Trung." }
          ],
          grammar: [
            {
              title: "1. Động từ năng nguyện 会 (Biết làm kỹ năng)",
              formula: "Chủ ngữ + 会 / 不会 + Động từ",
              explain: "Diễn tả kỹ năng có được nhờ học tập (nói ngoại ngữ, viết chữ Hán, lái xe, nấu ăn).",
              examples: [
                { zh: "我会写汉字。", py: "Wǒ huì xiě Hànzì.", vi: "Tôi biết viết chữ Hán." },
                { zh: "他不会做中国菜。", py: "Tā bú huì zuò Zhōngguó cài.", vi: "Anh ấy không biết nấu món Trung Quốc." }
              ]
            },
            {
              title: "2. Vị trí trạng ngữ nơi chốn 在 (Rất dễ sai!)",
              formula: "Chủ ngữ + 在 + Địa điểm + Động từ + Tân ngữ",
              explain: "Tiếng Việt nói 'học ở trường', nhưng tiếng Trung BẮT BUỘC đưa '在 + Địa điểm' lên TRƯỚC động từ.",
              examples: [
                { zh: "我在学校学习汉语。", py: "Wǒ zài xuéxiào xuéxí Hànyǔ.", vi: "Tôi học tiếng Hán ở trường học." },
                { zh: "我姐姐在医院工作。", py: "Wǒ jiějie zài yīyuàn gōngzuò.", vi: "Chị gái tôi làm việc ở bệnh viện." }
              ]
            }
          ],
          clozeIds: ["c1_03", "c1_09", "c1_02"],
          scrambleIds: ["s1_02"],
          writingChars: ["学", "汉", "字", "书", "大", "小"]
        },
        {
          id: "hsk1_b4",
          number: 4,
          title: "Bài 4: Thời gian, Thời tiết & Sinh hoạt",
          zhTitle: "时间与日常",
          duration: "25 phút",
          goal: "Hỏi giờ, nói thứ ngày, thời tiết và đặt đúng vị trí thời gian trong câu.",
          vocabIds: ["v1_22", "v1_23", "v1_24", "v1_25", "v1_29", "v1_34", "v1_35", "v0_09", "v0_10", "v0_16"],
          extraWords: [],
          dialogueTitle: "Hội thoại: Hôm nay thứ mấy & kế hoạch ngày mai",
          dialogue: [
            { speaker: "A", zh: "请问，现在几点了？", py: "Qǐngwèn, xiànzài jǐ diǎn le?", vi: "Xin hỏi, bây giờ mấy giờ rồi?" },
            { speaker: "B", zh: "现在下午四点半了。今天星期三。", py: "Xiànzài xiàwǔ sì diǎn bàn le. Jīntiān xīngqīsān.", vi: "Bây giờ là 4 giờ rưỡi chiều. Hôm nay là thứ Tư." },
            { speaker: "A", zh: "明天天气怎么样？", py: "Míngtiān tiānqì zěnmeyàng?", vi: "Thời tiết ngày mai thế nào?" },
            { speaker: "B", zh: "明天天气很好，我正在给朋友打电话约见面呢。", py: "Míngtiān tiānqì hěn hǎo, wǒ zhèngzài gěi péngyou dǎ diànhuà yuē jiànmiàn ne.", vi: "Ngày mai thời tiết rất đẹp, tôi đang gọi điện cho bạn hẹn gặp mặt đây." }
          ],
          grammar: [
            {
              title: "1. Thứ tự thời gian & Cách nói Thứ",
              formula: "Năm → Tháng → Ngày → Buổi → Giờ (Lớn trước, nhỏ sau)",
              explain: "Chú ý: 星期一 là Thứ Hai (không phải Thứ Một!), 星期六 là Thứ Bảy, Chủ nhật là 星期日 / 星期天.",
              examples: [
                { zh: "明天下午我去买水果。", py: "Míngtiān xiàwǔ wǒ qù mǎi shuǐguǒ.", vi: "Chiều mai tôi đi mua trái cây." },
                { zh: "今天星期三。", py: "Jīntiān xīngqīsān.", vi: "Hôm nay là thứ Tư." }
              ]
            },
            {
              title: "2. Gọi điện thoại cho ai đó",
              formula: "Chủ ngữ + 给 + Ai đó + 打电话",
              explain: "Cụm '给 + đối tượng' đặt TRƯỚC động từ 打电话.",
              examples: [
                { zh: "我正在给妈妈打电话。", py: "Wǒ zhèngzài gěi māma dǎ diànhuà.", vi: "Tôi đang gọi điện cho mẹ." }
              ]
            }
          ],
          clozeIds: ["c1_05", "c1_09"],
          scrambleIds: ["s1_03", "s1_06"],
          readingIds: ["r1_01"],
          writingChars: ["日", "月", "明", "水", "火"]
        },
        {
          id: "hsk1_b5",
          number: 5,
          title: "Bài 5: Ăn uống, Mua sắm & Tổng ôn HSK 1",
          zhTitle: "饮食与购物",
          duration: "30 phút",
          goal: "Gọi đồ ăn, đồ uống, hỏi giá tiền 多少钱, dùng chuẩn lượng từ 个/本/杯 và đọc hiểu đoạn văn HSK 1.",
          vocabIds: ["v1_17", "v1_18", "v1_19", "v1_20", "v1_21", "v1_26", "v1_27", "v1_28", "v0_11"],
          extraWords: [],
          dialogueTitle: "Hội thoại: Mua trái cây & Uống trà",
          dialogue: [
            { speaker: "A", zh: "你好！请问这个苹果多少钱？", py: "Nǐ hǎo! Qǐngwèn zhège píngguǒ duōshao qián?", vi: "Xin chào! Xin hỏi quả táo này bao nhiêu tiền?" },
            { speaker: "B", zh: "五块钱一个，非常新鲜！你要买几个？", py: "Wǔ kuài qián yí gè, fēicháng xīnxiān! Nǐ yào mǎi jǐ gè?", vi: "5 tệ một quả, rất tươi! Bạn muốn mua mấy quả?" },
            { speaker: "A", zh: "我买三个苹果，还要喝一杯热茶。", py: "Wǒ mǎi sān gè píngguǒ, hái yào hē yì bēi rè chá.", vi: "Tôi mua 3 quả táo, còn muốn uống một cốc trà nóng nữa." },
            { speaker: "B", zh: "好的，一共二十块钱。谢谢！", py: "Hǎo de, yígòng èrshí kuài qián. Xièxie!", vi: "Được ạ, tổng cộng 20 tệ. Cảm ơn bạn!" }
          ],
          grammar: [
            {
              title: "1. Cấu trúc Lượng từ bắt buộc",
              formula: "Số từ / 这 / 那 + Lượng từ + Danh từ",
              explain: "Giữa số đếm và danh từ LUÔN phải có lượng từ: 本 (sách), 杯 (cốc đồ uống), 口 (người nhà), 个 (lượng từ đa năng).",
              examples: [
                { zh: "我要喝一杯热茶。", py: "Wǒ yào hē yì bēi rè chá.", vi: "Tôi muốn uống một cốc trà nóng." },
                { zh: "这本汉语书多少钱？", py: "Zhè běn Hànyǔ shū duōshao qián?", vi: "Quyển sách tiếng Hán này bao nhiêu tiền?" }
              ]
            },
            {
              title: "2. Hỏi giá tiền & Địa điểm",
              formula: "Vật + 多少钱？ | Địa điểm + 在哪儿？",
              explain: "Dùng 多少钱 để hỏi giá, dùng 在哪儿 để hỏi vị trí.",
              examples: [
                { zh: "这个水果多少钱？", py: "Zhège shuǐguǒ duōshao qián?", vi: "Trái cây này bao nhiêu tiền?" },
                { zh: "请问，洗手间在哪儿？", py: "Qǐngwèn, xǐshǒujiān zài nǎr?", vi: "Xin hỏi, nhà vệ sinh ở đâu?" }
              ]
            }
          ],
          clozeIds: ["c1_02", "c1_05", "c1_06"],
          scrambleIds: ["s1_04", "s1_05"],
          readingIds: ["r1_02"],
          writingChars: ["吃", "茶", "木", "山", "爱"]
        }
      ]
    },

    HSK2: {
      id: "HSK2",
      code: "HSK 2",
      levelNum: 2,
      accentClass: "course-hsk2",
      badgeClass: "badge-indigo",
      title: "Giáo án HSK 2 — Sơ trung cấp thực dụng",
      subtitle: "Nâng cấp khả năng giao tiếp thực tế: Du lịch, công việc, so sánh 比, kinh nghiệm 过, bổ ngữ 得 và câu phức.",
      targetSummary: "300 từ sơ trung cấp · 12 cấu trúc ngữ pháp cốt lõi · Đọc hiểu chủ đề đời sống",
      lessons: [
        {
          id: "hsk2_b1",
          number: 1,
          title: "Bài 1: Du lịch, Phương tiện & Khoảng cách",
          zhTitle: "旅游与交通",
          duration: "30 phút",
          goal: "Hỏi đường & khoảng cách bằng 离, diễn tả phương tiện di chuyển 坐…去… và kinh nghiệm đã từng với 过.",
          vocabIds: ["v2_01", "v2_02", "v2_03", "v2_04", "v2_21", "v2_23"],
          extraWords: [
            { id: "h2b1_e1", level: "HSK2", topic: "Đi lại", hanzi: "离", pinyin: "lí", meaning: "cách (khoảng cách)", pos: "Giới từ", example: "机场离市中心很远。", exPinyin: "Jīchǎng lí shìzhōngxīn hěn yuǎn.", exVi: "Sân bay cách trung tâm thành phố rất xa.", tip: "Công thức: A + 离 + B + 远/近." },
            { id: "h2b1_e2", level: "HSK2", topic: "Đi lại", hanzi: "飞机", pinyin: "fēijī", meaning: "máy bay", pos: "Danh từ", example: "我们坐飞机去北京。", exPinyin: "Wǒmen zuò fēijī qù Běijīng.", exVi: "Chúng tôi đi máy bay đến Bắc Kinh.", tip: "飞 (bay) + 机 (máy)." }
          ],
          dialogueTitle: "Hội thoại: Kế hoạch đi du lịch Bắc Kinh",
          dialogue: [
            { speaker: "A", zh: "你去过北京吗？", py: "Nǐ qùguo Běijīng ma?", vi: "Bạn đã từng đi Bắc Kinh chưa?" },
            { speaker: "B", zh: "我以前去过两次北京。下个月我准备再去旅游。", py: "Wǒ yǐqián qùguo liǎng cì Běijīng. Xià gè yuè wǒ zhǔnbèi zài qù lǚyóu.", vi: "Trước đây tôi từng đi Bắc Kinh hai lần rồi. Tháng sau tôi dự định đi du lịch nữa." },
            { speaker: "A", zh: "机场离你家远吗？", py: "Jīchǎng lí nǐ jiā yuǎn ma?", vi: "Sân bay có xa nhà bạn không?" },
            { speaker: "B", zh: "有点儿远，我每天坐公共汽车去公司，去机场一般打车。", py: "Yǒudiǎnr yuǎn, wǒ měitiān zuò gōnggòng qìchē qù gōngsī, qù jīchǎng yìbān dǎchē.", vi: "Hơi xa, hằng ngày tôi đi xe buýt đến công ty, còn ra sân bay thường đi taxi." }
          ],
          grammar: [
            {
              title: "1. Diễn tả kinh nghiệm với 过",
              formula: "Chủ ngữ + Động từ + 过 + Tân ngữ (Phủ định: 没 + V + 过)",
              explain: "Nhấn mạnh đã từng có trải nghiệm gì đó trong quá khứ (hiện tại đã kết thúc).",
              examples: [
                { zh: "你去过中国吗？", py: "Nǐ qùguo Zhōngguó ma?", vi: "Bạn đã từng đi Trung Quốc chưa?" },
                { zh: "我以前去过两次北京。", py: "Wǒ yǐqián qùguo liǎng cì Běijīng.", vi: "Trước đây tôi từng đi Bắc Kinh hai lần." }
              ]
            },
            {
              title: "2. Khoảng cách với 离 & Phương tiện với 坐",
              formula: "A + 离 + B + 很远 / 很近 | 坐 + Phương tiện + 去 + Địa điểm",
              explain: "Đặt 离 giữa 2 địa điểm. Trong câu liên động, phương tiện luôn đi trước địa điểm đích.",
              examples: [
                { zh: "学校离我家不远。", py: "Xuéxiào lí wǒ jiā bù yuǎn.", vi: "Trường học cách nhà tôi không xa." },
                { zh: "我每天坐公共汽车去公司。", py: "Wǒ měitiān zuò gōnggòng qìchē qù gōngsī.", vi: "Mỗi ngày tôi đi xe buýt tới công ty." }
              ]
            }
          ],
          clozeIds: ["c2_04", "c2_06"],
          scrambleIds: ["s2_03", "s2_04", "s2_06"],
          readingIds: ["r2_01"],
          writingChars: ["乐", "休", "问"]
        },
        {
          id: "hsk2_b2",
          number: 2,
          title: "Bài 2: Học tập, Thi cử & Công việc",
          zhTitle: "考试与工作",
          duration: "25 phút",
          goal: "Đánh giá mức độ hành động bằng bổ ngữ 得, phân biệt chính xác 二 vs 两 và giao tiếp công sở.",
          vocabIds: ["v2_05", "v2_06", "v2_07", "v2_08", "v2_22", "v2_24"],
          extraWords: [],
          dialogueTitle: "Hội thoại: Ôn thi HSK 2",
          dialogue: [
            { speaker: "A", zh: "下周有HSK考试，你准备好了吗？", py: "Xià zhōu yǒu HSK kǎoshì, nǐ zhǔnbèi hǎo le ma?", vi: "Tuần sau có kỳ thi HSK, bạn chuẩn bị xong chưa?" },
            { speaker: "B", zh: "差不多了，谢谢你一直帮助我！", py: "Chàbuduō le, xièxie nǐ yìzhí bāngzhù wǒ!", vi: "Gần xong rồi, cảm ơn bạn đã luôn giúp đỡ tôi!" },
            { speaker: "A", zh: "你汉语说得非常流利，肯定没问题！", py: "Nǐ Hànyǔ shuō de fēicháng liúlì, kěndìng méi wèntí!", vi: "Bạn nói tiếng Hán vô cùng lưu loát, chắc chắn không vấn đề gì đâu!" },
            { speaker: "B", zh: "请问，这个词是什么意思？能告诉我吗？", py: "Qǐngwèn, zhège cí shì shénme yìsi? Néng gàosu wǒ ma?", vi: "Xin hỏi, từ này nghĩa là gì? Có thể nói cho tôi biết không?" }
          ],
          grammar: [
            {
              title: "1. Bổ ngữ trạng thái với 得",
              formula: "Động từ + 得 + Phó từ mức độ + Tính từ",
              explain: "Dùng để khen/chê mức độ thực hiện hành động. Nếu động từ có tân ngữ (说汉语), phải lặp lại động từ hoặc đưa tân ngữ lên trước: 他汉语说得很好.",
              examples: [
                { zh: "他汉语说得非常流利。", py: "Tā Hànyǔ shuō de fēicháng liúlì.", vi: "Anh ấy nói tiếng Hán rất lưu loát." },
                { zh: "你写得很快。", py: "Nǐ xiě de hěn kuài.", vi: "Bạn viết rất nhanh." }
              ]
            },
            {
              title: "2. Phân biệt 二 (èr) và 两 (liǎng)",
              formula: "两 + Lượng từ / 年 / 天 / 点 (giờ) | 二 dùng đếm số, số thứ tự, tháng, ngày",
              explain: "Trước lượng từ dùng 两 (两个人, 两本书, 两年), còn đếm số 1-2-3, tháng 2 (二月), thứ tự (第二) dùng 二.",
              examples: [
                { zh: "我在北京住了两年了。", py: "Wǒ zài Běijīng zhù le liǎng nián le.", vi: "Tôi đã sống ở Bắc Kinh hai năm rồi." }
              ]
            }
          ],
          clozeIds: ["c2_03", "c2_07"],
          scrambleIds: ["s2_03"],
          writingChars: ["问", "因", "心"]
        },
        {
          id: "hsk2_b3",
          number: 3,
          title: "Bài 3: Mua sắm, So sánh 比 & Lựa chọn 还是",
          zhTitle: "购物与比较",
          duration: "25 phút",
          goal: "Thành thạo câu so sánh hơn 比, hỏi lựa chọn 还是 và lượng từ quần áo 件.",
          vocabIds: ["v2_12", "v2_13", "v2_14", "v2_15", "v2_20"],
          extraWords: [
            { id: "h2b3_e1", level: "HSK2", topic: "Ngữ pháp", hanzi: "还是", pinyin: "háishi", meaning: "hay là (trong câu hỏi)", pos: "Liên từ", example: "你想喝咖啡还是喝茶？", exPinyin: "Nǐ xiǎng hē kāfēi háishi hē chá?", exVi: "Bạn muốn uống cà phê hay uống trà?", tip: "Câu hỏi chọn A hay B dùng 还是; câu kể dùng 或者." }
          ],
          dialogueTitle: "Hội thoại: Chọn áo ở cửa hàng",
          dialogue: [
            { speaker: "A", zh: "这件白色衬衫比那件蓝色的便宜一点儿。", py: "Zhè jiàn báisè chènshān bǐ nà jiàn lánsè de piányi yìdiǎnr.", vi: "Chiếc áo sơ mi trắng này rẻ hơn chiếc xanh kia một chút." },
            { speaker: "B", zh: "但是蓝色的非常好看！你喜欢白色的还是蓝色的？", py: "Dànshì lánsè de fēicháng hǎokàn! Nǐ xǐhuan báisè de háishi lánsè de?", vi: "Nhưng chiếc màu xanh rất đẹp! Bạn thích màu trắng hay màu xanh?" },
            { speaker: "A", zh: "我觉得白色的更适合夏天，今天比昨天热得多。", py: "Wǒ juéde báisè de gèng shìhé xiàtiān, jīntiān bǐ zuótiān rè de duō.", vi: "Tôi thấy màu trắng hợp mùa hè hơn, hôm nay nóng hơn hôm qua nhiều." }
          ],
          grammar: [
            {
              title: "1. Câu so sánh hơn chữ 比",
              formula: "A + 比 + B + Tính từ (+ 一点儿 / 得多 / Số cụ thể)",
              explain: "CỰC KỲ LƯU Ý: Trong câu chữ 比 KHÔNG được thêm 很 / 非常 trước tính từ! Muốn nói 'hơn nhiều' đặt 得多 ở SAU tính từ.",
              examples: [
                { zh: "今天比昨天冷得多。", py: "Jīntiān bǐ zuótiān lěng de duō.", vi: "Hôm nay lạnh hơn hôm qua rất nhiều." },
                { zh: "今天的天气比昨天暖和一点儿。", py: "Jīntiān de tiānqì bǐ zuótiān nuǎnhuo yìdiǎnr.", vi: "Thời tiết hôm nay ấm hơn hôm qua một chút." }
              ]
            },
            {
              title: "2. Câu hỏi lựa chọn 还是",
              formula: "A + 还是 + B？",
              explain: "Không thêm 吗 ở cuối câu hỏi đã có 还是!",
              examples: [
                { zh: "你想喝咖啡还是喝茶？", py: "Nǐ xiǎng hē kāfēi háishi hē chá?", vi: "Bạn muốn uống cà phê hay uống trà?" }
              ]
            }
          ],
          clozeIds: ["c2_01", "c2_05", "c2_10"],
          scrambleIds: ["s2_01"],
          writingChars: ["比", "贵", "乐"]
        },
        {
          id: "hsk2_b4",
          number: 4,
          title: "Bài 4: Sức khỏe, Vận động & Nghỉ ngơi",
          zhTitle: "运动与健康",
          duration: "20 phút",
          goal: "Nói về tình trạng sức khỏe, thói quen vận động, hành động đang tiếp diễn 正在…呢.",
          vocabIds: ["v2_09", "v2_10", "v2_11", "v2_14", "v2_15"],
          extraWords: [
            { id: "h2b4_e1", level: "HSK2", topic: "Sức khỏe", hanzi: "身体", pinyin: "shēntǐ", meaning: "cơ thể, sức khỏe", pos: "Danh từ", example: "每天运动对身体很好。", exPinyin: "Měitiān yùndòng duì shēntǐ hěn hǎo.", exVi: "Mỗi ngày tập thể thao rất tốt cho sức khỏe.", tip: "Hỏi thăm: 您身体好吗？" },
            { id: "h2b4_e2", level: "HSK2", topic: "Sức khỏe", hanzi: "累", pinyin: "lèi", meaning: "mệt mỏi", pos: "Tính từ", example: "你太累了，快休息一下吧。", exPinyin: "Nǐ tài lèi le, kuài xiūxi yíxià ba.", exVi: "Bạn mệt quá rồi, mau nghỉ một chút đi.", tip: "太 + Tính từ + 了 = quá... rồi!" }
          ],
          dialogueTitle: "Hội thoại: Nhớ giữ gìn sức khỏe nhé!",
          dialogue: [
            { speaker: "A", zh: "小明今天怎么没来上课？", py: "Xiǎomíng jīntiān zěnme méi lái shàngkè?", vi: "Hôm nay sao Tiểu Minh không đến lớp?" },
            { speaker: "B", zh: "他生病了，正在家里休息呢。", py: "Tā shēngbìng le, zhèngzài jiālǐ xiūxi ne.", vi: "Cậu ấy bị ốm rồi, đang nghỉ ngơi ở nhà đấy." },
            { speaker: "A", zh: "最近天气变化很大，大家要多运动，保重身体！", py: "Zuìjìn tiānqì biànhuà hěn dà, dàjiā yào duō yùndòng, bǎozhòng shēntǐ!", vi: "Dạo này thời tiết thay đổi nhiều, mọi người nhớ vận động nhiều, giữ gìn sức khỏe nhé!" }
          ],
          grammar: [
            {
              title: "1. Diễn tả hành động đang xảy ra",
              formula: "Chủ ngữ + 正在 / 在 + Động từ + (呢)",
              explain: "Giống thì hiện tại tiếp diễn ('đang làm gì đó').",
              examples: [
                { zh: "别吵，弟弟正在写作业呢。", py: "Bié chǎo, dìdi zhèngzài xiě zuòyè ne.", vi: "Đừng ồn, em trai đang làm bài tập đấy." }
              ]
            },
            {
              title: "2. Cấu trúc 太…了 & Trợ từ đề nghị 吧",
              formula: "太 + Tính từ + 了 | Động từ + 一下 + 吧",
              explain: "太…了 biểu thị mức độ cao (quá... rồi); 吧 ở cuối câu tạo lời khuyên nhẹ nhàng, thân thiện.",
              examples: [
                { zh: "你太累了，快休息一下吧。", py: "Nǐ tài lèi le, kuài xiūxi yíxià ba.", vi: "Bạn mệt quá rồi, mau nghỉ một chút đi." }
              ]
            }
          ],
          clozeIds: ["c2_09"],
          scrambleIds: ["s2_02"],
          writingChars: ["休", "心", "乐"]
        },
        {
          id: "hsk2_b5",
          number: 5,
          title: "Bài 5: Câu phức Liên từ & Tổng ôn HSK 2",
          zhTitle: "复句表达与总复习",
          duration: "30 phút",
          goal: "Làm chủ 2 cặp liên từ quan trọng nhất HSK 2 (因为…所以…, 虽然…但是…) và hoàn thành bài thi HSK 2.",
          vocabIds: ["v2_16", "v2_17", "v2_18", "v2_19", "v2_21", "v2_23"],
          extraWords: [],
          dialogueTitle: "Hội thoại: Kiên trì học chữ Hán",
          dialogue: [
            { speaker: "A", zh: "虽然汉字很难，但是非常有意思！", py: "Suīrán Hànzì hěn nán, dànshì fēicháng yǒu yìsi!", vi: "Tuy chữ Hán rất khó, nhưng vô cùng thú vị!" },
            { speaker: "B", zh: "对啊！因为我每天都练习，所以已经能看懂很多短文了。", py: "Duì a! Yīnwèi wǒ měitiān dōu liànxí, suǒyǐ yǐjīng néng kàndǒng hěn duō duǎnwén le.", vi: "Đúng vậy! Vì mỗi ngày tôi đều luyện tập nên đã có thể đọc hiểu nhiều đoạn văn ngắn rồi." }
          ],
          grammar: [
            {
              title: "1. Cặp liên từ Nguyên nhân – Kết quả",
              formula: "因为 + Nguyên nhân，所以 + Kết quả",
              explain: "Khác tiếng Anh (không dùng because & so chung), tiếng Trung rất hay dùng CẢ HAI 因为…所以… trong cùng 1 câu.",
              examples: [
                { zh: "因为下雨，所以我没去公园。", py: "Yīnwèi xiàyǔ, suǒyǐ wǒ méi qù gōngyuán.", vi: "Vì trời mưa nên tôi không đi công viên." },
                { zh: "因为路上堵车，所以我迟到了十分钟。", py: "Yīnwèi lùshang dǔchē, suǒyǐ wǒ chídào le shí fēnzhōng.", vi: "Vì trên đường tắc xe nên tôi đến muộn 10 phút." }
              ]
            },
            {
              title: "2. Cặp liên từ Chuyển ngoặt (Tuy… nhưng…)",
              formula: "虽然 + Vế 1，但是 + Vế 2",
              explain: "Dùng đồng thời 虽然 và 但是 (hoặc 可是) để diễn tả sự tương phản.",
              examples: [
                { zh: "虽然这个词很长，但是很容易记住。", py: "Suīrán zhège cí hěn cháng, dànshì hěn róngyì jìzhù.", vi: "Tuy từ này rất dài, nhưng rất dễ nhớ." }
              ]
            }
          ],
          clozeIds: ["c2_02", "c2_08"],
          scrambleIds: ["s2_02", "s2_05"],
          readingIds: ["r2_01"],
          writingChars: ["因", "比", "贵"]
        }
      ]
    },

    HSK3: {
      id: "HSK3",
      code: "HSK 3",
      levelNum: 3,
      accentClass: "course-hsk3",
      badgeClass: "badge-red",
      title: "Giáo án HSK 3 — Trung cấp ngữ pháp & đọc hiểu",
      subtitle: "Chinh phục các cấu trúc then chốt của HSK 3: Câu chữ 把/被, bổ ngữ khả năng, 除了…以外, 越…越… và diễn đạt tự nhiên.",
      targetSummary: "600 từ trung cấp · 12 cấu trúc ăn điểm thi HSK 3 · Đọc hiểu dài",
      lessons: [
        {
          id: "hsk3_b1",
          number: 1,
          title: "Bài 1: Thói quen, Sức khỏe & Môi trường",
          zhTitle: "习惯与环境",
          duration: "30 phút",
          goal: "Diễn tả thói quen, sự ảnh hưởng (对…有影响), yêu cầu bắt buộc (必须) và dùng chuẩn trợ từ trạng ngữ 地.",
          vocabIds: ["v3_02", "v3_03", "v3_11", "v3_12", "v3_14", "v3_18"],
          extraWords: [],
          dialogueTitle: "Hội thoại: Thói quen sống lành mạnh",
          dialogue: [
            { speaker: "A", zh: "这里的学习环境真安静，坐地铁来也很方便。", py: "Zhèlǐ de xuéxí huánjìng zhēn ānjìng, zuò dìtiě lái yě hěn fāngbiàn.", vi: "Môi trường học tập ở đây thật yên tĩnh, đi tàu điện ngầm tới cũng rất tiện." },
            { speaker: "B", zh: "是啊，进图书馆必须保持安静，大家都在认真地学习。", py: "Shì a, jìn túshūguǎn bìxū bǎochí ānjìng, dàjiā dōu zài rènzhēn de xuéxí.", vi: "Đúng vậy, vào thư viện bắt buộc phải giữ yên lặng, mọi người đều đang học rất nghiêm túc." },
            { speaker: "A", zh: "不过晚上别熬夜，熬夜会影响身体健康。我已经习惯早起了。", py: "Búguò wǎnshang bié áoyè, áoyè huì yǐngxiǎng shēntǐ jiànkāng. Wǒ yǐjīng xíguàn zǎoqǐ le.", vi: "Nhưng buổi tối đừng thức khuya nhé, thức khuya sẽ ảnh hưởng sức khỏe. Tôi đã quen dậy sớm rồi." }
          ],
          grammar: [
            {
              title: "1. Phân biệt bộ ba 的 · 地 · 得 (Trọng tâm HSK 3)",
              formula: "Định ngữ + 的 + Danh từ | Trạng ngữ + 地 + Động từ | Động từ + 得 + Bổ ngữ",
              explain: "Mẹo cực dễ nhớ: trước Danh từ dùng 的, trước Động từ dùng 地, sau Động từ dùng 得!",
              examples: [
                { zh: "同学们都在认真地听老师讲课。", py: "Tóngxuémen dōu zài rènzhēn de tīng lǎoshī jiǎngkè.", vi: "Các bạn học đều đang chăm chú nghe thầy giảng bài." },
                { zh: "老师讲得很清楚。", py: "Lǎoshī jiǎng de hěn qīngchu.", vi: "Thầy giảng rất rõ ràng." }
              ]
            },
            {
              title: "2. Cấu trúc 对…有影响 & 必须",
              formula: "A + 对 + B + 有影响 | Chủ ngữ + 必须 + Động từ",
              explain: "必须 diễn tả điều kiện bắt buộc (mạnh hơn 应该 - nên).",
              examples: [
                { zh: "进图书馆必须保持安静。", py: "Jìn túshūguǎn bìxū bǎochí ānjìng.", vi: "Vào thư viện nhất định phải giữ yên tĩnh." }
              ]
            }
          ],
          clozeIds: ["c3_08"],
          scrambleIds: ["s3_05"],
          writingChars: ["习", "决"]
        },
        {
          id: "hsk3_b2",
          number: 2,
          title: "Bài 2: Phương pháp học, 越…越… & Bổ ngữ khả năng",
          zhTitle: "学习方法与提高",
          duration: "30 phút",
          goal: "Dùng bổ ngữ khả năng (看得清楚 / 看不清楚), cấu trúc tăng tiến 越…越…, phó từ 终于 & 其实.",
          vocabIds: ["v3_04", "v3_07", "v3_08", "v3_09", "v3_10", "v3_15", "v3_19", "v3_20"],
          extraWords: [],
          dialogueTitle: "Hội thoại: Bí quyết nâng cao trình độ",
          dialogue: [
            { speaker: "A", zh: "努力复习了半年，你终于通过了HSK三级考试！", py: "Nǔlì fùxí le bàn nián, nǐ zhōngyú tōngguò le HSK sānjí kǎoshì!", vi: "Chăm chỉ ôn tập nửa năm, cuối cùng bạn cũng đỗ kỳ thi HSK 3 rồi!" },
            { speaker: "B", zh: "其实刚开始我也觉得很难，但是中文越学越有意思。", py: "Qíshí gāng kāishǐ wǒ yě juéde hěn nán, dànshì Zhōngwén yuè xué yuè yǒu yìsi.", vi: "Thực ra lúc mới bắt đầu tôi cũng thấy rất khó, nhưng tiếng Trung càng học càng thú vị." },
            { speaker: "A", zh: "每天做练习确实能提高水平，遇到问题就马上解决。", py: "Měitiān zuò liànxí quèshí néng tígāo shuǐpíng, yùdào wèntí jiù mǎshàng jiějué.", vi: "Mỗi ngày làm bài tập quả thực có thể nâng cao trình độ, gặp vấn đề là giải quyết ngay." }
          ],
          grammar: [
            {
              title: "1. Cấu trúc tăng tiến 越…越… (Càng… càng…)",
              formula: "Chủ ngữ + 越 + A + 越 + B",
              explain: "Diễn tả mức độ B thay đổi tăng dần theo sự phát triển của A.",
              examples: [
                { zh: "中文越学越有意思。", py: "Zhōngwén yuè xué yuè yǒu yìsi.", vi: "Tiếng Trung càng học càng thú vị." },
                { zh: "雨越下越大，我们打车回去吧。", py: "Yǔ yuè xià yuè dà, wǒmen dǎchē huíqù ba.", vi: "Mưa càng rơi càng to, chúng ta gọi taxi về nhé." }
              ]
            },
            {
              title: "2. Bổ ngữ khả năng (V + 得 / 不 + Kết quả)",
              formula: "Khẳng định: V + 得 + Kết quả | Phủ định: V + 不 + Kết quả",
              explain: "Biểu thị có đủ điều kiện/khả năng đạt được kết quả hành động hay không (vd: 看得清楚 / 看不清楚, 听得懂 / 听不懂).",
              examples: [
                { zh: "我坐得太远，看不清楚。", py: "Wǒ zuò de tài yuǎn, kàn bu qīngchu.", vi: "Tôi ngồi xa quá, nhìn không rõ." }
              ]
            }
          ],
          clozeIds: ["c3_05", "c3_07", "c3_10"],
          scrambleIds: ["s3_04"],
          readingIds: ["r3_01"],
          writingChars: ["习", "决"]
        },
        {
          id: "hsk3_b3",
          number: 3,
          title: "Bài 3: Quan điểm, Điều kiện 如果 & 除了…以外",
          zhTitle: "决定与文化",
          duration: "30 phút",
          goal: "Thành thạo 3 mẫu câu dài ăn điểm HSK 3: 除了…以外, 如果…就… và 对…感兴趣.",
          vocabIds: ["v3_01", "v3_06", "v3_13", "v3_16", "v3_17"],
          extraWords: [],
          dialogueTitle: "Hội thoại: Kế hoạch du học & Sở thích văn hóa",
          dialogue: [
            { speaker: "A", zh: "我决定明年去上海留学，我对中国传统文化非常感兴趣。", py: "Wǒ juédìng míngnián qù Shànghǎi liúxué, wǒ duì Zhōngguó chuántǒng wénhuà fēicháng gǎn xìngqù.", vi: "Tôi quyết định năm sau đi Thượng Hải du học, tôi rất hứng thú với văn hóa truyền thống Trung Quốc." },
            { speaker: "B", zh: "我完全同意你的决定！除了汉语以外，你还会说英语吗？", py: "Wǒ wánquán tóngyì nǐ de juédìng! Chúle Hànyǔ yǐwài, nǐ hái huì shuō Yīngyǔ ma?", vi: "Tôi hoàn toàn đồng ý với quyết định của bạn! Ngoài tiếng Hán ra bạn còn biết nói tiếng Anh không?" },
            { speaker: "A", zh: "会的。如果你有不懂的地方，就随时问我。", py: "Huì de. Rúguǒ nǐ yǒu bù dǒng de dìfang, jiù suíshí wèn wǒ.", vi: "Biết chứ. Nếu bạn có chỗ nào chưa hiểu thì cứ hỏi tôi bất cứ lúc nào." }
          ],
          grammar: [
            {
              title: "1. Cấu trúc 除了…以外 (Ngoài… ra / Trừ… ra)",
              formula: "除了 + A + (以外)，还 / 也 + B (Bổ sung) | 除了 + A + (以外)，都… (Loại trừ)",
              explain: "Nhìn phó từ ở vế 2 để biết nghĩa: đi với 还/也 là 'ngoài A còn có B'; đi với 都 là 'trừ A ra tất cả đều...'.",
              examples: [
                { zh: "除了汉语以外，我还会说英语。", py: "Chúle Hànyǔ yǐwài, wǒ hái huì shuō Yīngyǔ.", vi: "Ngoài tiếng Hán ra, tôi còn biết nói tiếng Anh." },
                { zh: "除了星期天以外，我每天都要早起上班。", py: "Chúle xīngqītiān yǐwài, wǒ měitiān dōu yào zǎoqǐ shàngbān.", vi: "Trừ Chủ nhật ra, ngày nào tôi cũng phải dậy sớm đi làm." }
              ]
            },
            {
              title: "2. Điều kiện 如果…就… & Hứng thú 对…感兴趣",
              formula: "如果 + Giả thiết，Chủ ngữ + 就 + Kết quả | A + 对 + B + 感兴趣",
              explain: "Phó từ 就 đặt NGAY SAU chủ ngữ vế 2.",
              examples: [
                { zh: "如果明天不下雨，我们就去爬山。", py: "Rúguǒ míngtiān bú xiàyǔ, wǒmen jiù qù páshān.", vi: "Nếu ngày mai không mưa thì chúng ta đi leo núi." },
                { zh: "我对中国书法非常感兴趣。", py: "Wǒ duì Zhōngguó shūfǎ fēicháng gǎn xìngqù.", vi: "Tôi vô cùng hứng thú với thư pháp Trung Quốc." }
              ]
            }
          ],
          clozeIds: ["c3_04", "c3_06", "c3_09"],
          scrambleIds: ["s3_03", "s3_05", "s3_06"],
          writingChars: ["决", "把"]
        },
        {
          id: "hsk3_b4",
          number: 4,
          title: "Bài 4: Câu chữ 把, Câu bị động 被 & Cảm xúc",
          zhTitle: "把字句与被字句",
          duration: "35 phút",
          goal: "Nắm chắc 2 đỉnh cao ngữ pháp HSK 3 (câu chữ 把 và câu bị động 被) cùng cách phân biệt 有点儿 vs 一点儿.",
          vocabIds: ["v3_05", "v3_21", "v3_22", "v3_23", "v3_24"],
          extraWords: [
            { id: "h3b4_e1", level: "HSK3", topic: "Ngữ pháp", hanzi: "把", pinyin: "bǎ", meaning: "đem, lấy (câu chữ 把)", pos: "Giới từ", example: "请把窗户关上。", exPinyin: "Qǐng bǎ chuānghu guānshàng.", exVi: "Làm ơn đóng cửa sổ lại.", tip: "Sau động từ trong câu chữ 把 phải có bổ ngữ (như 关上, 放在, 吃完)!" },
            { id: "h3b4_e2", level: "HSK3", topic: "Ngữ pháp", hanzi: "被", pinyin: "bèi", meaning: "bị, được (câu bị động)", pos: "Giới từ", example: "我的雨伞被弟弟拿走了。", exPinyin: "Wǒ de yǔsǎn bèi dìdi názǒu le.", exVi: "Cái ô của tôi bị em trai cầm đi rồi.", tip: "Khác với 把: chủ ngữ là đối tượng CHỊU tác động." }
          ],
          dialogueTitle: "Hội thoại: Cơn mưa bất ngờ",
          dialogue: [
            { speaker: "A", zh: "天突然下起大雨来了！请把窗户关上吧。", py: "Tiān tūrán xià qǐ dàyǔ lái le! Qǐng bǎ chuānghu guānshàng ba.", vi: "Trời đột nhiên đổ mưa to rồi! Làm ơn đóng cửa sổ lại đi." },
            { speaker: "B", zh: "糟糕，我的雨伞被弟弟拿走了，这双鞋也有点儿小。", py: "Zāogāo, wǒ de yǔsǎn bèi dìdi názǒu le, zhè shuāng xié yě yǒudiǎnr xiǎo.", vi: "Hỏng rồi, cái ô của tôi bị em trai cầm đi mất, đôi giày này cũng hơi chật." },
            { speaker: "A", zh: "别担心，也别难过！我这里还有一把伞，你先拿去用吧。", py: "Bié dānxīn, yě bié nánguò! Wǒ zhèlǐ hái yǒu yì bǎ sǎn, nǐ xiān ná qù yòng ba.", vi: "Đừng lo lắng, cũng đừng buồn! Tôi ở đây còn một chiếc ô nữa, bạn cứ lấy dùng trước đi." }
          ],
          grammar: [
            {
              title: "1. Câu chữ 把 (Xử lý & di chuyển tân ngữ)",
              formula: "Chủ ngữ + 把 + Tân ngữ xác định + Động từ + Thành phần khác (在/上/完/了...)",
              explain: "Nhấn mạnh kết quả tác động lên một vật/người cụ thể. KHÔNG được dùng động từ trơ trụi ở cuối câu!",
              examples: [
                { zh: "请把这杯咖啡放在桌子上。", py: "Qǐng bǎ zhè bēi kāfēi fàngzài zhuōzi shàng.", vi: "Làm ơn đặt ly cà phê này lên trên bàn." },
                { zh: "请把窗户关上。", py: "Qǐng bǎ chuānghu guānshàng.", vi: "Làm ơn đóng cửa sổ lại." }
              ]
            },
            {
              title: "2. Câu bị động 被 & Phân biệt 有点儿 / 一点儿",
              formula: "Đối tượng bị tác động + 被 + (Người gây ra) + Động từ + Kết quả",
              explain: "有点儿 đứng TRƯỚC tính từ (mang nghĩa hơi phàn nàn: 有点儿小, 有点儿贵); còn 一点儿 đứng SAU tính từ (大一点儿 = to hơn chút).",
              examples: [
                { zh: "桌子上的蛋糕被小猫吃掉了。", py: "Zhuōzi shàng de dàngāo bèi xiǎo māo chīdiào le.", vi: "Bánh kem trên bàn bị mèo con ăn mất rồi." },
                { zh: "这双鞋有点儿小。", py: "Zhè shuāng xié yǒudiǎnr xiǎo.", vi: "Đôi giày này hơi nhỏ một chút." }
              ]
            }
          ],
          clozeIds: ["c3_01", "c3_02", "c3_03"],
          scrambleIds: ["s3_01", "s3_02"],
          writingChars: ["把", "决"]
        },
        {
          id: "hsk3_b5",
          number: 5,
          title: "Bài 5: Tổng ôn & Chinh phục đề thi HSK 3",
          zhTitle: "HSK 3 综合冲刺",
          duration: "35 phút",
          goal: "Hệ thống hóa toàn bộ từ vựng & cấu trúc ngữ pháp HSK 3, rà soát các cặp dễ nhầm và luyện đề tổng hợp.",
          vocabIds: ["v3_01", "v3_03", "v3_04", "v3_07", "v3_13", "v3_16", "v3_17", "v3_19", "v3_20", "v3_22"],
          extraWords: [],
          dialogueTitle: "Tình huống tổng hợp: Phỏng vấn & Định hướng",
          dialogue: [
            { speaker: "A", zh: "经理对这次的结果非常满意，大家都很关心你的新项目。", py: "Jīnglǐ duì zhè cì de jiéguǒ fēicháng mǎnyì, dàjiā dōu hěn guānxīn nǐ de xīn xiàngmù.", vi: "Giám đốc rất hài lòng với kết quả lần này, mọi người đều rất quan tâm dự án mới của bạn." },
            { speaker: "B", zh: "谢谢大家的支持！其实只要认真准备，任何困难都能解决。", py: "Xièxie dàjiā de zhīchí! Qíshí zhǐyào rènzhēn zhǔnbèi, rènhé kùnnan dōu néng jiějué.", vi: "Cảm ơn sự ủng hộ của mọi người! Thực ra chỉ cần chuẩn bị nghiêm túc thì khó khăn nào cũng giải quyết được." }
          ],
          grammar: [
            {
              title: "Bảng đối chiếu nhanh 4 cặp dễ nhầm nhất HSK 3",
              formula: "把 (chủ động xử lý) ↔ 被 (bị động) | 有点儿+Adj ↔ Adj+一点儿 | 的+N / 地+V / V+得 | 除了…还 ↔ 除了…都",
              explain: "Ôn kỹ 4 cặp này giúp bạn ăn trọn phần điền từ và sắp xếp câu trong đề thi HSK 3 thực tế!",
              examples: [
                { zh: "除了周末以外，我每天都认真地复习汉语。", py: "Chúle zhōumò yǐwài, wǒ měitiān dōu rènzhēn de fùxí Hànyǔ.", vi: "Trừ cuối tuần ra, ngày nào tôi cũng nghiêm túc ôn tập tiếng Hán." }
              ]
            }
          ],
          clozeIds: ["c3_01", "c3_03", "c3_05", "c3_08", "c3_10"],
          scrambleIds: ["s3_01", "s3_03", "s3_06"],
          readingIds: ["r3_01"],
          writingChars: ["把", "决", "习"]
        }
      ]
    }
  };

  function getLessonWords(lesson) {
    const base = window.HANYU_DATA.VOCAB;
    const picked = (lesson.vocabIds || [])
      .map((id) => base.find((w) => w.id === id))
      .filter(Boolean);
    return picked.concat(lesson.extraWords || []);
  }

  function getLessonCloze(lesson) {
    const all = window.HANYU_DATA.CLOZE_EXERCISES;
    return (lesson.clozeIds || [])
      .map((id) => all.find((c) => c.id === id))
      .filter(Boolean);
  }

  function getLessonScramble(lesson) {
    const all = window.HANYU_DATA.SCRAMBLE_EXERCISES;
    return (lesson.scrambleIds || [])
      .map((id) => all.find((s) => s.id === id))
      .filter(Boolean);
  }

  function getLessonReadings(lesson) {
    const all = window.HANYU_DATA.READING_PASSAGES;
    return (lesson.readingIds || [])
      .map((id) => all.find((r) => r.id === id))
      .filter(Boolean);
  }

  return {
    COURSES,
    getLessonWords,
    getLessonCloze,
    getLessonScramble,
    getLessonReadings
  };
})();
