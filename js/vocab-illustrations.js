/* ==========================================================================
   Tiếng Trung San San — Hệ thống Minh họa Ảnh Thật & Vector 3D Cao Cấp
   - 33 bộ ảnh chân thực chuẩn studio (480×352 JPEG siêu nhẹ) ánh xạ 265+ từ cụ thể
   - Đồ họa vector nổi khối 3D (gradient đa tầng, bóng đổ mềm, ánh phản chiếu)
     cho số đếm, màu sắc, phương hướng, cảm xúc và từ vựng trừu tượng/ngữ pháp
   - Tự động dự phòng mượt mà khi mất mạng (không bao giờ hiện ảnh vỡ)
   ========================================================================== */

window.HANYU_ILLUST = (function () {
  let uid = 0;
  const nextId = (prefix) => `${prefix}_${++uid}`;

  const esc = (s) =>
    String(s == null ? "" : s)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");

  // 33 khung cảnh ảnh thật chuẩn biên tập (assets/vocab/<slug>.jpg) kèm tọa độ lấy khung (pos)
  const PHOTO_SCENES = {
    apple:           { src: "assets/vocab/apple.jpg",           bg: "#F6EAE7", pos: "center 52%" },
    watermelon:      { src: "assets/vocab/watermelon.jpg",      bg: "#EAF4EE", pos: "center 52%" },
    fruits:          { src: "assets/vocab/fruits.jpg",          bg: "#F7EFE6", pos: "center 50%" },
    tea:             { src: "assets/vocab/tea.jpg",             bg: "#EDF3EC", pos: "center 52%" },
    coffee:          { src: "assets/vocab/coffee.jpg",          bg: "#EFE7DF", pos: "center 50%" },
    rice_meal:       { src: "assets/vocab/rice_meal.jpg",       bg: "#F4ECE4", pos: "center 50%" },
    noodles:         { src: "assets/vocab/noodles.jpg",         bg: "#F3EAE0", pos: "center 50%" },
    dumplings:       { src: "assets/vocab/dumplings.jpg",       bg: "#F2ECE4", pos: "center 50%" },
    hotpot:          { src: "assets/vocab/hotpot.jpg",          bg: "#F4E5DF", pos: "center 48%" },
    cake:            { src: "assets/vocab/cake.jpg",            bg: "#F8ECEE", pos: "center 52%" },
    bread_milk:      { src: "assets/vocab/bread_milk.jpg",      bg: "#F5EFE6", pos: "center 50%" },
    juice:           { src: "assets/vocab/juice.jpg",           bg: "#F9EFE4", pos: "center 55%" },
    cat:             { src: "assets/vocab/cat.jpg",             bg: "#F4EDE6", pos: "center 28%" },
    dog:             { src: "assets/vocab/dog.jpg",             bg: "#ECF2E8", pos: "center 28%" },
    panda:           { src: "assets/vocab/panda.jpg",           bg: "#E6EFE6", pos: "center 25%" },
    bird:            { src: "assets/vocab/bird.jpg",            bg: "#EAF1F6", pos: "center 35%" },
    fish:            { src: "assets/vocab/fish.jpg",            bg: "#E4F1F2", pos: "center 50%" },
    horse:           { src: "assets/vocab/horse.jpg",           bg: "#EAF1E7", pos: "center 36%" },
    spring_park:     { src: "assets/vocab/spring_park.jpg",     bg: "#ECF2EC", pos: "center 48%" },
    rain_umbrella:   { src: "assets/vocab/rain_umbrella.jpg",   bg: "#E7ECEF", pos: "center 50%" },
    snow_winter:     { src: "assets/vocab/snow_winter.jpg",     bg: "#E6EDF4", pos: "center 46%" },
    mountain_autumn: { src: "assets/vocab/mountain_autumn.jpg", bg: "#ECEEE7", pos: "center 46%" },
    beach_sea:       { src: "assets/vocab/beach_sea.jpg",       bg: "#E6F1F7", pos: "center 55%" },
    airplane_travel: { src: "assets/vocab/airplane_travel.jpg", bg: "#E7F0FA", pos: "center 48%" },
    train_city:      { src: "assets/vocab/train_city.jpg",      bg: "#E9EFF6", pos: "center 50%" },
    bicycle_sport:   { src: "assets/vocab/bicycle_sport.jpg",   bg: "#EBF2EA", pos: "center 52%" },
    china_beijing:   { src: "assets/vocab/china_beijing.jpg",   bg: "#EAEFF5", pos: "center 38%" },
    school_books:    { src: "assets/vocab/school_books.jpg",    bg: "#F3ECE3", pos: "center 54%" },
    cozy_home:       { src: "assets/vocab/cozy_home.jpg",       bg: "#F4EFE8", pos: "center 52%" },
    tech_gadgets:    { src: "assets/vocab/tech_gadgets.jpg",    bg: "#EFECE7", pos: "center 50%" },
    fashion_shop:    { src: "assets/vocab/fashion_shop.jpg",    bg: "#F4EFEA", pos: "center 50%" },
    hospital_health: { src: "assets/vocab/hospital_health.jpg", bg: "#EDF3F4", pos: "center 16%" },
    friends_people:  { src: "assets/vocab/friends_people.jpg",  bg: "#F2ECE6", pos: "center 24%" }
  };

  // Ánh xạ ~225 từ vựng cụ thể sát nghĩa nhất sang 33 khung cảnh ảnh thật
  const PHOTO_GROUPS = {
    apple: ["苹果"],
    watermelon: ["西瓜", "甜"],
    fruits: ["水果", "香蕉", "葡萄", "新鲜"],
    tea: ["茶", "杯子", "水", "谢谢"],
    coffee: ["咖啡"],
    rice_meal: ["米饭", "菜", "饭馆", "早饭", "午饭", "晚饭", "碗", "筷子", "汤", "饿", "羊肉"],
    noodles: ["面条"],
    dumplings: ["吃", "饺子", "包子"],
    hotpot: ["火锅", "辣", "火"],
    cake: ["蛋糕", "生日", "巧克力", "糖"],
    bread_milk: ["面包", "牛奶", "鸡蛋"],
    juice: ["喝", "果汁", "啤酒", "渴"],
    cat: ["猫", "可爱"],
    dog: ["狗"],
    panda: ["熊猫"],
    bird: ["鸟"],
    fish: ["鱼"],
    horse: ["马"],
    spring_park: ["公园", "春天", "花", "树", "草", "木", "环境", "保护", "季节", "漂亮", "太阳", "晴", "日"],
    rain_umbrella: ["下雨", "伞", "阴", "天气", "云", "刮风"],
    snow_winter: ["下雪", "冬天", "冷", "月亮", "月", "晚上"],
    mountain_autumn: ["山", "爬山", "秋天"],
    beach_sea: ["海", "夏天", "热", "游泳", "船"],
    airplane_travel: ["飞机", "机场", "旅游", "护照", "行李箱", "票"],
    train_city: [
      "火车站", "火车", "地铁", "公共汽车", "出租车", "城市", "街道", "路",
      "桥", "地图", "公司", "电梯", "银行", "工作", "上班", "下班", "忙", "热闹"
    ],
    bicycle_sport: ["自行车", "运动", "跑步", "锻炼", "踢足球", "打篮球", "走", "玩", "快", "慢"],
    china_beijing: ["中国", "北京", "汉语", "文化", "历史", "门"],
    school_books: [
      "学校", "教室", "图书馆", "书", "学习", "文", "字", "词典",
      "铅笔", "书包", "作业", "考试", "课", "毕业", "读", "写", "复习",
      "练习", "黑板", "数学", "成绩", "故事", "画", "画画", "信", "问题",
      "老师", "懂", "知道", "记得", "认真", "努力", "进步", "聪明",
      "经验", "办法", "计划"
    ],
    cozy_home: [
      "房间", "家", "宾馆", "桌子", "椅子", "床", "窗户", "灯", "厨房",
      "冰箱", "空调", "住", "回", "坐", "睡觉", "睡", "休息", "起床",
      "舒服", "安静", "干净", "打扫", "洗", "洗澡", "刷牙", "洗手间", "累"
    ],
    tech_gadgets: [
      "电脑", "手机", "电视", "电影", "手表", "照相机", "耳机", "打电话",
      "喂", "上网", "拍照", "照片", "新闻", "报纸", "音乐", "唱歌", "听",
      "看", "看见", "眼睛", "时间", "现在", "小时", "分钟", "点", "清楚"
    ],
    fashion_shop: [
      "衣服", "裙子", "裤子", "鞋", "帽子", "眼镜", "商店", "超市", "买",
      "卖", "钱", "多少钱", "块", "钱包", "钥匙", "礼物", "穿", "东西",
      "贵", "便宜", "新", "颜色", "送", "借"
    ],
    hospital_health: ["医院", "医生", "药", "生病", "感冒", "发烧", "健康", "照顾", "检查", "安全"],
    friends_people: [
      "朋友", "同学", "学生", "人", "大家", "我们", "你好",
      "高兴", "快乐", "笑", "爱", "喜欢", "聊天", "见面", "结婚",
      "欢迎", "跳舞", "热情", "认识", "满意", "成功", "一起"
    ]
  };

  const WORD_PHOTO = {};
  Object.keys(PHOTO_GROUPS).forEach((slug) => {
    PHOTO_GROUPS[slug].forEach((hz) => {
      WORD_PHOTO[hz] = slug;
    });
  });

  // Bảng màu gradient chiều sâu cho minh họa vector nổi khối 3D (từ trừu tượng/ngữ pháp/số/màu)
  const PALETTE = {
    rose:   { bg1: "#FFF5F5", bg2: "#FDE2E1", glow: "#F87171", ink: "#B91C1C", soft: "#FECACA" },
    amber:  { bg1: "#FFFDF2", bg2: "#FDECC8", glow: "#FBBF24", ink: "#B45309", soft: "#FDE68A" },
    jade:   { bg1: "#F2FCF7", bg2: "#D1FAE5", glow: "#34D399", ink: "#15803D", soft: "#A7F3D0" },
    sky:    { bg1: "#F3F8FF", bg2: "#DBEAFE", glow: "#60A5FA", ink: "#1D4ED8", soft: "#BFDBFE" },
    navy:   { bg1: "#F4F6FB", bg2: "#DCE5F5", glow: "#64748B", ink: "#1E3A5F", soft: "#CBD5E1" },
    indigo: { bg1: "#F5F5FF", bg2: "#E0E7FF", glow: "#818CF8", ink: "#4338CA", soft: "#C7D2FE" },
    peach:  { bg1: "#FFF7F0", bg2: "#FFDFC2", glow: "#FB923C", ink: "#C2410C", soft: "#FED7AA" },
    violet: { bg1: "#F8F5FF", bg2: "#EAE2FF", glow: "#A78BFA", ink: "#6D28D9", soft: "#DDD6FE" },
    teal:   { bg1: "#F2FDFB", bg2: "#CCFBF1", glow: "#2DD4BF", ink: "#0F766E", soft: "#99F6E4" }
  };

  function wrap3D(paletteKey, buildBody) {
    const p = PALETTE[paletteKey] || PALETTE.navy;
    const bgId = nextId("vg");
    const orbId = nextId("vo");
    const shId = nextId("vs");
    const body = typeof buildBody === "function" ? buildBody(p, shId) : buildBody;

    return {
      bg: p.bg1,
      svg: `<svg class="vocab-illust-svg" viewBox="0 0 160 116" xmlns="http://www.w3.org/2000/svg" role="img" aria-hidden="true">
        <defs>
          <linearGradient id="${bgId}" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="${p.bg1}"/>
            <stop offset="100%" stop-color="${p.bg2}"/>
          </linearGradient>
          <radialGradient id="${orbId}" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stop-color="${p.glow}" stop-opacity="0.28"/>
            <stop offset="100%" stop-color="${p.glow}" stop-opacity="0"/>
          </radialGradient>
          <filter id="${shId}" x="-18%" y="-18%" width="136%" height="145%">
            <feDropShadow dx="0" dy="5" stdDeviation="4.5" flood-color="#0F172A" flood-opacity="0.16"/>
          </filter>
        </defs>
        <rect width="160" height="116" fill="url(#${bgId})"/>
        <circle cx="132" cy="18" r="46" fill="url(#${orbId})"/>
        <circle cx="24" cy="102" r="38" fill="url(#${orbId})"/>
        <circle cx="22" cy="20" r="1.4" fill="${p.ink}" opacity="0.14"/>
        <circle cx="32" cy="20" r="1.4" fill="${p.ink}" opacity="0.1"/>
        <circle cx="138" cy="96" r="1.6" fill="${p.ink}" opacity="0.14"/>
        <circle cx="128" cy="96" r="1.6" fill="${p.ink}" opacity="0.1"/>
        ${body}
      </svg>`
    };
  }

  // Số đếm: Con dấu triện son đá ngọc nổi khối 3D + huy hiệu số Ả Rập ánh kim
  const NUM_MAP = {
    "零": "0", "一": "1", "二": "2", "两": "2", "三": "3", "四": "4",
    "五": "5", "六": "6", "七": "7", "八": "8", "九": "9", "十": "10",
    "百": "100", "千": "1K", "万": "1W"
  };

  function renderNumberArt(hanzi, digit) {
    const gSeal = nextId("ns");
    const gBadge = nextId("nb");
    return wrap3D("rose", (p, shId) => `
      <defs>
        <linearGradient id="${gSeal}" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#E1463E"/>
          <stop offset="55%" stop-color="#C83E37"/>
          <stop offset="100%" stop-color="#8F1D18"/>
        </linearGradient>
        <linearGradient id="${gBadge}" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#3B5B92"/>
          <stop offset="100%" stop-color="#1E3359"/>
        </linearGradient>
      </defs>
      <ellipse cx="80" cy="100" rx="34" ry="5.5" fill="#7F1D1D" opacity="0.15"/>
      <g filter="url(#${shId})">
        <rect x="44" y="18" width="72" height="78" rx="16" fill="url(#${gSeal})"/>
        <rect x="45.5" y="19.5" width="69" height="36" rx="14.5" fill="#FFFFFF" opacity="0.12"/>
        <rect x="51" y="25" width="58" height="64" rx="10" fill="none" stroke="#FDE68A" stroke-width="1.5" stroke-dasharray="4 2.5" opacity="0.72"/>
        <text x="80" y="68" text-anchor="middle" font-size="38" font-weight="700" fill="#FFFDF9" font-family="serif">${esc(hanzi)}</text>
      </g>
      <g filter="url(#${shId})">
        <circle cx="115" cy="27" r="16" fill="url(#${gBadge})" stroke="#FFFDF9" stroke-width="2.4"/>
        <text x="115" y="32" text-anchor="middle" font-size="${digit.length >= 3 ? 11 : 13.5}" font-weight="800" fill="#FDE047">${esc(digit)}</text>
      </g>
    `);
  }

  // Màu sắc: Viên ngọc sứ 3D bóng mượt có ánh sáng phản chiếu thực tế
  const COLOR_SPHERES = {
    "红": { pal: "rose",   hi: "#FCA5A5", mid: "#DC2626", deep: "#7F1D1D", txt: "#FFFFFF" },
    "白": { pal: "navy",   hi: "#FFFFFF", mid: "#F1F5F9", deep: "#CBD5E1", txt: "#334155" },
    "黑": { pal: "navy",   hi: "#64748B", mid: "#1E293B", deep: "#020617", txt: "#FFFFFF" },
    "蓝": { pal: "sky",    hi: "#93C5FD", mid: "#2563EB", deep: "#1E3A8A", txt: "#FFFFFF" },
    "绿": { pal: "jade",   hi: "#86EFAC", mid: "#16A34A", deep: "#14532D", txt: "#FFFFFF" },
    "黄": { pal: "amber",  hi: "#FEF08A", mid: "#F59E0B", deep: "#B45309", txt: "#FFFFFF" }
  };

  function renderColorArt(hanzi) {
    const c = COLOR_SPHERES[hanzi];
    const gOrb = nextId("cs");
    return wrap3D(c.pal, (p, shId) => `
      <defs>
        <radialGradient id="${gOrb}" cx="35%" cy="30%" r="70%">
          <stop offset="0%" stop-color="${c.hi}"/>
          <stop offset="48%" stop-color="${c.mid}"/>
          <stop offset="100%" stop-color="${c.deep}"/>
        </radialGradient>
      </defs>
      <ellipse cx="80" cy="96" rx="30" ry="6.5" fill="#0F172A" opacity="0.16"/>
      <g filter="url(#${shId})">
        <circle cx="80" cy="56" r="35" fill="url(#${gOrb})"/>
        <ellipse cx="67" cy="40" rx="11" ry="6.5" fill="#FFFFFF" opacity="0.38" transform="rotate(-28 67 40)"/>
        <text x="80" y="66" text-anchor="middle" font-size="30" font-weight="700" fill="${c.txt}" font-family="serif">${esc(hanzi)}</text>
      </g>
    `);
  }

  // Phương vị & không gian: La bàn thủy tinh nổi khối 3D
  const DIR_MAP = {
    "上面": { angle: 0,   label: "TRÊN" },
    "下面": { angle: 180, label: "DƯỚI" },
    "左边": { angle: 270, label: "TRÁI" },
    "右边": { angle: 90,  label: "PHẢI" },
    "前面": { angle: 0,   label: "TRƯỚC" },
    "后面": { angle: 180, label: "SAU" },
    "东":   { angle: 90,  label: "ĐÔNG" },
    "西":   { angle: 270, label: "TÂY" },
    "南":   { angle: 180, label: "NAM" },
    "北":   { angle: 0,   label: "BẮC" },
    "里面": { angle: null, label: "TRONG" },
    "旁边": { angle: 90,  label: "BÊN CẠNH" }
  };

  function renderDirectionArt(hanzi) {
    const d = DIR_MAP[hanzi];
    const gRing = nextId("dr");
    const pointer = d.angle === null
      ? `<circle cx="80" cy="56" r="10" fill="#C83E37" opacity="0.18"/><circle cx="80" cy="56" r="4.5" fill="#C83E37"/>`
      : `<g transform="rotate(${d.angle} 80 56)">
           <polygon points="80,22 86,34 74,34" fill="#C83E37"/>
         </g>`;
    return wrap3D("teal", (p, shId) => `
      <defs>
        <linearGradient id="${gRing}" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#FFFFFF"/>
          <stop offset="100%" stop-color="#E2E8F0"/>
        </linearGradient>
      </defs>
      <ellipse cx="80" cy="99" rx="32" ry="5" fill="#0F766E" opacity="0.14"/>
      <g filter="url(#${shId})">
        <circle cx="80" cy="56" r="37" fill="url(#${gRing})" stroke="#0D9488" stroke-width="2.5"/>
        <circle cx="80" cy="56" r="29" fill="#FFFFFF" stroke="#CCFBF1" stroke-width="1.6"/>
        ${pointer}
        <text x="80" y="64" text-anchor="middle" font-size="${hanzi.length > 1 ? 21 : 28}" font-weight="700" fill="#0F766E" font-family="serif">${esc(hanzi)}</text>
      </g>
    `);
  }

  // Biểu cảm & khái niệm đối lập nổi khối 3D
  function renderSpecialArt(hanzi) {
    if (hanzi === "大" || hanzi === "高" || hanzi === "长" || hanzi === "多" || hanzi === "胖") {
      const gA = nextId("sa");
      return wrap3D("peach", (p, shId) => `
        <defs>
          <radialGradient id="${gA}" cx="35%" cy="30%" r="70%">
            <stop offset="0%" stop-color="#FB923C"/>
            <stop offset="55%" stop-color="#DC2626"/>
            <stop offset="100%" stop-color="#991B1B"/>
          </radialGradient>
        </defs>
        <ellipse cx="64" cy="95" rx="30" ry="5.5" fill="#7C2D12" opacity="0.16"/>
        <circle cx="118" cy="76" r="14" fill="#CBD5E1" opacity="0.85"/>
        <g filter="url(#${shId})">
          <circle cx="64" cy="56" r="34" fill="url(#${gA})"/>
          <ellipse cx="52" cy="41" rx="10" ry="6" fill="#FFFFFF" opacity="0.32" transform="rotate(-26 52 41)"/>
          <text x="64" y="66" text-anchor="middle" font-size="30" font-weight="700" fill="#FFFFFF" font-family="serif">${esc(hanzi)}</text>
        </g>
      `);
    }
    if (hanzi === "小" || hanzi === "矮" || hanzi === "短" || hanzi === "少" || hanzi === "瘦") {
      const gB = nextId("sb");
      return wrap3D("teal", (p, shId) => `
        <defs>
          <radialGradient id="${gB}" cx="35%" cy="30%" r="70%">
            <stop offset="0%" stop-color="#5EEAD4"/>
            <stop offset="55%" stop-color="#0D9488"/>
            <stop offset="100%" stop-color="#115E59"/>
          </radialGradient>
        </defs>
        <circle cx="56" cy="54" r="31" fill="#CBD5E1" opacity="0.65"/>
        <ellipse cx="108" cy="92" rx="16" ry="4" fill="#0F766E" opacity="0.16"/>
        <g filter="url(#${shId})">
          <circle cx="108" cy="69" r="20" fill="url(#${gB})"/>
          <ellipse cx="101" cy="60" rx="6" ry="3.5" fill="#FFFFFF" opacity="0.35" transform="rotate(-25 101 60)"/>
          <text x="108" y="76" text-anchor="middle" font-size="19" font-weight="700" fill="#FFFFFF" font-family="serif">${esc(hanzi)}</text>
        </g>
      `);
    }
    if (hanzi === "比") {
      return wrap3D("indigo", (p, shId) => `
        <g filter="url(#${shId})">
          <line x1="80" y1="24" x2="80" y2="92" stroke="#4338CA" stroke-width="4.5" stroke-linecap="round"/>
          <rect x="56" y="88" width="48" height="8" rx="4" fill="#312E81"/>
          <line x1="36" y1="40" x2="124" y2="30" stroke="#1E3A5F" stroke-width="3.8" stroke-linecap="round"/>
          <line x1="42" y1="40" x2="42" y2="62" stroke="#64748B" stroke-width="2"/>
          <line x1="118" y1="30" x2="118" y2="52" stroke="#64748B" stroke-width="2"/>
          <path d="M26 62 H58 A16 14 0 0 1 26 62 Z" fill="#F59E0B"/>
          <path d="M102 52 H134 A16 14 0 0 1 102 52 Z" fill="#10B981"/>
          <circle cx="80" cy="35" r="5" fill="#C83E37"/>
        </g>
      `);
    }
    if (hanzi === "难过" || hanzi === "哭" || hanzi === "担心" || hanzi === "害怕" || hanzi === "紧张") {
      const gSad = nextId("sd");
      return wrap3D("sky", (p, shId) => `
        <defs>
          <radialGradient id="${gSad}" cx="35%" cy="30%" r="70%">
            <stop offset="0%" stop-color="#DBEAFE"/>
            <stop offset="55%" stop-color="#60A5FA"/>
            <stop offset="100%" stop-color="#2563EB"/>
          </radialGradient>
        </defs>
        <ellipse cx="80" cy="96" rx="28" ry="5.5" fill="#1E3A8A" opacity="0.16"/>
        <g filter="url(#${shId})">
          <circle cx="80" cy="56" r="33" fill="url(#${gSad})"/>
          <ellipse cx="67" cy="40" rx="10" ry="5.5" fill="#FFFFFF" opacity="0.35" transform="rotate(-24 67 40)"/>
          <circle cx="68" cy="51" r="3.6" fill="#1E3A8A"/>
          <circle cx="92" cy="51" r="3.6" fill="#1E3A8A"/>
          <path d="M67 71 Q80 61 93 71" fill="none" stroke="#1E3A8A" stroke-width="3.4" stroke-linecap="round"/>
          <path d="M98 58 C98 58 104 66 104 70 A6 6 0 0 1 92 70 C92 66 98 58 98 58 Z" fill="#EFF6FF"/>
        </g>
      `);
    }
    if (hanzi === "生气") {
      const gAng = nextId("ag");
      return wrap3D("rose", (p, shId) => `
        <defs>
          <radialGradient id="${gAng}" cx="35%" cy="30%" r="70%">
            <stop offset="0%" stop-color="#FCA5A5"/>
            <stop offset="55%" stop-color="#EF4444"/>
            <stop offset="100%" stop-color="#991B1B"/>
          </radialGradient>
        </defs>
        <ellipse cx="80" cy="96" rx="28" ry="5.5" fill="#7F1D1D" opacity="0.16"/>
        <g filter="url(#${shId})">
          <circle cx="80" cy="56" r="33" fill="url(#${gAng})"/>
          <line x1="60" y1="45" x2="73" y2="51" stroke="#450A0A" stroke-width="3.4" stroke-linecap="round"/>
          <line x1="100" y1="45" x2="87" y2="51" stroke="#450A0A" stroke-width="3.4" stroke-linecap="round"/>
          <circle cx="68" cy="56" r="3.4" fill="#450A0A"/>
          <circle cx="92" cy="56" r="3.4" fill="#450A0A"/>
          <path d="M66 72 Q80 62 94 72" fill="none" stroke="#450A0A" stroke-width="3.2" stroke-linecap="round"/>
        </g>
      `);
    }
    return null;
  }

  // Minh họa nổi khối 3D theo Chủ đề cho từ trừu tượng / ngữ pháp / thời gian / dự phòng offline
  function renderTopicFallback(wordObj) {
    const t = String((wordObj && wordObj.topic) || "").toLowerCase();
    const hz = (wordObj && wordObj.hanzi) || "汉";
    const chars = Array.from(hz);
    const firstCh = chars[0] || "汉";

    if (t.includes("thời gian") || t.includes("số đếm") || ["今天", "明天", "昨天", "上午", "中午", "下午", "早上", "去年", "星期", "年", "号", "岁", "时候"].includes(hz)) {
      const gCal = nextId("tc");
      return wrap3D("sky", (p, shId) => `
        <defs>
          <linearGradient id="${gCal}" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stop-color="#2563EB"/>
            <stop offset="100%" stop-color="#1D4ED8"/>
          </linearGradient>
        </defs>
        <ellipse cx="80" cy="99" rx="38" ry="5" fill="#1E3A8A" opacity="0.14"/>
        <g filter="url(#${shId})">
          <rect x="36" y="22" width="88" height="72" rx="13" fill="#FFFFFF" stroke="#BFDBFE" stroke-width="1.8"/>
          <path d="M36 35 C36 27 42 22 49 22 H111 C118 22 124 27 124 35 V44 H36 Z" fill="url(#${gCal})"/>
          <rect x="53" y="15" width="7" height="16" rx="3.5" fill="#1E3A8A"/>
          <rect x="100" y="15" width="7" height="16" rx="3.5" fill="#1E3A8A"/>
          <text x="80" y="77" text-anchor="middle" font-size="${chars.length > 2 ? 22 : 28}" font-weight="700" fill="#1E3A5F" font-family="serif">${esc(hz.slice(0, 3))}</text>
        </g>
      `);
    }

    if (t.includes("ngữ pháp") || t.includes("liên từ") || t.includes("cấu trúc") || t.includes("phó từ")) {
      const gL = nextId("gl");
      const gR = nextId("gr");
      return wrap3D("indigo", (p, shId) => `
        <defs>
          <linearGradient id="${gL}" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="#6366F1"/><stop offset="100%" stop-color="#4338CA"/>
          </linearGradient>
          <linearGradient id="${gR}" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="#3B5B92"/><stop offset="100%" stop-color="#1E3359"/>
          </linearGradient>
        </defs>
        <g filter="url(#${shId})">
          <rect x="20" y="34" width="46" height="46" rx="13" fill="url(#${gL})"/>
          <rect x="94" y="34" width="46" height="46" rx="13" fill="url(#${gR})"/>
          <line x1="66" y1="57" x2="88" y2="57" stroke="#C83E37" stroke-width="4" stroke-linecap="round"/>
          <polygon points="84,50 95,57 84,64" fill="#C83E37"/>
          <text x="43" y="65" text-anchor="middle" font-size="22" font-weight="700" fill="#FFFFFF" font-family="serif">${esc(firstCh)}</text>
          <text x="117" y="65" text-anchor="middle" font-size="22" font-weight="700" fill="#FFFFFF" font-family="serif">${esc(chars[1] || "句")}</text>
        </g>
      `);
    }

    if (t.includes("động từ") || t.includes("hành động")) {
      const gAct = nextId("ga");
      return wrap3D("teal", (p, shId) => `
        <defs>
          <linearGradient id="${gAct}" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="#FFFFFF"/><stop offset="100%" stop-color="#F0FDFA"/>
          </linearGradient>
        </defs>
        <ellipse cx="80" cy="98" rx="32" ry="5" fill="#0F766E" opacity="0.14"/>
        <g filter="url(#${shId})">
          <circle cx="80" cy="56" r="35" fill="url(#${gAct})" stroke="#0D9488" stroke-width="2.6"/>
          <path d="M32 56 H43 M117 56 H130" stroke="#0D9488" stroke-width="3" stroke-linecap="round"/>
          <polygon points="126,50 137,56 126,62" fill="#0D9488"/>
          <text x="80" y="66" text-anchor="middle" font-size="${chars.length > 2 ? 20 : 28}" font-weight="700" fill="#0F766E" font-family="serif">${esc(hz.slice(0, 3))}</text>
        </g>
      `);
    }

    if (t.includes("cảm xúc") || t.includes("giao tiếp") || t.includes("đại từ") || t.includes("quan hệ")) {
      return wrap3D("violet", (p, shId) => `
        <ellipse cx="80" cy="98" rx="34" ry="5" fill="#5B21B6" opacity="0.14"/>
        <g filter="url(#${shId})">
          <rect x="30" y="22" width="100" height="58" rx="18" fill="#FFFFFF" stroke="#8B5CF6" stroke-width="2.4"/>
          <polygon points="56,80 46,95 72,80" fill="#FFFFFF" stroke="#8B5CF6" stroke-width="2.2" stroke-linejoin="round"/>
          <rect x="52" y="75" width="24" height="7" fill="#FFFFFF"/>
          <text x="80" y="61" text-anchor="middle" font-size="${chars.length > 2 ? 22 : 28}" font-weight="700" fill="#6D28D9" font-family="serif">${esc(hz.slice(0, 3))}</text>
        </g>
      `);
    }

    if (t.includes("tính từ") || t.includes("miêu tả")) {
      const gSt = nextId("st");
      return wrap3D("amber", (p, shId) => `
        <defs>
          <linearGradient id="${gSt}" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="#FEF08A"/>
            <stop offset="60%" stop-color="#FBBF24"/>
            <stop offset="100%" stop-color="#D97706"/>
          </linearGradient>
        </defs>
        <g filter="url(#${shId})">
          <polygon points="80,14 93,41 122,45 100,65 106,94 80,80 54,94 60,65 38,45 67,41" fill="url(#${gSt})" stroke="#B45309" stroke-width="1.8" stroke-linejoin="round"/>
          <text x="80" y="66" text-anchor="middle" font-size="${chars.length > 1 ? 20 : 26}" font-weight="700" fill="#78350F" font-family="serif">${esc(hz.slice(0, 2))}</text>
        </g>
      `);
    }

    // Mặc định: Thẻ ô chữ điền (米字格) nổi khối phong cách thư pháp truyền thống
    return wrap3D("navy", (p, shId) => `
      <ellipse cx="80" cy="100" rx="34" ry="5" fill="#1E3A5F" opacity="0.14"/>
      <g filter="url(#${shId})">
        <rect x="40" y="18" width="80" height="78" rx="14" fill="#FFFDF9" stroke="#C83E37" stroke-width="2.4"/>
        <line x1="80" y1="19" x2="80" y2="95" stroke="#FECACA" stroke-width="1.4" stroke-dasharray="4 3"/>
        <line x1="41" y1="57" x2="119" y2="57" stroke="#FECACA" stroke-width="1.4" stroke-dasharray="4 3"/>
        <line x1="46" y1="24" x2="114" y2="90" stroke="#FEE2E2" stroke-width="1" stroke-dasharray="3 3"/>
        <line x1="114" y1="24" x2="46" y2="90" stroke="#FEE2E2" stroke-width="1" stroke-dasharray="3 3"/>
        <text x="80" y="${chars.length > 2 ? 64 : 69}" text-anchor="middle" font-size="${chars.length > 2 ? 22 : chars.length === 2 ? 28 : 38}" font-weight="700" fill="#C83E37" font-family="serif">${esc(hz.slice(0, 3))}</text>
      </g>
    `);
  }

  function renderVectorArt(wordObj) {
    const hz = (wordObj && wordObj.hanzi) || "";
    if (NUM_MAP[hz] !== undefined) return renderNumberArt(hz, NUM_MAP[hz]);
    if (COLOR_SPHERES[hz]) return renderColorArt(hz);
    if (DIR_MAP[hz]) return renderDirectionArt(hz);
    const sp = renderSpecialArt(hz);
    if (sp) return sp;
    return renderTopicFallback(wordObj);
  }

  function getPhotoScene(hanzi) {
    const slug = WORD_PHOTO[hanzi];
    if (!slug || !PHOTO_SCENES[slug]) return null;
    return PHOTO_SCENES[slug];
  }

  function renderSvg(wordObj, extraClass = "") {
    const hz = (wordObj && wordObj.hanzi) || "";
    const meaning = (wordObj && wordObj.meaning) || hz;
    const photo = getPhotoScene(hz);

    if (photo) {
      const fallbackArt = renderTopicFallback(wordObj);
      const altText = meaning ? `${hz} — ${meaning}` : hz;
      const posStyle = photo.pos ? ` style="object-position:${photo.pos};"` : "";
      return `<div class="vocab-illust-box is-photo ${extraClass}" style="background:${photo.bg};">
        <img class="vocab-illust-photo"${posStyle} src="${photo.src}" alt="${esc(altText)}" loading="lazy" decoding="async" onerror="this.style.display='none'; if(this.nextElementSibling) this.nextElementSibling.style.display='block';" />
        <div class="vocab-illust-fallback" style="display:none; width:100%; height:100%;">${fallbackArt.svg}</div>
      </div>`;
    }

    const art = renderVectorArt(wordObj);
    return `<div class="vocab-illust-box is-vector ${extraClass}" style="background:${art.bg};">${art.svg}</div>`;
  }

  function hasPhoto(hanzi) {
    return !!getPhotoScene(hanzi);
  }

  function hasCustomArt(hanzi) {
    return !!(
      WORD_PHOTO[hanzi] ||
      NUM_MAP[hanzi] !== undefined ||
      COLOR_SPHERES[hanzi] ||
      DIR_MAP[hanzi]
    );
  }

  return { renderSvg, hasPhoto, hasCustomArt };
})();
