/* ==========================================================================
   Tiếng Trung San San — Thư viện Minh họa Vector Phẳng cho 235+ Từ vựng HSK 0–3
   SVG sắc nét 100%, hiển thị tức thì (offline & 4G/5G), không bao giờ lỗi ảnh.
   ========================================================================== */

window.HANYU_ILLUST = (function () {
  const esc = (s) =>
    String(s == null ? "" : s)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");

  // Bảng màu pastel trang nhã đồng bộ giao diện Tiếng Trung San San
  const BG = {
    rose: ["#FFF1F1", "#FEE2E2", "#C83E37"],
    amber: ["#FFFBEB", "#FEF3C7", "#D97706"],
    jade: ["#ECFDF5", "#D1FAE5", "#1E8E5A"],
    sky: ["#EFF6FF", "#DBEAFE", "#2563EB"],
    navy: ["#EEF2F9", "#DCE5F4", "#2B4677"],
    indigo: ["#EEF2FF", "#E0E7FF", "#4F46E5"],
    peach: ["#FFF5EE", "#FFEDD5", "#EA580C"],
    violet: ["#F5F3FF", "#EDE9FE", "#7C3AED"],
    teal: ["#F0FDFA", "#CCFBF1", "#0D9488"]
  };

  function wrap(bgKey, bodySvg) {
    const [c1, c2] = BG[bgKey] || BG.navy;
    return {
      bg: c1,
      svg: `<svg class="vocab-illust-svg" viewBox="0 0 120 88" xmlns="http://www.w3.org/2000/svg" role="img" aria-hidden="true">
      <rect width="120" height="88" rx="12" fill="${c1}"/>
      <circle cx="98" cy="18" r="24" fill="${c2}" opacity="0.65"/>
      <circle cx="18" cy="76" r="18" fill="${c2}" opacity="0.5"/>
      ${bodySvg}
    </svg>`
    };
  }

  // Minh họa riêng cho từng từ vựng cụ thể
  const ART = {
    // ===== ĂN UỐNG & ĐỒ UỐNG =====
    "吃": wrap("peach", `
      <ellipse cx="60" cy="64" rx="34" ry="11" fill="#FFFFFF" stroke="#EA580C" stroke-width="2.2"/>
      <path d="M36 58 C36 38 48 31 60 31 C72 31 84 38 84 58 Z" fill="#FEF3C7" stroke="#D97706" stroke-width="2.2"/>
      <path d="M52 33 Q60 24 68 33" fill="none" stroke="#D97706" stroke-width="2.2" stroke-linecap="round"/>
      <path d="M46 42 Q53 38 60 42 Q67 38 74 42" fill="none" stroke="#F59E0B" stroke-width="1.8" opacity="0.7"/>
      <path d="M49 21 Q47 15 51 11 M60 19 Q58 13 62 9 M71 21 Q69 15 73 11" stroke="#EA580C" stroke-width="2" stroke-linecap="round" fill="none" opacity="0.6"/>
    `),
    "喝": wrap("sky", `
      <line x1="68" y1="12" x2="61" y2="33" stroke="#C83E37" stroke-width="3" stroke-linecap="round"/>
      <path d="M42 29 H76 L71 73 H47 Z" fill="#FFFFFF" stroke="#2563EB" stroke-width="2.2" stroke-linejoin="round"/>
      <path d="M44 42 Q52 38 59 42 T74 42 L70 72 H48 Z" fill="#38BDF8"/>
      <circle cx="54" cy="54" r="2.6" fill="#E0F2FE"/>
      <circle cx="64" cy="61" r="2" fill="#E0F2FE"/>
      <path d="M88 30 C88 30 82 39 82 43 A6 6 0 0 0 94 43 C94 39 88 30 88 30 Z" fill="#0EA5E9"/>
    `),
    "苹果": wrap("rose", `
      <ellipse cx="60" cy="75" rx="22" ry="4" fill="#E2C4C4" opacity="0.55"/>
      <path d="M60 28 C44 24 35 39 38 55 C40 67 51 74 60 71 C69 74 80 67 82 55 C85 39 76 24 60 28Z" fill="#DC2626"/>
      <path d="M47 36 C43 43 43 52 46 58" stroke="#FCA5A5" stroke-width="3.2" stroke-linecap="round" fill="none" opacity="0.8"/>
      <path d="M60 29 C60 22 63 17 66 14" stroke="#78350F" stroke-width="3" stroke-linecap="round" fill="none"/>
      <path d="M61 23 C70 15 80 18 77 27 C70 29 64 27 61 23Z" fill="#16A34A"/>
    `),
    "西瓜": wrap("jade", `
      <ellipse cx="60" cy="75" rx="28" ry="4" fill="#A7F3D0" opacity="0.7"/>
      <path d="M26 54 A36 36 0 0 0 94 54 L60 22 Z" fill="#15803D"/>
      <path d="M31 52 A31 31 0 0 0 89 52 L60 24 Z" fill="#FEFCE8"/>
      <path d="M34 50 A27 27 0 0 0 86 50 L60 25 Z" fill="#EF4444"/>
      <ellipse cx="52" cy="43" rx="2" ry="3.2" fill="#1F2937" transform="rotate(-15 52 43)"/>
      <ellipse cx="60" cy="48" rx="2" ry="3.2" fill="#1F2937"/>
      <ellipse cx="68" cy="43" rx="2" ry="3.2" fill="#1F2937" transform="rotate(15 68 43)"/>
      <ellipse cx="56" cy="56" rx="1.8" ry="2.8" fill="#1F2937"/>
      <ellipse cx="65" cy="55" rx="1.8" ry="2.8" fill="#1F2937"/>
    `),
    "水果": wrap("peach", `
      <circle cx="44" cy="44" r="14" fill="#EF4444"/>
      <path d="M44 30 C46 24 51 22 54 25" stroke="#16A34A" stroke-width="3" stroke-linecap="round" fill="none"/>
      <circle cx="72" cy="42" r="13" fill="#F59E0B"/>
      <circle cx="67" cy="39" r="3" fill="#FDE68A" opacity="0.7"/>
      <circle cx="58" cy="34" r="5" fill="#7C3AED"/>
      <circle cx="64" cy="31" r="5" fill="#8B5CF6"/>
      <circle cx="54" cy="28" r="5" fill="#6D28D9"/>
      <path d="M30 52 H90 C88 68 76 74 60 74 C44 74 32 68 30 52 Z" fill="#2B4677"/>
      <rect x="46" y="73" width="28" height="4" rx="2" fill="#1E3359"/>
    `),
    "茶": wrap("jade", `
      <path d="M49 23 Q46 17 50 12" stroke="#16A34A" stroke-width="2.2" stroke-linecap="round" fill="none" opacity="0.65"/>
      <path d="M60 21 Q57 14 61 9" stroke="#16A34A" stroke-width="2.2" stroke-linecap="round" fill="none" opacity="0.65"/>
      <path d="M71 23 Q68 17 72 12" stroke="#16A34A" stroke-width="2.2" stroke-linecap="round" fill="none" opacity="0.65"/>
      <path d="M36 33 H80 V52 C80 65 70 72 58 72 C46 72 36 65 36 52 Z" fill="#FFFFFF" stroke="#1E8E5A" stroke-width="2.5"/>
      <path d="M80 40 H86 C90 40 92 44 92 48 C92 53 89 56 85 56 H80" fill="none" stroke="#1E8E5A" stroke-width="2.5"/>
      <ellipse cx="58" cy="35" rx="20" ry="4.5" fill="#4ADE80"/>
      <path d="M52 54 C56 47 64 47 66 53 C61 57 55 57 52 54Z" fill="#16A34A"/>
      <ellipse cx="58" cy="75" rx="28" ry="3.5" fill="#A7F3D0"/>
    `),
    "咖啡": wrap("amber", `
      <path d="M52 22 Q49 16 53 11" stroke="#92400E" stroke-width="2.2" stroke-linecap="round" fill="none" opacity="0.5"/>
      <path d="M64 20 Q61 13 65 9" stroke="#92400E" stroke-width="2.2" stroke-linecap="round" fill="none" opacity="0.5"/>
      <path d="M38 33 H78 V53 C78 65 69 71 58 71 C47 71 38 65 38 53 Z" fill="#78350F"/>
      <path d="M78 40 H85 C89 40 91 44 91 48 C91 53 88 56 84 56 H78" fill="none" stroke="#78350F" stroke-width="3"/>
      <ellipse cx="58" cy="34" rx="19" ry="4.5" fill="#D97706"/>
      <path d="M53 52 C53 48 58 47 58 51 C58 47 63 48 63 52 C63 55 58 58 58 58 C58 58 53 55 53 52Z" fill="#FEF3C7"/>
      <rect x="30" y="71" width="56" height="5" rx="2.5" fill="#B45309"/>
    `),
    "牛奶": wrap("sky", `
      <path d="M36 30 L45 18 H63 L72 30 V72 H36 Z" fill="#FFFFFF" stroke="#2563EB" stroke-width="2.2" stroke-linejoin="round"/>
      <path d="M45 18 L54 30 V72" stroke="#93C5FD" stroke-width="1.5" fill="none"/>
      <rect x="37" y="42" width="34" height="14" fill="#3B82F6"/>
      <text x="54" y="52" text-anchor="middle" font-size="8.5" font-weight="800" fill="#FFFFFF">MILK</text>
      <path d="M77 44 H93 L90 72 H80 Z" fill="#EFF6FF" stroke="#2563EB" stroke-width="2"/>
      <path d="M78 52 H92 L90 71 H80 Z" fill="#FFFFFF"/>
    `),
    "果汁": wrap("peach", `
      <line x1="68" y1="12" x2="62" y2="32" stroke="#EF4444" stroke-width="3" stroke-linecap="round"/>
      <circle cx="77" cy="30" r="10" fill="#F97316"/>
      <circle cx="77" cy="30" r="7.5" fill="#FDBA74"/>
      <path d="M44 29 H74 L70 73 H48 Z" fill="#FFF7ED" stroke="#EA580C" stroke-width="2.2" stroke-linejoin="round"/>
      <path d="M46 39 H72 L69 72 H49 Z" fill="#FB923C"/>
      <circle cx="55" cy="52" r="2.2" fill="#FED7AA"/>
      <circle cx="63" cy="60" r="1.8" fill="#FED7AA"/>
    `),
    "啤酒": wrap("amber", `
      <rect x="40" y="31" width="34" height="42" rx="5" fill="#F59E0B" stroke="#B45309" stroke-width="2.2"/>
      <path d="M74 39 H83 C87 39 89 43 89 49 C89 55 86 59 82 59 H74" fill="none" stroke="#B45309" stroke-width="3.2"/>
      <circle cx="46" cy="28" r="8" fill="#FFFFFF"/>
      <circle cx="57" cy="25" r="9.5" fill="#FFFFFF"/>
      <circle cx="68" cy="28" r="8" fill="#FFFFFF"/>
      <line x1="50" y1="42" x2="50" y2="65" stroke="#FDE68A" stroke-width="2.5" stroke-linecap="round"/>
      <line x1="60" y1="42" x2="60" y2="65" stroke="#FDE68A" stroke-width="2.5" stroke-linecap="round"/>
    `),
    "米饭": wrap("rose", `
      <line x1="42" y1="22" x2="72" y2="39" stroke="#92400E" stroke-width="2.6" stroke-linecap="round"/>
      <line x1="50" y1="16" x2="77" y2="37" stroke="#B45309" stroke-width="2.6" stroke-linecap="round"/>
      <path d="M35 47 C36 28 84 28 85 47 Z" fill="#FFFFFF" stroke="#E5E7EB" stroke-width="1.5"/>
      <circle cx="52" cy="39" r="1.4" fill="#CBD5E1"/>
      <circle cx="63" cy="37" r="1.4" fill="#CBD5E1"/>
      <circle cx="69" cy="42" r="1.4" fill="#CBD5E1"/>
      <path d="M30 46 H90 C88 64 76 73 60 73 C44 73 32 64 30 46 Z" fill="#C83E37"/>
      <rect x="47" y="72" width="26" height="4.5" rx="2" fill="#991B1B"/>
      <path d="M36 53 H84" stroke="#FDE68A" stroke-width="2" stroke-dasharray="4 3"/>
    `),
    "面条": wrap("amber", `
      <line x1="48" y1="15" x2="90" y2="21" stroke="#78350F" stroke-width="2.6" stroke-linecap="round"/>
      <line x1="48" y1="21" x2="90" y2="27" stroke="#92400E" stroke-width="2.6" stroke-linecap="round"/>
      <path d="M54 20 V46 M60 21 V46 M66 22 V46" stroke="#F59E0B" stroke-width="2.8" stroke-linecap="round"/>
      <path d="M30 46 H90 C88 64 76 73 60 73 C44 73 32 64 30 46 Z" fill="#2B4677"/>
      <ellipse cx="47" cy="44" rx="9" ry="5" fill="#FFFFFF"/>
      <circle cx="47" cy="44" r="3.2" fill="#F59E0B"/>
      <path d="M35 53 H85" stroke="#93C5FD" stroke-width="2"/>
    `),
    "鸡蛋": wrap("amber", `
      <ellipse cx="43" cy="50" rx="15" ry="20" fill="#FDE68A" stroke="#D97706" stroke-width="2"/>
      <path d="M37 41 C35 45 35 51 37 55" stroke="#FFFFFF" stroke-width="2.5" stroke-linecap="round" fill="none" opacity="0.8"/>
      <path d="M59 49 C56 38 71 31 82 37 C94 42 96 58 86 67 C76 75 60 70 59 58 Z" fill="#FFFFFF" stroke="#E5E7EB" stroke-width="1.8"/>
      <circle cx="76" cy="52" r="9.5" fill="#F59E0B"/>
      <circle cx="73" cy="49" r="2.6" fill="#FEF3C7"/>
    `),
    "蛋糕": wrap("rose", `
      <line x1="60" y1="21" x2="60" y2="32" stroke="#2563EB" stroke-width="3.5" stroke-linecap="round"/>
      <path d="M60 12 C63 16 64 20 60 22 C56 20 57 16 60 12 Z" fill="#F59E0B"/>
      <rect x="33" y="34" width="54" height="36" rx="7" fill="#FDE68A" stroke="#D97706" stroke-width="2"/>
      <path d="M33 43 Q42 50 51 43 Q60 50 69 43 Q78 50 87 43 V38 C87 35 84 34 80 34 H40 C36 34 33 35 33 38 Z" fill="#F43F5E"/>
      <line x1="34" y1="57" x2="86" y2="57" stroke="#FB7185" stroke-width="3"/>
      <rect x="26" y="70" width="68" height="5" rx="2.5" fill="#94A3B8"/>
    `),
    "筷子": wrap("peach", `
      <line x1="24" y1="62" x2="94" y2="24" stroke="#B45309" stroke-width="4.5" stroke-linecap="round"/>
      <line x1="29" y1="70" x2="98" y2="35" stroke="#D97706" stroke-width="4.5" stroke-linecap="round"/>
      <rect x="66" y="62" width="24" height="10" rx="5" fill="#2B4677"/>
      <circle cx="78" cy="67" r="2.2" fill="#93C5FD"/>
    `),
    "菜": wrap("jade", `
      <ellipse cx="60" cy="54" rx="34" ry="20" fill="#FFFFFF" stroke="#1E8E5A" stroke-width="2.2"/>
      <ellipse cx="60" cy="53" rx="26" ry="14" fill="#DCFCE7"/>
      <path d="M44 54 C44 43 57 41 60 51 C63 41 76 43 76 54 C71 61 49 61 44 54Z" fill="#22C55E"/>
      <circle cx="52" cy="50" r="3.5" fill="#EF4444"/>
      <circle cx="68" cy="52" r="3.5" fill="#F97316"/>
      <circle cx="60" cy="57" r="3" fill="#FACC15"/>
    `),

    // ===== ĐỘNG VẬT =====
    "猫": wrap("peach", `
      <polygon points="39,34 44,18 54,28" fill="#F59E0B"/>
      <polygon points="81,34 76,18 66,28" fill="#F59E0B"/>
      <polygon points="42,32 45,22 51,28" fill="#FDA4AF"/>
      <polygon points="78,32 75,22 69,28" fill="#FDA4AF"/>
      <ellipse cx="60" cy="48" rx="24" ry="21" fill="#FBBF24"/>
      <circle cx="51" cy="46" r="3" fill="#1F2937"/>
      <circle cx="69" cy="46" r="3" fill="#1F2937"/>
      <polygon points="57,51 63,51 60,55" fill="#F43F5E"/>
      <path d="M55 57 Q60 61 65 57" stroke="#78350F" stroke-width="2" fill="none" stroke-linecap="round"/>
      <line x1="30" y1="48" x2="42" y2="50" stroke="#78350F" stroke-width="1.6"/>
      <line x1="30" y1="54" x2="42" y2="54" stroke="#78350F" stroke-width="1.6"/>
      <line x1="78" y1="50" x2="90" y2="48" stroke="#78350F" stroke-width="1.6"/>
      <line x1="78" y1="54" x2="90" y2="54" stroke="#78350F" stroke-width="1.6"/>
    `),
    "狗": wrap("amber", `
      <ellipse cx="37" cy="47" rx="8" ry="17" fill="#92400E" transform="rotate(14 37 47)"/>
      <ellipse cx="83" cy="47" rx="8" ry="17" fill="#92400E" transform="rotate(-14 83 47)"/>
      <ellipse cx="60" cy="47" rx="22" ry="21" fill="#D97706"/>
      <ellipse cx="60" cy="54" rx="12" ry="9" fill="#FEF3C7"/>
      <circle cx="51" cy="43" r="3" fill="#1F2937"/>
      <circle cx="69" cy="43" r="3" fill="#1F2937"/>
      <ellipse cx="60" cy="51" rx="4.5" ry="3.2" fill="#1F2937"/>
      <path d="M57 59 C57 65 63 65 63 59 Z" fill="#FB7185"/>
    `),
    "熊猫": wrap("jade", `
      <circle cx="40" cy="28" r="9" fill="#1F2937"/>
      <circle cx="80" cy="28" r="9" fill="#1F2937"/>
      <ellipse cx="60" cy="49" rx="24" ry="21" fill="#FFFFFF" stroke="#1F2937" stroke-width="2.2"/>
      <ellipse cx="50" cy="47" rx="7" ry="5.5" fill="#1F2937" transform="rotate(-18 50 47)"/>
      <ellipse cx="70" cy="47" rx="7" ry="5.5" fill="#1F2937" transform="rotate(18 70 47)"/>
      <circle cx="51" cy="46" r="2" fill="#FFFFFF"/>
      <circle cx="69" cy="46" r="2" fill="#FFFFFF"/>
      <ellipse cx="60" cy="55" rx="4" ry="2.6" fill="#1F2937"/>
      <path d="M55 60 Q60 63 65 60" stroke="#1F2937" stroke-width="2" fill="none" stroke-linecap="round"/>
      <line x1="94" y1="22" x2="94" y2="74" stroke="#16A34A" stroke-width="3.5" stroke-linecap="round"/>
      <path d="M94 34 L104 28 M94 48 L86 43" stroke="#22C55E" stroke-width="2.5" stroke-linecap="round"/>
    `),
    "鸟": wrap("sky", `
      <line x1="24" y1="68" x2="96" y2="62" stroke="#92400E" stroke-width="3.5" stroke-linecap="round"/>
      <ellipse cx="58" cy="49" rx="19" ry="14" fill="#3B82F6"/>
      <circle cx="71" cy="37" r="10" fill="#2563EB"/>
      <polygon points="80,35 90,38 80,41" fill="#F59E0B"/>
      <circle cx="74" cy="35" r="2" fill="#FFFFFF"/>
      <path d="M40 48 L27 42 L34 55 Z" fill="#1D4ED8"/>
      <path d="M52 46 Q62 55 47 57 Z" fill="#93C5FD"/>
      <line x1="55" y1="61" x2="55" y2="66" stroke="#D97706" stroke-width="2"/>
      <line x1="63" y1="61" x2="63" y2="65" stroke="#D97706" stroke-width="2"/>
    `),
    "鱼": wrap("teal", `
      <polygon points="34,44 20,30 22,58" fill="#F97316"/>
      <ellipse cx="62" cy="44" rx="28" ry="16" fill="#FB923C"/>
      <path d="M52 29 Q62 18 71 29 Z" fill="#EA580C"/>
      <circle cx="78" cy="40" r="3" fill="#1F2937"/>
      <circle cx="79" cy="39" r="1" fill="#FFFFFF"/>
      <path d="M56 35 Q61 44 56 53 M65 34 Q70 44 65 54" stroke="#FED7AA" stroke-width="2" fill="none"/>
      <circle cx="96" cy="30" r="3" fill="none" stroke="#0D9488" stroke-width="1.8"/>
      <circle cx="101" cy="22" r="2" fill="none" stroke="#0D9488" stroke-width="1.6"/>
    `),
    "马": wrap("peach", `
      <path d="M42 70 V48 C42 33 52 23 64 21 L70 15 L72 23 L84 36 C86 39 84 44 80 44 L70 42 C68 50 68 60 72 70 Z" fill="#B45309"/>
      <path d="M42 46 C36 39 39 27 52 22 C49 30 47 38 47 46 Z" fill="#78350F"/>
      <circle cx="69" cy="31" r="2.3" fill="#FFFFFF"/>
      <circle cx="70" cy="31" r="1.2" fill="#1F2937"/>
      <line x1="28" y1="70" x2="92" y2="70" stroke="#D97706" stroke-width="2.5" stroke-linecap="round"/>
    `),

    // ===== THIÊN NHIÊN, THỜI TIẾT & BỐN MÙA =====
    "太阳": wrap("amber", `
      <circle cx="60" cy="44" r="17" fill="#F59E0B"/>
      <circle cx="60" cy="44" r="12" fill="#FDE047"/>
      <g stroke="#F59E0B" stroke-width="3.2" stroke-linecap="round">
        <line x1="60" y1="14" x2="60" y2="21"/>
        <line x1="60" y1="67" x2="60" y2="74"/>
        <line x1="30" y1="44" x2="37" y2="44"/>
        <line x1="83" y1="44" x2="90" y2="44"/>
        <line x1="39" y1="23" x2="44" y2="28"/>
        <line x1="76" y1="60" x2="81" y2="65"/>
        <line x1="81" y1="23" x2="76" y2="28"/>
        <line x1="44" y1="60" x2="39" y2="65"/>
      </g>
    `),
    "月亮": wrap("indigo", `
      <rect x="8" y="8" width="104" height="72" rx="10" fill="#1E293B"/>
      <path d="M68 22 A22 22 0 1 0 74 62 A17 17 0 1 1 68 22 Z" fill="#FDE047"/>
      <circle cx="84" cy="28" r="2.2" fill="#FEF08A"/>
      <circle cx="92" cy="44" r="1.6" fill="#E0E7FF"/>
      <circle cx="32" cy="25" r="1.8" fill="#FEF08A"/>
      <circle cx="28" cy="56" r="1.5" fill="#E0E7FF"/>
    `),
    "下雨": wrap("sky", `
      <path d="M36 47 H84 C91 47 95 42 95 36 C95 30 90 25 83 25 C81 18 74 14 66 15 C59 15 53 19 51 25 C43 24 35 29 35 37 C31 39 32 47 36 47 Z" fill="#64748B"/>
      <g stroke="#2563EB" stroke-width="3" stroke-linecap="round">
        <line x1="44" y1="54" x2="40" y2="66"/>
        <line x1="58" y1="54" x2="54" y2="68"/>
        <line x1="72" y1="54" x2="68" y2="66"/>
        <line x1="84" y1="54" x2="80" y2="64"/>
      </g>
    `),
    "伞": wrap("rose", `
      <path d="M28 48 C30 24 90 24 92 48 Q81 42 71 48 Q60 42 49 48 Q38 42 28 48 Z" fill="#C83E37"/>
      <path d="M60 22 V66 C60 72 67 74 70 69" stroke="#2B4677" stroke-width="3" stroke-linecap="round" fill="none"/>
      <line x1="40" y1="15" x2="38" y2="22" stroke="#3B82F6" stroke-width="2" stroke-linecap="round"/>
      <line x1="82" y1="14" x2="80" y2="21" stroke="#3B82F6" stroke-width="2" stroke-linecap="round"/>
    `),
    "下雪": wrap("sky", `
      <g stroke="#2563EB" stroke-width="3" stroke-linecap="round">
        <line x1="60" y1="16" x2="60" y2="72"/>
        <line x1="36" y1="30" x2="84" y2="58"/>
        <line x1="84" y1="30" x2="36" y2="58"/>
      </g>
      <circle cx="60" cy="44" r="6" fill="#DBEAFE" stroke="#2563EB" stroke-width="2.2"/>
      <circle cx="32" cy="22" r="2.5" fill="#60A5FA"/>
      <circle cx="90" cy="64" r="3" fill="#60A5FA"/>
      <circle cx="88" cy="22" r="2" fill="#93C5FD"/>
    `),
    "阴": wrap("navy", `
      <circle cx="44" cy="34" r="12" fill="#FBBF24"/>
      <path d="M36 58 H86 C93 58 97 53 97 47 C97 41 92 36 85 36 C83 28 76 23 67 24 C59 24 53 29 51 36 C43 35 35 40 35 48 C30 50 32 58 36 58 Z" fill="#94A3B8"/>
    `),
    "冷": wrap("sky", `
      <rect x="48" y="16" width="14" height="44" rx="7" fill="#FFFFFF" stroke="#2563EB" stroke-width="2.5"/>
      <circle cx="55" cy="63" r="11" fill="#3B82F6"/>
      <rect x="52" y="45" width="6" height="16" fill="#3B82F6"/>
      <g stroke="#0EA5E9" stroke-width="2" stroke-linecap="round">
        <line x1="78" y1="24" x2="78" y2="42"/>
        <line x1="70" y1="29" x2="86" y2="37"/>
        <line x1="86" y1="29" x2="70" y2="37"/>
      </g>
    `),
    "热": wrap("peach", `
      <rect x="48" y="16" width="14" height="44" rx="7" fill="#FFFFFF" stroke="#DC2626" stroke-width="2.5"/>
      <circle cx="55" cy="63" r="11" fill="#EF4444"/>
      <rect x="52" y="23" width="6" height="38" fill="#EF4444"/>
      <circle cx="82" cy="31" r="9" fill="#F59E0B"/>
      <path d="M74 52 Q80 47 86 52 T98 52" stroke="#EA580C" stroke-width="2.4" fill="none" stroke-linecap="round"/>
    `),
    "山": wrap("jade", `
      <polygon points="18,72 48,26 78,72" fill="#15803D"/>
      <polygon points="50,72 78,34 104,72" fill="#22C55E"/>
      <polygon points="48,26 39,40 48,37 56,41" fill="#FFFFFF"/>
      <circle cx="86" cy="22" r="8" fill="#FBBF24"/>
    `),
    "水": wrap("sky", `
      <path d="M60 16 C60 16 38 43 38 56 C38 68 48 76 60 76 C72 76 82 68 82 56 C82 43 60 16 60 16 Z" fill="#2563EB"/>
      <path d="M49 52 C47 59 51 65 56 67" stroke="#93C5FD" stroke-width="3" stroke-linecap="round" fill="none"/>
      <path d="M22 76 Q36 71 50 76 T78 76 T100 76" stroke="#60A5FA" stroke-width="2.2" fill="none" opacity="0.65"/>
    `),
    "火": wrap("peach", `
      <path d="M60 14 C72 30 82 41 82 55 C82 68 72 76 60 76 C48 76 38 68 38 55 C38 45 45 37 49 30 C49 37 52 40 54 37 C56 29 58 21 60 14 Z" fill="#EA580C"/>
      <path d="M60 36 C67 45 71 52 71 60 C71 68 66 73 60 73 C54 73 49 68 49 60 C49 52 54 44 60 36 Z" fill="#FACC15"/>
    `),
    "树": wrap("jade", `
      <rect x="55" y="48" width="10" height="26" rx="3" fill="#92400E"/>
      <circle cx="60" cy="34" r="19" fill="#16A34A"/>
      <circle cx="46" cy="42" r="13" fill="#22C55E"/>
      <circle cx="74" cy="42" r="13" fill="#15803D"/>
      <ellipse cx="60" cy="75" rx="22" ry="3.5" fill="#86EFAC"/>
    `),
    "花": wrap("rose", `
      <line x1="60" y1="45" x2="60" y2="75" stroke="#16A34A" stroke-width="3.5" stroke-linecap="round"/>
      <path d="M60 62 C50 56 46 62 50 67 C54 70 59 67 60 62Z" fill="#22C55E"/>
      <path d="M60 58 C70 52 74 58 70 63 C66 66 61 63 60 58Z" fill="#16A34A"/>
      <circle cx="60" cy="24" r="9.5" fill="#F43F5E"/>
      <circle cx="72" cy="33" r="9.5" fill="#FB7185"/>
      <circle cx="68" cy="46" r="9.5" fill="#F43F5E"/>
      <circle cx="52" cy="46" r="9.5" fill="#FB7185"/>
      <circle cx="48" cy="33" r="9.5" fill="#F43F5E"/>
      <circle cx="60" cy="36" r="7" fill="#FDE047"/>
    `),
    "夏天": wrap("sky", `
      <circle cx="34" cy="24" r="11" fill="#F59E0B"/>
      <path d="M66 66 Q72 44 68 30" stroke="#92400E" stroke-width="4.5" stroke-linecap="round" fill="none"/>
      <path d="M68 30 Q54 24 47 34 M68 30 Q84 22 92 33 M68 30 Q79 34 85 43" stroke="#16A34A" stroke-width="4" stroke-linecap="round" fill="none"/>
      <path d="M12 68 Q36 60 60 68 T108 68 V80 H12 Z" fill="#0EA5E9"/>
    `),
    "秋天": wrap("peach", `
      <path d="M60 18 L66 35 L82 32 L72 45 L84 54 L66 56 L60 72 L54 56 L36 54 L48 45 L38 32 L54 35 Z" fill="#EA580C"/>
      <line x1="60" y1="30" x2="60" y2="75" stroke="#9A3412" stroke-width="2.2" stroke-linecap="round"/>
      <circle cx="28" cy="30" r="4" fill="#F59E0B" opacity="0.7"/>
      <circle cx="94" cy="26" r="3.5" fill="#DC2626" opacity="0.6"/>
    `),

    // ===== PHƯƠNG TIỆN, DU LỊCH & ĐỊA ĐIỂM =====
    "机场": wrap("sky", `
      <path d="M22 50 L96 34 C101 33 102 38 97 41 L32 58 L22 50 Z" fill="#2B4677"/>
      <polygon points="52,43 38,24 49,24 67,40" fill="#3B82F6"/>
      <polygon points="56,51 48,66 57,65 69,48" fill="#1D4ED8"/>
      <polygon points="24,49 18,38 25,38 32,48" fill="#C83E37"/>
      <path d="M16 68 H104" stroke="#93C5FD" stroke-width="2" stroke-dasharray="6 4"/>
    `),
    "火车站": wrap("navy", `
      <rect x="26" y="24" width="68" height="38" rx="10" fill="#2B4677"/>
      <rect x="34" y="31" width="22" height="14" rx="4" fill="#BAE6FD"/>
      <rect x="64" y="31" width="22" height="14" rx="4" fill="#BAE6FD"/>
      <circle cx="40" cy="54" r="4" fill="#FDE047"/>
      <circle cx="80" cy="54" r="4" fill="#FDE047"/>
      <line x1="36" y1="62" x2="26" y2="75" stroke="#64748B" stroke-width="3.5" stroke-linecap="round"/>
      <line x1="84" y1="62" x2="94" y2="75" stroke="#64748B" stroke-width="3.5" stroke-linecap="round"/>
      <line x1="28" y1="70" x2="92" y2="70" stroke="#94A3B8" stroke-width="2.5"/>
    `),
    "公共汽车": wrap("jade", `
      <rect x="20" y="26" width="80" height="38" rx="8" fill="#1E8E5A"/>
      <rect x="26" y="32" width="16" height="14" rx="3" fill="#E0F2FE"/>
      <rect x="46" y="32" width="16" height="14" rx="3" fill="#E0F2FE"/>
      <rect x="66" y="32" width="28" height="14" rx="3" fill="#E0F2FE"/>
      <rect x="20" y="51" width="80" height="4" fill="#FDE047"/>
      <circle cx="38" cy="65" r="8" fill="#1F2937"/>
      <circle cx="38" cy="65" r="3.5" fill="#CBD5E1"/>
      <circle cx="82" cy="65" r="8" fill="#1F2937"/>
      <circle cx="82" cy="65" r="3.5" fill="#CBD5E1"/>
    `),
    "出租车": wrap("amber", `
      <rect x="50" y="22" width="20" height="8" rx="3" fill="#1F2937"/>
      <path d="M32 45 L42 30 H78 L88 45 Z" fill="#FBBF24"/>
      <path d="M44 33 H58 V43 H37 Z M62 33 H76 L83 43 H62 Z" fill="#E0F2FE"/>
      <rect x="20" y="44" width="80" height="20" rx="6" fill="#F59E0B"/>
      <circle cx="38" cy="65" r="8" fill="#1F2937"/>
      <circle cx="38" cy="65" r="3.5" fill="#E5E7EB"/>
      <circle cx="82" cy="65" r="8" fill="#1F2937"/>
      <circle cx="82" cy="65" r="3.5" fill="#E5E7EB"/>
    `),
    "地铁": wrap("indigo", `
      <path d="M22 72 V42 A38 38 0 0 1 98 42 V72" fill="#E0E7FF" stroke="#4F46E5" stroke-width="2.5"/>
      <rect x="38" y="28" width="44" height="36" rx="10" fill="#4F46E5"/>
      <rect x="44" y="34" width="32" height="14" rx="4" fill="#FFFFFF"/>
      <circle cx="48" cy="56" r="3" fill="#FDE047"/>
      <circle cx="72" cy="56" r="3" fill="#FDE047"/>
      <line x1="42" y1="64" x2="34" y2="74" stroke="#312E81" stroke-width="3"/>
      <line x1="78" y1="64" x2="86" y2="74" stroke="#312E81" stroke-width="3"/>
    `),
    "自行车": wrap("teal", `
      <circle cx="36" cy="58" r="14" fill="none" stroke="#0D9488" stroke-width="3.2"/>
      <circle cx="84" cy="58" r="14" fill="none" stroke="#0D9488" stroke-width="3.2"/>
      <path d="M36 58 L54 38 H74 L84 58 M54 38 L60 58 L36 58 M74 38 L70 28 H80" fill="none" stroke="#2B4677" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
      <line x1="48" y1="34" x2="59" y2="34" stroke="#C83E37" stroke-width="3.5" stroke-linecap="round"/>
    `),
    "船": wrap("sky", `
      <polygon points="58,18 58,52 34,52" fill="#FFFFFF" stroke="#2563EB" stroke-width="2"/>
      <polygon points="62,24 62,52 84,52" fill="#DBEAFE" stroke="#2563EB" stroke-width="2"/>
      <path d="M26 55 H94 L85 68 H35 Z" fill="#C83E37"/>
      <path d="M16 70 Q32 64 48 70 T80 70 T106 70" stroke="#2563EB" stroke-width="2.6" fill="none"/>
    `),
    "护照": wrap("rose", `
      <rect x="38" y="14" width="44" height="60" rx="5" fill="#991B1B" stroke="#7F1D1D" stroke-width="2"/>
      <circle cx="60" cy="40" r="11" fill="none" stroke="#FDE047" stroke-width="1.8"/>
      <ellipse cx="60" cy="40" rx="5.5" ry="11" fill="none" stroke="#FDE047" stroke-width="1.5"/>
      <line x1="49" y1="40" x2="71" y2="40" stroke="#FDE047" stroke-width="1.5"/>
      <line x1="47" y1="59" x2="73" y2="59" stroke="#FDE047" stroke-width="2.2" stroke-linecap="round"/>
    `),
    "行李箱": wrap("indigo", `
      <path d="M51 24 V16 H69 V24" fill="none" stroke="#334155" stroke-width="3" stroke-linejoin="round"/>
      <rect x="38" y="24" width="44" height="46" rx="7" fill="#4F46E5"/>
      <line x1="49" y1="30" x2="49" y2="64" stroke="#818CF8" stroke-width="2.5" stroke-linecap="round"/>
      <line x1="60" y1="30" x2="60" y2="64" stroke="#818CF8" stroke-width="2.5" stroke-linecap="round"/>
      <line x1="71" y1="30" x2="71" y2="64" stroke="#818CF8" stroke-width="2.5" stroke-linecap="round"/>
      <circle cx="46" cy="73" r="3.5" fill="#1E293B"/>
      <circle cx="74" cy="73" r="3.5" fill="#1E293B"/>
    `),
    "地图": wrap("jade", `
      <polygon points="22,26 46,20 46,66 22,72" fill="#DCFCE7" stroke="#16A34A" stroke-width="2"/>
      <polygon points="46,20 74,26 74,72 46,66" fill="#BBF7D0" stroke="#16A34A" stroke-width="2"/>
      <polygon points="74,26 98,20 98,66 74,72" fill="#DCFCE7" stroke="#16A34A" stroke-width="2"/>
      <path d="M60 22 C54 22 50 26 50 32 C50 40 60 49 60 49 C60 49 70 40 70 32 C70 26 66 22 60 22 Z" fill="#C83E37"/>
      <circle cx="60" cy="32" r="3.5" fill="#FFFFFF"/>
    `),
    "票": wrap("amber", `
      <path d="M22 28 H98 V39 A5 5 0 0 0 98 49 V60 H22 V49 A5 5 0 0 0 22 39 Z" fill="#F59E0B" stroke="#B45309" stroke-width="2"/>
      <line x1="72" y1="30" x2="72" y2="58" stroke="#FEF3C7" stroke-width="2" stroke-dasharray="3 3"/>
      <line x1="32" y1="39" x2="62" y2="39" stroke="#FFFFFF" stroke-width="3" stroke-linecap="round"/>
      <line x1="32" y1="49" x2="54" y2="49" stroke="#FEF3C7" stroke-width="2.5" stroke-linecap="round"/>
    `),
    "学校": wrap("navy", `
      <line x1="60" y1="12" x2="60" y2="24" stroke="#2B4677" stroke-width="2.2"/>
      <polygon points="60,12 72,16 60,20" fill="#C83E37"/>
      <polygon points="24,42 60,21 96,42" fill="#C83E37"/>
      <rect x="30" y="42" width="60" height="32" fill="#FFFFFF" stroke="#2B4677" stroke-width="2.2"/>
      <rect x="52" y="54" width="16" height="20" rx="2" fill="#2B4677"/>
      <rect x="36" y="48" width="10" height="10" rx="2" fill="#93C5FD"/>
      <rect x="74" y="48" width="10" height="10" rx="2" fill="#93C5FD"/>
      <circle cx="60" cy="34" r="4.5" fill="#FFFFFF"/>
    `),
    "医院": wrap("rose", `
      <rect x="28" y="22" width="64" height="52" rx="6" fill="#FFFFFF" stroke="#64748B" stroke-width="2"/>
      <rect x="55" y="28" width="10" height="24" rx="2" fill="#DC2626"/>
      <rect x="48" y="35" width="24" height="10" rx="2" fill="#DC2626"/>
      <rect x="52" y="58" width="16" height="16" fill="#CBD5E1"/>
      <rect x="35" y="58" width="10" height="8" rx="1.5" fill="#BAE6FD"/>
      <rect x="75" y="58" width="10" height="8" rx="1.5" fill="#BAE6FD"/>
    `),
    "书": wrap("indigo", `
      <path d="M22 28 C35 24 49 26 60 33 C71 26 85 24 98 28 V68 C85 64 71 66 60 72 C49 66 35 64 22 68 Z" fill="#FFFFFF" stroke="#2B4677" stroke-width="2.4" stroke-linejoin="round"/>
      <line x1="60" y1="33" x2="60" y2="71" stroke="#2B4677" stroke-width="2"/>
      <line x1="30" y1="39" x2="52" y2="42" stroke="#94A3B8" stroke-width="2.4" stroke-linecap="round"/>
      <line x1="30" y1="48" x2="50" y2="51" stroke="#94A3B8" stroke-width="2.4" stroke-linecap="round"/>
      <line x1="68" y1="42" x2="90" y2="39" stroke="#C83E37" stroke-width="2.4" stroke-linecap="round"/>
      <line x1="68" y1="51" x2="88" y2="48" stroke="#94A3B8" stroke-width="2.4" stroke-linecap="round"/>
    `),
    "公园": wrap("jade", `
      <circle cx="38" cy="34" r="14" fill="#16A34A"/>
      <rect x="35" y="46" width="6" height="24" fill="#92400E"/>
      <rect x="54" y="48" width="42" height="7" rx="2" fill="#D97706"/>
      <rect x="54" y="57" width="42" height="5" rx="2" fill="#B45309"/>
      <line x1="60" y1="62" x2="60" y2="71" stroke="#475569" stroke-width="3"/>
      <line x1="90" y1="62" x2="90" y2="71" stroke="#475569" stroke-width="3"/>
      <line x1="18" y1="71" x2="104" y2="71" stroke="#22C55E" stroke-width="3" stroke-linecap="round"/>
    `),
    "商店": wrap("peach", `
      <rect x="26" y="36" width="68" height="38" rx="4" fill="#FFFFFF" stroke="#2B4677" stroke-width="2.2"/>
      <path d="M22 36 L28 22 H92 L98 36 Z" fill="#C83E37"/>
      <path d="M36 22 L34 36 M52 22 L52 36 M68 22 L68 36 M84 22 L86 36" stroke="#FFFFFF" stroke-width="3"/>
      <rect x="34" y="45" width="22" height="17" rx="2" fill="#BAE6FD"/>
      <rect x="64" y="48" width="20" height="26" rx="2" fill="#F59E0B"/>
    `),
    "银行": wrap("navy", `
      <polygon points="22,34 60,16 98,34" fill="#2B4677"/>
      <rect x="26" y="34" width="68" height="5" fill="#1E3359"/>
      <rect x="32" y="39" width="8" height="28" fill="#CBD5E1"/>
      <rect x="56" y="39" width="8" height="28" fill="#CBD5E1"/>
      <rect x="80" y="39" width="8" height="28" fill="#CBD5E1"/>
      <rect x="22" y="67" width="76" height="6" rx="2" fill="#2B4677"/>
      <circle cx="60" cy="27" r="4.5" fill="#FDE047"/>
    `),
    "饭馆": wrap("rose", `
      <line x1="34" y1="16" x2="34" y2="25" stroke="#991B1B" stroke-width="2"/>
      <ellipse cx="34" cy="36" rx="11" ry="12" fill="#DC2626"/>
      <rect x="29" y="23" width="10" height="3.5" rx="1" fill="#F59E0B"/>
      <rect x="29" y="47" width="10" height="3.5" rx="1" fill="#F59E0B"/>
      <line x1="34" y1="51" x2="34" y2="60" stroke="#F59E0B" stroke-width="2"/>
      <rect x="54" y="28" width="42" height="44" rx="5" fill="#FFFFFF" stroke="#C83E37" stroke-width="2.2"/>
      <text x="75" y="49" text-anchor="middle" font-size="16" font-weight="700" fill="#C83E37">饭</text>
      <rect x="65" y="56" width="20" height="16" fill="#FDE68A"/>
    `),
    "房间": wrap("peach", `
      <polygon points="24,44 60,18 96,44" fill="#C83E37"/>
      <rect x="32" y="43" width="56" height="31" rx="3" fill="#FFFBEB" stroke="#B45309" stroke-width="2.2"/>
      <rect x="52" y="52" width="16" height="22" rx="2" fill="#B45309"/>
      <rect x="38" y="50" width="10" height="10" rx="2" fill="#FDE047"/>
      <rect x="72" y="50" width="10" height="10" rx="2" fill="#FDE047"/>
    `),
    "门": wrap("amber", `
      <rect x="34" y="16" width="52" height="58" rx="4" fill="#991B1B" stroke="#7F1D1D" stroke-width="2.5"/>
      <line x1="60" y1="16" x2="60" y2="74" stroke="#7F1D1D" stroke-width="2.5"/>
      <circle cx="53" cy="46" r="4" fill="#F59E0B"/>
      <circle cx="67" cy="46" r="4" fill="#F59E0B"/>
      <rect x="40" y="23" width="14" height="14" rx="2" fill="none" stroke="#FDE68A" stroke-width="1.5"/>
      <rect x="66" y="23" width="14" height="14" rx="2" fill="none" stroke="#FDE68A" stroke-width="1.5"/>
    `),
    "中国": wrap("rose", `
      <path d="M22 40 Q60 28 98 40 L90 46 H30 Z" fill="#C83E37"/>
      <path d="M30 28 Q60 18 90 28 L82 34 H38 Z" fill="#DC2626"/>
      <rect x="36" y="46" width="48" height="26" fill="#FEF2F2" stroke="#C83E37" stroke-width="2"/>
      <rect x="53" y="54" width="14" height="18" fill="#C83E37"/>
      <line x1="43" y1="46" x2="43" y2="72" stroke="#C83E37" stroke-width="2.5"/>
      <line x1="77" y1="46" x2="77" y2="72" stroke="#C83E37" stroke-width="2.5"/>
    `),
    "公司": wrap("navy", `
      <rect x="32" y="18" width="34" height="56" rx="3" fill="#2B4677"/>
      <rect x="66" y="34" width="24" height="40" rx="3" fill="#4F6FA8"/>
      <g fill="#BAE6FD">
        <rect x="38" y="25" width="7" height="7" rx="1"/>
        <rect x="52" y="25" width="7" height="7" rx="1"/>
        <rect x="38" y="38" width="7" height="7" rx="1"/>
        <rect x="52" y="38" width="7" height="7" rx="1"/>
        <rect x="38" y="51" width="7" height="7" rx="1"/>
        <rect x="52" y="51" width="7" height="7" rx="1"/>
        <rect x="72" y="42" width="12" height="6" rx="1"/>
        <rect x="72" y="54" width="12" height="6" rx="1"/>
      </g>
    `),

    // ===== ĐỒ VẬT & CÔNG NGHỆ =====
    "电脑": wrap("navy", `
      <rect x="28" y="20" width="64" height="42" rx="5" fill="#1E293B"/>
      <rect x="33" y="25" width="54" height="32" rx="2" fill="#EFF6FF"/>
      <text x="60" y="46" text-anchor="middle" font-size="14" font-weight="700" fill="#2B4677">汉语</text>
      <path d="M18 64 H102 L96 71 H24 Z" fill="#64748B"/>
    `),
    "手机": wrap("indigo", `
      <rect x="43" y="14" width="34" height="60" rx="7" fill="#1E293B"/>
      <rect x="47" y="20" width="26" height="46" rx="3" fill="#DBEAFE"/>
      <circle cx="60" cy="70" r="2" fill="#94A3B8"/>
      <rect x="52" y="28" width="16" height="10" rx="3" fill="#4F46E5"/>
      <line x1="52" y1="45" x2="68" y2="45" stroke="#64748B" stroke-width="2.2" stroke-linecap="round"/>
      <line x1="52" y1="52" x2="63" y2="52" stroke="#94A3B8" stroke-width="2.2" stroke-linecap="round"/>
    `),
    "电视": wrap("sky", `
      <rect x="24" y="20" width="72" height="44" rx="6" fill="#1E293B"/>
      <rect x="29" y="25" width="62" height="34" rx="3" fill="#38BDF8"/>
      <polygon points="55,34 69,42 55,50" fill="#FFFFFF"/>
      <line x1="60" y1="64" x2="60" y2="72" stroke="#475569" stroke-width="4"/>
      <line x1="44" y1="72" x2="76" y2="72" stroke="#475569" stroke-width="3.5" stroke-linecap="round"/>
    `),
    "电影": wrap("indigo", `
      <rect x="28" y="34" width="64" height="38" rx="5" fill="#1E293B"/>
      <path d="M28 34 L92 34 L88 22 L24 22 Z" fill="#C83E37"/>
      <line x1="40" y1="22" x2="36" y2="34" stroke="#FFFFFF" stroke-width="3.5"/>
      <line x1="58" y1="22" x2="54" y2="34" stroke="#FFFFFF" stroke-width="3.5"/>
      <line x1="76" y1="22" x2="72" y2="34" stroke="#FFFFFF" stroke-width="3.5"/>
      <polygon points="54,44 70,53 54,62" fill="#FDE047"/>
    `),
    "手表": wrap("navy", `
      <rect x="50" y="10" width="20" height="68" rx="4" fill="#2B4677"/>
      <circle cx="60" cy="44" r="20" fill="#FFFFFF" stroke="#1E293B" stroke-width="3"/>
      <line x1="60" y1="44" x2="60" y2="31" stroke="#C83E37" stroke-width="2.6" stroke-linecap="round"/>
      <line x1="60" y1="44" x2="70" y2="48" stroke="#1E293B" stroke-width="2.4" stroke-linecap="round"/>
      <circle cx="60" cy="44" r="2.5" fill="#C83E37"/>
    `),
    "杯子": wrap("teal", `
      <rect x="38" y="26" width="38" height="46" rx="7" fill="#0D9488"/>
      <path d="M76 35 H85 C89 35 91 39 91 45 C91 51 88 55 84 55 H76" fill="none" stroke="#0D9488" stroke-width="3.5"/>
      <rect x="38" y="42" width="38" height="9" fill="#CCFBF1"/>
    `),
    "桌子": wrap("amber", `
      <rect x="20" y="34" width="80" height="9" rx="3" fill="#B45309"/>
      <rect x="28" y="43" width="7" height="30" rx="2" fill="#92400E"/>
      <rect x="85" y="43" width="7" height="30" rx="2" fill="#92400E"/>
      <rect x="34" y="23" width="22" height="11" rx="2" fill="#2B4677"/>
      <rect x="68" y="25" width="14" height="9" rx="2" fill="#C83E37"/>
    `),
    "椅子": wrap("peach", `
      <rect x="42" y="18" width="36" height="24" rx="5" fill="#D97706"/>
      <rect x="38" y="45" width="44" height="8" rx="3" fill="#B45309"/>
      <line x1="44" y1="53" x2="44" y2="73" stroke="#92400E" stroke-width="4" stroke-linecap="round"/>
      <line x1="76" y1="53" x2="76" y2="73" stroke="#92400E" stroke-width="4" stroke-linecap="round"/>
      <line x1="47" y1="42" x2="47" y2="45" stroke="#92400E" stroke-width="3"/>
      <line x1="73" y1="42" x2="73" y2="45" stroke="#92400E" stroke-width="3"/>
    `),
    "衣服": wrap("sky", `
      <path d="M44 20 L30 28 L24 44 L36 48 L40 38 V72 H80 V38 L84 48 L96 44 L90 28 L76 20 Q60 28 44 20 Z" fill="#2563EB"/>
      <path d="M48 21 Q60 32 72 21" fill="none" stroke="#DBEAFE" stroke-width="2.6"/>
      <line x1="60" y1="30" x2="60" y2="72" stroke="#93C5FD" stroke-width="1.8" stroke-dasharray="3 4"/>
    `),
    "冰箱": wrap("sky", `
      <rect x="38" y="14" width="44" height="62" rx="6" fill="#FFFFFF" stroke="#2563EB" stroke-width="2.4"/>
      <line x1="38" y1="38" x2="82" y2="38" stroke="#93C5FD" stroke-width="2.2"/>
      <line x1="45" y1="22" x2="45" y2="32" stroke="#2563EB" stroke-width="3" stroke-linecap="round"/>
      <line x1="45" y1="45" x2="45" y2="62" stroke="#2563EB" stroke-width="3" stroke-linecap="round"/>
    `),
    "空调": wrap("teal", `
      <rect x="20" y="20" width="80" height="28" rx="6" fill="#FFFFFF" stroke="#0D9488" stroke-width="2.2"/>
      <line x1="28" y1="40" x2="92" y2="40" stroke="#0D9488" stroke-width="3" stroke-linecap="round"/>
      <circle cx="86" cy="30" r="2.5" fill="#16A34A"/>
      <path d="M40 54 Q36 62 42 68 M60 54 Q56 63 62 70 M80 54 Q76 62 82 68" stroke="#0EA5E9" stroke-width="2.5" stroke-linecap="round" fill="none"/>
    `),
    "报纸": wrap("navy", `
      <rect x="26" y="18" width="68" height="52" rx="4" fill="#FFFFFF" stroke="#475569" stroke-width="2.2"/>
      <rect x="33" y="25" width="54" height="9" rx="2" fill="#2B4677"/>
      <rect x="33" y="40" width="24" height="22" rx="2" fill="#DBEAFE"/>
      <line x1="63" y1="42" x2="87" y2="42" stroke="#64748B" stroke-width="2.5" stroke-linecap="round"/>
      <line x1="63" y1="50" x2="87" y2="50" stroke="#94A3B8" stroke-width="2.5" stroke-linecap="round"/>
      <line x1="63" y1="58" x2="80" y2="58" stroke="#94A3B8" stroke-width="2.5" stroke-linecap="round"/>
    `),
    "钱": wrap("amber", `
      <circle cx="52" cy="46" r="21" fill="#F59E0B" stroke="#B45309" stroke-width="2.5"/>
      <circle cx="52" cy="46" r="16" fill="#FDE047"/>
      <rect x="46" y="40" width="12" height="12" rx="1.5" fill="#FFFBEB" stroke="#B45309" stroke-width="2"/>
      <circle cx="77" cy="54" r="15" fill="#FBBF24" stroke="#B45309" stroke-width="2.2"/>
      <text x="77" y="59" text-anchor="middle" font-size="14" font-weight="800" fill="#92400E">¥</text>
    `),
    "药": wrap("rose", `
      <g transform="rotate(-32 60 44)">
        <rect x="34" y="33" width="26" height="22" rx="11" fill="#DC2626"/>
        <rect x="54" y="33" width="32" height="22" rx="11" fill="#FFFFFF" stroke="#DC2626" stroke-width="2.2"/>
        <rect x="46" y="33" width="14" height="22" fill="#DC2626"/>
      </g>
    `),

    // ===== THỂ THAO & SINH HOẠT =====
    "跑步": wrap("jade", `
      <circle cx="66" cy="21" r="7" fill="#1E8E5A"/>
      <path d="M58 32 L46 42 M62 32 L78 38 M60 32 L54 50 L40 62 M54 50 L68 58 L74 72" stroke="#1E8E5A" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
      <line x1="20" y1="36" x2="35" y2="36" stroke="#16A34A" stroke-width="2.5" stroke-linecap="round" opacity="0.6"/>
      <line x1="16" y1="48" x2="32" y2="48" stroke="#16A34A" stroke-width="2.5" stroke-linecap="round" opacity="0.6"/>
    `),
    "游泳": wrap("sky", `
      <circle cx="68" cy="34" r="8" fill="#F59E0B"/>
      <path d="M36 44 Q52 34 62 46" stroke="#2563EB" stroke-width="5" stroke-linecap="round" fill="none"/>
      <path d="M16 56 Q30 48 44 56 T72 56 T104 56" stroke="#0EA5E9" stroke-width="3.5" fill="none"/>
      <path d="M16 68 Q30 60 44 68 T72 68 T104 68" stroke="#38BDF8" stroke-width="3" fill="none"/>
    `),
    "踢足球": wrap("jade", `
      <circle cx="60" cy="44" r="24" fill="#FFFFFF" stroke="#1E293B" stroke-width="2.4"/>
      <polygon points="60,33 69,40 66,51 54,51 51,40" fill="#1E293B"/>
      <line x1="60" y1="33" x2="60" y2="20" stroke="#1E293B" stroke-width="2"/>
      <line x1="69" y1="40" x2="82" y2="36" stroke="#1E293B" stroke-width="2"/>
      <line x1="51" y1="40" x2="38" y2="36" stroke="#1E293B" stroke-width="2"/>
      <line x1="54" y1="51" x2="45" y2="63" stroke="#1E293B" stroke-width="2"/>
      <line x1="66" y1="51" x2="75" y2="63" stroke="#1E293B" stroke-width="2"/>
    `),
    "打篮球": wrap("peach", `
      <circle cx="60" cy="44" r="24" fill="#EA580C" stroke="#7C2D12" stroke-width="2.4"/>
      <line x1="36" y1="44" x2="84" y2="44" stroke="#7C2D12" stroke-width="2.2"/>
      <line x1="60" y1="20" x2="60" y2="68" stroke="#7C2D12" stroke-width="2.2"/>
      <path d="M44 25 Q54 44 44 63" fill="none" stroke="#7C2D12" stroke-width="2"/>
      <path d="M76 25 Q66 44 76 63" fill="none" stroke="#7C2D12" stroke-width="2"/>
    `),
    "唱歌": wrap("violet", `
      <rect x="46" y="16" width="18" height="28" rx="9" fill="#7C3AED"/>
      <path d="M39 38 A16 16 0 0 0 71 38" fill="none" stroke="#4C1D95" stroke-width="3"/>
      <line x1="55" y1="54" x2="55" y2="69" stroke="#4C1D95" stroke-width="3.2"/>
      <line x1="43" y1="69" x2="67" y2="69" stroke="#4C1D95" stroke-width="3.2" stroke-linecap="round"/>
      <path d="M84 44 V24 L96 21 V40" fill="none" stroke="#C83E37" stroke-width="2.6"/>
      <circle cx="81" cy="44" r="3.5" fill="#C83E37"/>
      <circle cx="93" cy="40" r="3.5" fill="#C83E37"/>
    `),
    "跳舞": wrap("rose", `
      <circle cx="60" cy="21" r="7" fill="#C83E37"/>
      <path d="M36 32 Q48 39 60 32 Q72 25 84 30" stroke="#F43F5E" stroke-width="4" stroke-linecap="round" fill="none"/>
      <path d="M60 28 L52 54 L68 54 Z" fill="#F43F5E"/>
      <line x1="55" y1="54" x2="48" y2="73" stroke="#C83E37" stroke-width="3.5" stroke-linecap="round"/>
      <line x1="65" y1="54" x2="76" y2="70" stroke="#C83E37" stroke-width="3.5" stroke-linecap="round"/>
    `),
    "睡觉": wrap("indigo", `
      <rect x="22" y="48" width="76" height="18" rx="6" fill="#4F46E5"/>
      <rect x="28" y="38" width="22" height="12" rx="5" fill="#FFFFFF" stroke="#4F46E5" stroke-width="2"/>
      <text x="64" y="36" font-size="13" font-weight="800" fill="#4F46E5">Z</text>
      <text x="76" y="28" font-size="16" font-weight="800" fill="#6366F1">Z</text>
      <text x="90" y="21" font-size="11" font-weight="800" fill="#818CF8">z</text>
    `),
    "刷牙": wrap("teal", `
      <rect x="22" y="48" width="76" height="9" rx="4.5" fill="#0D9488"/>
      <rect x="68" y="36" width="24" height="12" rx="2" fill="#FFFFFF" stroke="#0D9488" stroke-width="2"/>
      <path d="M69 36 C74 28 84 28 90 36 Z" fill="#38BDF8"/>
      <circle cx="42" cy="30" r="5" fill="#FFFFFF" stroke="#0EA5E9" stroke-width="1.8"/>
      <circle cx="52" cy="24" r="3" fill="#FFFFFF" stroke="#0EA5E9" stroke-width="1.5"/>
    `),
    "洗澡": wrap("sky", `
      <path d="M36 18 H56 C62 18 65 22 65 28" fill="none" stroke="#475569" stroke-width="3.5" stroke-linecap="round"/>
      <path d="M51 32 C51 24 79 24 79 32 Z" fill="#2563EB"/>
      <g stroke="#0EA5E9" stroke-width="2.5" stroke-linecap="round">
        <line x1="56" y1="40" x2="52" y2="54"/>
        <line x1="65" y1="40" x2="65" y2="56"/>
        <line x1="74" y1="40" x2="78" y2="54"/>
      </g>
      <circle cx="46" cy="68" r="6" fill="#FFFFFF" stroke="#38BDF8" stroke-width="2"/>
      <circle cx="62" cy="70" r="8" fill="#FFFFFF" stroke="#38BDF8" stroke-width="2"/>
      <circle cx="77" cy="67" r="5" fill="#FFFFFF" stroke="#38BDF8" stroke-width="2"/>
    `),
    "眼睛": wrap("navy", `
      <path d="M22 44 Q60 14 98 44 Q60 74 22 44 Z" fill="#FFFFFF" stroke="#2B4677" stroke-width="2.8"/>
      <circle cx="60" cy="44" r="14" fill="#2563EB"/>
      <circle cx="60" cy="44" r="7" fill="#1E293B"/>
      <circle cx="64" cy="40" r="3" fill="#FFFFFF"/>
    `),

    // ===== GIAO TIẾP, CẢM XÚC & CON NGƯỜI =====
    "你好": wrap("sky", `
      <rect x="20" y="20" width="48" height="32" rx="10" fill="#2B4677"/>
      <polygon points="30,52 24,62 40,52" fill="#2B4677"/>
      <text x="44" y="41" text-anchor="middle" font-size="14" font-weight="700" fill="#FFFFFF">你好</text>
      <rect x="52" y="38" width="48" height="30" rx="10" fill="#C83E37"/>
      <polygon points="88,68 96,76 80,68" fill="#C83E37"/>
      <text x="76" y="57" text-anchor="middle" font-size="12" font-weight="700" fill="#FFFFFF">Hi!</text>
    `),
    "爱": wrap("rose", `
      <path d="M60 71 C60 71 28 52 28 33 C28 22 37 16 46 16 C53 16 58 20 60 25 C62 20 67 16 74 16 C83 16 92 22 92 33 C92 52 60 71 60 71 Z" fill="#DC2626"/>
      <path d="M40 27 C37 31 37 36 40 40" stroke="#FCA5A5" stroke-width="3" stroke-linecap="round" fill="none"/>
    `),
    "高兴": wrap("amber", `
      <circle cx="60" cy="44" r="24" fill="#FBBF24" stroke="#D97706" stroke-width="2.2"/>
      <circle cx="51" cy="39" r="3" fill="#78350F"/>
      <circle cx="69" cy="39" r="3" fill="#78350F"/>
      <path d="M48 49 Q60 62 72 49" fill="none" stroke="#78350F" stroke-width="3" stroke-linecap="round"/>
      <circle cx="44" cy="47" r="3.5" fill="#FB7185" opacity="0.6"/>
      <circle cx="76" cy="47" r="3.5" fill="#FB7185" opacity="0.6"/>
    `),
    "难过": wrap("sky", `
      <circle cx="60" cy="44" r="24" fill="#93C5FD" stroke="#2563EB" stroke-width="2.2"/>
      <circle cx="51" cy="40" r="3" fill="#1E3A8A"/>
      <circle cx="69" cy="40" r="3" fill="#1E3A8A"/>
      <path d="M50 56 Q60 48 70 56" fill="none" stroke="#1E3A8A" stroke-width="2.8" stroke-linecap="round"/>
      <path d="M72 46 C72 46 76 52 76 54 A4 4 0 0 1 68 54 C68 52 72 46 72 46 Z" fill="#2563EB"/>
    `),
    "老师": wrap("navy", `
      <rect x="20" y="18" width="46" height="32" rx="4" fill="#15803D" stroke="#92400E" stroke-width="2.5"/>
      <text x="43" y="39" text-anchor="middle" font-size="13" font-weight="700" fill="#FFFFFF">A·汉</text>
      <circle cx="82" cy="31" r="10" fill="#FDBA74"/>
      <path d="M66 72 C66 56 73 48 82 48 C91 48 98 56 98 72 Z" fill="#2B4677"/>
      <line x1="69" y1="53" x2="54" y2="38" stroke="#92400E" stroke-width="2.4" stroke-linecap="round"/>
    `),
    "医生": wrap("rose", `
      <circle cx="60" cy="30" r="12" fill="#FDBA74"/>
      <rect x="48" y="15" width="24" height="9" rx="3" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="1.5"/>
      <path d="M58 17 H62 V22 H58 Z M56 19 H64 V20.5 H56 Z" fill="#DC2626"/>
      <path d="M36 74 C36 54 46 46 60 46 C74 46 84 54 84 74 Z" fill="#FFFFFF" stroke="#2B4677" stroke-width="2.2"/>
      <path d="M52 48 V60 A8 8 0 0 0 68 60 V48" fill="none" stroke="#2563EB" stroke-width="2.4"/>
    `),
    "朋友": wrap("jade", `
      <circle cx="44" cy="32" r="10" fill="#FDBA74"/>
      <path d="M28 72 C28 56 34 48 44 48 C54 48 60 56 60 72 Z" fill="#2B4677"/>
      <circle cx="76" cy="32" r="10" fill="#FDBA74"/>
      <path d="M60 72 C60 56 66 48 76 48 C86 48 92 56 92 72 Z" fill="#1E8E5A"/>
      <path d="M60 22 C60 22 54 18 54 15 C54 13 56 12 58 13 C59 13 60 14 60 15 C60 14 61 13 62 13 C64 12 66 13 66 15 C66 18 60 22 60 22 Z" fill="#C83E37"/>
    `),
    "爸爸": wrap("navy", `
      <circle cx="60" cy="31" r="13" fill="#FDBA74"/>
      <path d="M47 26 C49 16 71 16 73 26 Z" fill="#1E293B"/>
      <path d="M36 74 C36 55 46 47 60 47 C74 47 84 55 84 74 Z" fill="#2B4677"/>
      <polygon points="60,48 56,64 60,69 64,64" fill="#C83E37"/>
    `),
    "妈妈": wrap("rose", `
      <circle cx="60" cy="31" r="14" fill="#7C2D12"/>
      <circle cx="60" cy="33" r="12" fill="#FDBA74"/>
      <path d="M36 74 C36 55 46 47 60 47 C74 47 84 55 84 74 Z" fill="#C83E37"/>
      <path d="M51 48 Q60 55 69 48" fill="none" stroke="#FDE68A" stroke-width="2.5"/>
    `),
    "比": wrap("indigo", `
      <line x1="60" y1="20" x2="60" y2="70" stroke="#4F46E5" stroke-width="3.5" stroke-linecap="round"/>
      <line x1="44" y1="70" x2="76" y2="70" stroke="#4F46E5" stroke-width="3.5" stroke-linecap="round"/>
      <line x1="28" y1="30" x2="92" y2="24" stroke="#2B4677" stroke-width="3" stroke-linecap="round"/>
      <path d="M22 48 H42 A10 10 0 0 1 22 48 Z" fill="#F59E0B"/>
      <path d="M78 42 H98 A10 10 0 0 1 78 42 Z" fill="#1E8E5A"/>
      <line x1="32" y1="30" x2="32" y2="48" stroke="#64748B" stroke-width="1.8"/>
      <line x1="88" y1="24" x2="88" y2="42" stroke="#64748B" stroke-width="1.8"/>
    `),
    "大": wrap("peach", `
      <circle cx="48" cy="46" r="24" fill="#C83E37"/>
      <circle cx="88" cy="58" r="9" fill="#CBD5E1"/>
      <text x="48" y="53" text-anchor="middle" font-size="22" font-weight="700" fill="#FFFFFF">大</text>
    `),
    "小": wrap("teal", `
      <circle cx="42" cy="44" r="22" fill="#CBD5E1"/>
      <circle cx="82" cy="54" r="12" fill="#0D9488"/>
      <text x="82" y="59" text-anchor="middle" font-size="13" font-weight="700" fill="#FFFFFF">小</text>
    `),
    "环境": wrap("jade", `
      <circle cx="60" cy="45" r="23" fill="#0EA5E9"/>
      <path d="M46 34 C53 31 61 36 58 45 C54 52 46 50 43 44 Z" fill="#22C55E"/>
      <path d="M66 36 C74 36 79 44 76 54 C70 57 65 51 64 44 Z" fill="#16A34A"/>
      <path d="M60 22 C63 14 71 13 73 19 C68 23 63 23 60 22 Z" fill="#15803D"/>
    `),
    "聪明": wrap("amber", `
      <path d="M60 18 C47 18 39 27 39 38 C39 46 45 51 49 56 H71 C75 51 81 46 81 38 C81 27 73 18 60 18 Z" fill="#FDE047" stroke="#D97706" stroke-width="2.2"/>
      <rect x="50" y="58" width="20" height="6" rx="2" fill="#64748B"/>
      <rect x="53" y="66" width="14" height="5" rx="2" fill="#475569"/>
      <path d="M55 44 L60 36 L65 44" fill="none" stroke="#B45309" stroke-width="2.4" stroke-linecap="round"/>
    `),
    "面包": wrap("amber", `
      <path d="M26 56 C26 36 42 26 60 26 C78 26 94 36 94 56 C94 65 86 70 76 70 H44 C34 70 26 65 26 56 Z" fill="#D97706" stroke="#92400E" stroke-width="2.2"/>
      <path d="M32 54 C32 39 45 31 60 31 C75 31 88 39 88 54" fill="#FBBF24"/>
      <line x1="45" y1="35" x2="39" y2="48" stroke="#92400E" stroke-width="2.6" stroke-linecap="round"/>
      <line x1="60" y1="32" x2="55" y2="47" stroke="#92400E" stroke-width="2.6" stroke-linecap="round"/>
      <line x1="75" y1="35" x2="70" y2="48" stroke="#92400E" stroke-width="2.6" stroke-linecap="round"/>
    `),
    "铅笔": wrap("peach", `
      <g transform="rotate(-32 60 44)">
        <rect x="26" y="37" width="54" height="14" rx="2" fill="#F59E0B" stroke="#B45309" stroke-width="2"/>
        <rect x="26" y="42" width="54" height="4" fill="#FDE047"/>
        <rect x="18" y="37" width="10" height="14" rx="3" fill="#FB7185" stroke="#BE123C" stroke-width="1.8"/>
        <rect x="25" y="37" width="5" height="14" fill="#CBD5E1"/>
        <polygon points="80,37 96,44 80,51" fill="#FEF3C7" stroke="#B45309" stroke-width="1.8" stroke-linejoin="round"/>
        <polygon points="90,41.5 96,44 90,46.5" fill="#1E293B"/>
      </g>
    `),
    "眼镜": wrap("navy", `
      <circle cx="40" cy="48" r="15" fill="#E0F2FE" stroke="#2B4677" stroke-width="3.2"/>
      <circle cx="80" cy="48" r="15" fill="#E0F2FE" stroke="#2B4677" stroke-width="3.2"/>
      <path d="M55 47 Q60 41 65 47" fill="none" stroke="#2B4677" stroke-width="3.2" stroke-linecap="round"/>
      <line x1="18" y1="45" x2="25" y2="46" stroke="#2B4677" stroke-width="3" stroke-linecap="round"/>
      <line x1="95" y1="46" x2="102" y2="45" stroke="#2B4677" stroke-width="3" stroke-linecap="round"/>
      <path d="M33 41 L38 38 M73 41 L78 38" stroke="#FFFFFF" stroke-width="2.6" stroke-linecap="round"/>
    `),
    "香蕉": wrap("amber", `
      <path d="M28 58 C44 68 74 58 88 26 C92 36 86 64 62 72 C44 77 30 68 28 58 Z" fill="#FACC15" stroke="#CA8A04" stroke-width="2.2" stroke-linejoin="round"/>
      <path d="M85 24 L91 18" stroke="#78350F" stroke-width="3.5" stroke-linecap="round"/>
      <path d="M40 60 C55 61 73 50 82 33" fill="none" stroke="#FEF08A" stroke-width="2.6" stroke-linecap="round"/>
    `),
    "葡萄": wrap("violet", `
      <path d="M60 14 C64 14 70 18 72 22 C66 24 61 22 60 14 Z" fill="#16A34A"/>
      <line x1="60" y1="14" x2="60" y2="25" stroke="#78350F" stroke-width="2.8" stroke-linecap="round"/>
      <circle cx="48" cy="34" r="8.5" fill="#7C3AED"/><circle cx="60" cy="32" r="8.5" fill="#8B5CF6"/><circle cx="72" cy="34" r="8.5" fill="#7C3AED"/>
      <circle cx="52" cy="46" r="8.5" fill="#6D28D9"/><circle cx="68" cy="46" r="8.5" fill="#8B5CF6"/>
      <circle cx="60" cy="58" r="8.5" fill="#7C3AED"/><circle cx="60" cy="69" r="7.5" fill="#6D28D9"/>
    `),
    "饺子": wrap("peach", `
      <ellipse cx="60" cy="68" rx="34" ry="8" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="1.8"/>
      <path d="M28 56 C28 32 92 32 92 56 C80 65 40 65 28 56 Z" fill="#FEF3C7" stroke="#D97706" stroke-width="2.2"/>
      <path d="M35 44 Q42 36 48 41 Q54 34 60 39 Q66 34 72 41 Q78 36 85 44" fill="none" stroke="#D97706" stroke-width="2.2" stroke-linecap="round"/>
    `),
    "火锅": wrap("rose", `
      <path d="M26 42 H94 C94 62 79 72 60 72 C41 72 26 62 26 42 Z" fill="#2B4677"/>
      <ellipse cx="60" cy="42" rx="34" ry="9" fill="#DC2626"/>
      <path d="M60 33 C52 38 68 46 60 51 A34 9 0 0 1 60 33 Z" fill="#FEF3C7"/>
      <path d="M46 24 Q43 18 47 13 M60 22 Q57 15 61 10 M74 24 Q71 18 75 13" stroke="#EA580C" stroke-width="2.4" stroke-linecap="round" fill="none"/>
      <line x1="20" y1="44" x2="26" y2="44" stroke="#1E293B" stroke-width="4" stroke-linecap="round"/>
      <line x1="94" y1="44" x2="100" y2="44" stroke="#1E293B" stroke-width="4" stroke-linecap="round"/>
    `),
    "巧克力": wrap("amber", `
      <rect x="34" y="16" width="52" height="58" rx="5" fill="#78350F" stroke="#451A03" stroke-width="2.2"/>
      <line x1="60" y1="16" x2="60" y2="74" stroke="#451A03" stroke-width="2"/>
      <line x1="34" y1="35" x2="86" y2="35" stroke="#451A03" stroke-width="2"/>
      <line x1="34" y1="54" x2="86" y2="54" stroke="#451A03" stroke-width="2"/>
      <polygon points="34,54 86,44 86,74 34,74" fill="#DC2626"/>
      <line x1="34" y1="54" x2="86" y2="44" stroke="#FDE047" stroke-width="3"/>
    `),
    "裙子": wrap("rose", `
      <rect x="44" y="20" width="32" height="8" rx="3" fill="#BE123C"/>
      <path d="M44 28 H76 L92 70 Q76 75 60 70 Q44 75 28 70 Z" fill="#F43F5E" stroke="#BE123C" stroke-width="2"/>
      <line x1="54" y1="28" x2="48" y2="71" stroke="#FDA4AF" stroke-width="1.8"/>
      <line x1="66" y1="28" x2="72" y2="71" stroke="#FDA4AF" stroke-width="1.8"/>
    `),
    "裤子": wrap("navy", `
      <path d="M36 18 H84 L88 72 H66 L60 42 L54 72 H32 Z" fill="#2563EB" stroke="#1E3A8A" stroke-width="2.2" stroke-linejoin="round"/>
      <line x1="36" y1="26" x2="84" y2="26" stroke="#93C5FD" stroke-width="2.2"/>
    `),
    "鞋": wrap("teal", `
      <path d="M24 58 H94 C96 58 96 68 90 68 H26 C22 68 22 60 24 58 Z" fill="#FFFFFF" stroke="#0F766E" stroke-width="2"/>
      <path d="M26 58 V36 L44 36 C50 44 62 46 74 47 C86 48 92 52 94 58 Z" fill="#0D9488"/>
      <line x1="52" y1="43" x2="60" y2="49" stroke="#FFFFFF" stroke-width="2.2" stroke-linecap="round"/>
      <line x1="61" y1="45" x2="69" y2="51" stroke="#FFFFFF" stroke-width="2.2" stroke-linecap="round"/>
    `),
    "帽子": wrap("amber", `
      <path d="M32 52 C32 28 88 28 88 52 Z" fill="#D97706" stroke="#92400E" stroke-width="2.2"/>
      <rect x="32" y="47" width="56" height="7" fill="#C83E37"/>
      <ellipse cx="60" cy="56" rx="44" ry="8" fill="#F59E0B" stroke="#92400E" stroke-width="2"/>
    `),
    "钥匙": wrap("amber", `
      <circle cx="40" cy="44" r="15" fill="none" stroke="#D97706" stroke-width="5"/>
      <circle cx="40" cy="44" r="5" fill="#FFFBEB" stroke="#B45309" stroke-width="2"/>
      <line x1="55" y1="44" x2="96" y2="44" stroke="#D97706" stroke-width="5" stroke-linecap="round"/>
      <line x1="80" y1="44" x2="80" y2="56" stroke="#D97706" stroke-width="4.5" stroke-linecap="round"/>
      <line x1="90" y1="44" x2="90" y2="53" stroke="#D97706" stroke-width="4.5" stroke-linecap="round"/>
    `),
    "钱包": wrap("peach", `
      <rect x="24" y="24" width="72" height="46" rx="8" fill="#B45309" stroke="#78350F" stroke-width="2.2"/>
      <rect x="68" y="38" width="28" height="18" rx="5" fill="#D97706" stroke="#78350F" stroke-width="2"/>
      <circle cx="77" cy="47" r="3.2" fill="#FEF08A"/>
    `),
    "书包": wrap("indigo", `
      <path d="M48 22 C48 14 72 14 72 22" fill="none" stroke="#312E81" stroke-width="3.5"/>
      <rect x="32" y="22" width="56" height="50" rx="12" fill="#4F46E5" stroke="#312E81" stroke-width="2.2"/>
      <rect x="40" y="44" width="40" height="20" rx="6" fill="#818CF8"/>
      <line x1="40" y1="36" x2="80" y2="36" stroke="#C7D2FE" stroke-width="2.4" stroke-linecap="round"/>
    `),
    "照相机": wrap("navy", `
      <path d="M44 26 L50 18 H70 L76 26 Z" fill="#1E293B"/>
      <rect x="24" y="26" width="72" height="44" rx="8" fill="#2B4677" stroke="#1E293B" stroke-width="2.2"/>
      <circle cx="60" cy="48" r="14" fill="#E0F2FE" stroke="#1E293B" stroke-width="3"/>
      <circle cx="60" cy="48" r="7" fill="#2563EB"/>
      <circle cx="83" cy="35" r="3.5" fill="#FDE047"/>
    `),
    "耳机": wrap("violet", `
      <path d="M32 52 V44 A28 28 0 0 1 88 44 V52" fill="none" stroke="#4F46E5" stroke-width="5.5" stroke-linecap="round"/>
      <rect x="24" y="46" width="14" height="24" rx="6" fill="#7C3AED"/>
      <rect x="82" y="46" width="14" height="24" rx="6" fill="#7C3AED"/>
    `),
    "礼物": wrap("rose", `
      <rect x="30" y="34" width="60" height="38" rx="5" fill="#F43F5E"/>
      <rect x="26" y="26" width="68" height="12" rx="4" fill="#E11D48"/>
      <rect x="55" y="26" width="10" height="46" fill="#FDE047"/>
      <path d="M60 26 C50 12 38 18 46 26 Z M60 26 C70 12 82 18 74 26 Z" fill="#FACC15"/>
    `),
    "信": wrap("sky", `
      <rect x="22" y="22" width="76" height="48" rx="6" fill="#FFFFFF" stroke="#2563EB" stroke-width="2.4"/>
      <polyline points="24,24 60,50 96,24" fill="none" stroke="#2563EB" stroke-width="2.4" stroke-linejoin="round"/>
      <circle cx="60" cy="48" r="5" fill="#C83E37"/>
    `),
    "床": wrap("indigo", `
      <rect x="22" y="24" width="10" height="48" rx="3" fill="#78350F"/>
      <rect x="88" y="42" width="10" height="30" rx="3" fill="#78350F"/>
      <rect x="32" y="46" width="56" height="14" rx="4" fill="#4F46E5"/>
      <rect x="34" y="36" width="20" height="10" rx="4" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="1.6"/>
      <rect x="22" y="58" width="76" height="8" rx="2" fill="#92400E"/>
    `),
    "窗户": wrap("sky", `
      <rect x="28" y="16" width="64" height="56" rx="5" fill="#BAE6FD" stroke="#2B4677" stroke-width="3"/>
      <line x1="60" y1="16" x2="60" y2="72" stroke="#2B4677" stroke-width="2.8"/>
      <line x1="28" y1="44" x2="92" y2="44" stroke="#2B4677" stroke-width="2.8"/>
      <circle cx="44" cy="30" r="5" fill="#FDE047"/>
    `),
    "灯": wrap("amber", `
      <line x1="60" y1="10" x2="60" y2="26" stroke="#475569" stroke-width="2.6"/>
      <path d="M38 48 L46 26 H74 L82 48 Z" fill="#F59E0B" stroke="#B45309" stroke-width="2"/>
      <circle cx="60" cy="52" r="7" fill="#FEF08A"/>
      <path d="M44 60 L38 72 M60 62 V74 M76 60 L82 72" stroke="#F59E0B" stroke-width="2.4" stroke-linecap="round" opacity="0.75"/>
    `),
    "云": wrap("sky", `
      <path d="M32 60 H88 C95 60 100 54 100 47 C100 40 94 35 86 35 C84 25 75 19 64 20 C55 20 48 26 45 34 C35 33 26 39 26 49 C24 54 27 60 32 60 Z" fill="#FFFFFF" stroke="#60A5FA" stroke-width="2.4"/>
    `),
    "刮风": wrap("teal", `
      <path d="M22 34 H72 C80 34 84 29 84 24 C84 19 79 16 74 18" fill="none" stroke="#0D9488" stroke-width="3.6" stroke-linecap="round"/>
      <path d="M18 48 H88 C96 48 100 43 100 38 C100 33 95 30 90 32" fill="none" stroke="#0284C7" stroke-width="3.6" stroke-linecap="round"/>
      <path d="M28 62 H68 C74 62 78 66 78 70 C78 74 73 76 69 74" fill="none" stroke="#0D9488" stroke-width="3.4" stroke-linecap="round"/>
    `),
    "海": wrap("sky", `
      <circle cx="84" cy="24" r="10" fill="#FBBF24"/>
      <path d="M14 52 Q30 42 46 52 T78 52 T108 52 V76 H14 Z" fill="#0284C7"/>
      <path d="M14 64 Q30 55 46 64 T78 64 T108 64 V78 H14 Z" fill="#0EA5E9"/>
    `),
    "桥": wrap("navy", `
      <line x1="16" y1="48" x2="104" y2="48" stroke="#2B4677" stroke-width="4" stroke-linecap="round"/>
      <path d="M22 48 Q60 16 98 48" fill="none" stroke="#C83E37" stroke-width="3.5"/>
      <line x1="40" y1="36" x2="40" y2="48" stroke="#C83E37" stroke-width="2"/>
      <line x1="60" y1="32" x2="60" y2="48" stroke="#C83E37" stroke-width="2"/>
      <line x1="80" y1="36" x2="80" y2="48" stroke="#C83E37" stroke-width="2"/>
      <path d="M18 62 Q38 56 58 62 T102 62" stroke="#38BDF8" stroke-width="3" fill="none"/>
    `),
    "画画": wrap("violet", `
      <path d="M60 18 C38 18 24 32 24 48 C24 64 38 72 52 72 C58 72 62 67 60 62 C58 58 61 54 66 54 H76 C88 54 96 46 96 36 C96 24 80 18 60 18 Z" fill="#FEF3C7" stroke="#B45309" stroke-width="2.2"/>
      <circle cx="42" cy="40" r="5" fill="#DC2626"/><circle cx="56" cy="32" r="5" fill="#2563EB"/>
      <circle cx="72" cy="34" r="5" fill="#16A34A"/><circle cx="42" cy="54" r="5" fill="#7C3AED"/>
    `),
    "毕业": wrap("navy", `
      <polygon points="60,20 98,36 60,52 22,36" fill="#2B4677"/>
      <path d="M36 44 V60 C36 66 84 66 84 60 V44" fill="#1E3359"/>
      <line x1="92" y1="38" x2="92" y2="62" stroke="#F59E0B" stroke-width="2.6"/>
      <circle cx="92" cy="64" r="4" fill="#F59E0B"/>
    `),
    "生气": wrap("rose", `
      <circle cx="60" cy="46" r="24" fill="#FCA5A5" stroke="#DC2626" stroke-width="2.2"/>
      <line x1="45" y1="36" x2="55" y2="41" stroke="#7F1D1D" stroke-width="2.6" stroke-linecap="round"/>
      <line x1="75" y1="36" x2="65" y2="41" stroke="#7F1D1D" stroke-width="2.6" stroke-linecap="round"/>
      <circle cx="51" cy="44" r="2.6" fill="#7F1D1D"/><circle cx="69" cy="44" r="2.6" fill="#7F1D1D"/>
      <path d="M49 58 Q60 50 71 58" fill="none" stroke="#7F1D1D" stroke-width="2.6" stroke-linecap="round"/>
    `),
    "颜色": wrap("indigo", `
      <circle cx="46" cy="38" r="15" fill="#EF4444" opacity="0.85"/>
      <circle cx="74" cy="38" r="15" fill="#3B82F6" opacity="0.85"/>
      <circle cx="60" cy="56" r="15" fill="#22C55E" opacity="0.85"/>
    `),
    "红": wrap("rose", `<circle cx="60" cy="44" r="24" fill="#DC2626"/><text x="60" y="52" text-anchor="middle" font-size="22" font-weight="700" fill="#FFFFFF" font-family="serif">红</text>`),
    "白": wrap("navy", `<circle cx="60" cy="44" r="24" fill="#FFFFFF" stroke="#94A3B8" stroke-width="2.5"/><text x="60" y="52" text-anchor="middle" font-size="22" font-weight="700" fill="#334155" font-family="serif">白</text>`),
    "黑": wrap("navy", `<circle cx="60" cy="44" r="24" fill="#1E293B"/><text x="60" y="52" text-anchor="middle" font-size="22" font-weight="700" fill="#FFFFFF" font-family="serif">黑</text>`),
    "蓝": wrap("sky", `<circle cx="60" cy="44" r="24" fill="#2563EB"/><text x="60" y="52" text-anchor="middle" font-size="22" font-weight="700" fill="#FFFFFF" font-family="serif">蓝</text>`),
    "绿": wrap("jade", `<circle cx="60" cy="44" r="24" fill="#16A34A"/><text x="60" y="52" text-anchor="middle" font-size="22" font-weight="700" fill="#FFFFFF" font-family="serif">绿</text>`),
    "黄": wrap("amber", `<circle cx="60" cy="44" r="24" fill="#FACC15" stroke="#CA8A04" stroke-width="2"/><text x="60" y="52" text-anchor="middle" font-size="22" font-weight="700" fill="#78350F" font-family="serif">黄</text>`)
  };

  // Ánh xạ các từ đồng nghĩa / cùng nhóm về bộ minh họa trực quan tương ứng
  const ALIASES = {
    "碗": "米饭", "早饭": "米饭", "午饭": "米饭", "晚饭": "米饭", "汤": "米饭", "饿": "米饭",
    "包子": "吃", "羊肉": "菜", "糖": "巧克力", "甜": "西瓜", "辣": "火锅", "新鲜": "水果",
    "渴": "喝",
    "日": "太阳", "晴": "太阳", "明": "太阳", "早上": "太阳",
    "月": "月亮", "晚上": "月亮",
    "冬天": "下雪", "季节": "春天",
    "春天": "花", "草": "树",
    "天气": "阴",
    "爬山": "山",
    "木": "树",
    "旅游": "机场", "飞机": "机场",
    "火车": "火车站", "路": "地图", "街道": "地图", "城市": "公司", "宾馆": "房间", "家": "房间", "厨房": "房间", "电梯": "公司",
    "教室": "学校", "学生": "学校", "课": "学校", "考试": "学校", "黑板": "学校", "数学": "学校", "成绩": "学校",
    "图书馆": "书", "学习": "书", "汉语": "书", "读": "书", "写": "书", "复习": "书", "练习": "书", "问题": "书", "懂": "书", "记得": "书", "词典": "书", "字": "书", "作业": "书", "故事": "书", "历史": "书", "新闻": "报纸",
    "超市": "商店", "东西": "商店", "卖": "钱", "块": "钱",
    "生病": "药", "感冒": "药", "发烧": "热", "健康": "医院", "洗手间": "洗澡",
    "打电话": "手机", "喂": "手机", "上网": "电脑",
    "照片": "照相机", "拍照": "照相机",
    "现在": "手表", "分钟": "手表", "小时": "手表", "时间": "手表", "点": "手表",
    "穿": "衣服", "起床": "床",
    "多少钱": "钱", "买": "钱", "贵": "钱", "便宜": "钱",
    "运动": "跑步", "锻炼": "跑步", "走": "跑步", "玩": "踢足球",
    "听": "唱歌", "音乐": "唱歌",
    "休息": "睡觉", "累": "睡觉",
    "洗": "洗澡", "干净": "洗澡", "打扫": "洗澡",
    "看": "眼睛", "看见": "眼睛", "清楚": "眼睛",
    "坐": "椅子",
    "住": "房间", "回": "房间",
    "北京": "中国", "文化": "中国",
    "工作": "公司", "忙": "公司", "上班": "公司", "下班": "公司",
    "谢谢": "你好", "不客气": "你好", "对不起": "你好", "没关系": "你好", "再见": "你好", "告诉": "你好", "说": "你好", "问": "你好", "回答": "你好", "介绍": "你好", "聊天": "你好", "欢迎": "你好", "请": "你好", "叫": "你好",
    "喜欢": "爱", "关心": "爱", "照顾": "爱", "帮助": "爱", "热情": "爱", "结婚": "爱", "可爱": "爱",
    "快乐": "高兴", "笑": "高兴", "好": "高兴", "满意": "高兴", "漂亮": "花", "生日": "蛋糕", "舒服": "高兴", "成功": "高兴",
    "担心": "难过", "哭": "难过", "害怕": "难过", "紧张": "难过",
    "同学": "朋友", "认识": "朋友", "相信": "朋友", "同意": "朋友", "大家": "朋友", "见面": "朋友", "礼貌": "朋友", "我们": "朋友", "孩子": "朋友", "服务员": "朋友",
    "儿子": "爸爸", "先生": "爸爸", "人": "朋友", "哥哥": "爸爸", "弟弟": "爸爸", "爷爷": "爸爸", "丈夫": "爸爸", "他": "爸爸",
    "女儿": "妈妈", "小姐": "妈妈", "姐姐": "妈妈", "妹妹": "妈妈", "奶奶": "妈妈", "妻子": "妈妈", "她": "妈妈",
    "发现": "聪明", "办法": "聪明", "经验": "聪明", "计划": "聪明", "保护": "环境"
  };

  // Số đếm kiểu con dấu triện đỏ thanh lịch + số Ả Rập
  const NUM_MAP = {
    "零": "0", "一": "1", "二": "2", "两": "2", "三": "3", "四": "4",
    "五": "5", "六": "6", "七": "7", "八": "8", "九": "9", "十": "10",
    "百": "100", "千": "1K", "万": "1W"
  };

  function renderNumberArt(hanzi, digit) {
    return wrap("rose", `
      <rect x="33" y="14" width="54" height="60" rx="12" fill="#C83E37"/>
      <rect x="38" y="19" width="44" height="50" rx="8" fill="none" stroke="#FCA5A5" stroke-width="1.6" stroke-dasharray="3 2"/>
      <text x="60" y="51" text-anchor="middle" font-size="30" font-weight="700" fill="#FFFFFF" font-family="serif">${esc(hanzi)}</text>
      <circle cx="88" cy="22" r="12" fill="#2B4677"/>
      <text x="88" y="26.5" text-anchor="middle" font-size="11.5" font-weight="800" fill="#FFFFFF">${esc(digit)}</text>
    `);
  }

  // Minh họa theo Chủ đề (Topic) cho các từ trừu tượng / ngữ pháp / thời gian
  function renderTopicFallback(wordObj) {
    const t = String((wordObj && wordObj.topic) || "").toLowerCase();
    const hz = (wordObj && wordObj.hanzi) || "汉";
    const firstCh = Array.from(hz)[0] || "汉";

    if (t.includes("thời gian") || t.includes("số đếm")) {
      return wrap("sky", `
        <rect x="28" y="18" width="64" height="54" rx="8" fill="#FFFFFF" stroke="#2563EB" stroke-width="2.2"/>
        <rect x="28" y="18" width="64" height="16" rx="6" fill="#2563EB"/>
        <circle cx="42" cy="18" r="3" fill="#1E3A8A"/>
        <circle cx="78" cy="18" r="3" fill="#1E3A8A"/>
        <text x="60" y="59" text-anchor="middle" font-size="22" font-weight="700" fill="#2B4677" font-family="serif">${esc(hz.slice(0, 2))}</text>
      `);
    }
    if (t.includes("ngữ pháp") || t.includes("liên từ") || t.includes("cấu trúc")) {
      return wrap("indigo", `
        <rect x="16" y="26" width="34" height="34" rx="9" fill="#4F46E5"/>
        <rect x="70" y="26" width="34" height="34" rx="9" fill="#2B4677"/>
        <path d="M50 43 H70" stroke="#C83E37" stroke-width="3.5" stroke-linecap="round"/>
        <polygon points="66,37 74,43 66,49" fill="#C83E37"/>
        <text x="33" y="49" text-anchor="middle" font-size="16" font-weight="700" fill="#FFFFFF" font-family="serif">${esc(firstCh)}</text>
        <text x="87" y="49" text-anchor="middle" font-size="16" font-weight="700" fill="#FFFFFF" font-family="serif">${esc(Array.from(hz)[1] || "句")}</text>
      `);
    }
    if (t.includes("động từ") || t.includes("đi lại")) {
      return wrap("teal", `
        <circle cx="60" cy="44" r="24" fill="#FFFFFF" stroke="#0D9488" stroke-width="2.4"/>
        <path d="M30 44 H42 M78 44 H92" stroke="#0D9488" stroke-width="2.6" stroke-linecap="round"/>
        <polygon points="88,39 97,44 88,49" fill="#0D9488"/>
        <text x="60" y="52" text-anchor="middle" font-size="24" font-weight="700" fill="#0F766E" font-family="serif">${esc(hz.slice(0, 2))}</text>
      `);
    }
    if (t.includes("cảm xúc") || t.includes("giao tiếp") || t.includes("quan hệ")) {
      return wrap("violet", `
        <rect x="24" y="18" width="72" height="44" rx="14" fill="#FFFFFF" stroke="#7C3AED" stroke-width="2.2"/>
        <polygon points="44,62 36,74 56,62" fill="#FFFFFF" stroke="#7C3AED" stroke-width="2" stroke-linejoin="round"/>
        <text x="60" y="48" text-anchor="middle" font-size="21" font-weight="700" fill="#6D28D9" font-family="serif">${esc(hz.slice(0, 2))}</text>
      `);
    }
    if (t.includes("tính từ") || t.includes("miêu tả")) {
      return wrap("amber", `
        <polygon points="60,12 69,32 91,34 74,48 79,70 60,59 41,70 46,48 29,34 51,32" fill="#FDE68A" stroke="#D97706" stroke-width="2"/>
        <text x="60" y="50" text-anchor="middle" font-size="18" font-weight="700" fill="#92400E" font-family="serif">${esc(hz.slice(0, 2))}</text>
      `);
    }

    // Mặc định: thẻ Hán tự trang nhã với viền ô chữ điền
    return wrap("navy", `
      <rect x="30" y="14" width="60" height="60" rx="10" fill="#FFFFFF" stroke="#C83E37" stroke-width="2"/>
      <line x1="60" y1="14" x2="60" y2="74" stroke="#FECACA" stroke-width="1.2" stroke-dasharray="3 2"/>
      <line x1="30" y1="44" x2="90" y2="44" stroke="#FECACA" stroke-width="1.2" stroke-dasharray="3 2"/>
      <text x="60" y="53" text-anchor="middle" font-size="${hz.length > 2 ? 17 : hz.length === 2 ? 22 : 30}" font-weight="700" fill="#C83E37" font-family="serif">${esc(hz.slice(0, 3))}</text>
    `);
  }

  function renderSvg(wordObj, extraClass = "") {
    const hz = (wordObj && wordObj.hanzi) || "";
    let art = null;
    if (ART[hz]) {
      art = ART[hz];
    } else if (ALIASES[hz] && ART[ALIASES[hz]]) {
      art = ART[ALIASES[hz]];
    } else if (NUM_MAP[hz] !== undefined) {
      art = renderNumberArt(hz, NUM_MAP[hz]);
    } else {
      art = renderTopicFallback(wordObj);
    }
    return `<div class="vocab-illust-box ${extraClass}" style="background:${art.bg};">${art.svg}</div>`;
  }

  function hasCustomArt(hanzi) {
    return !!(ART[hanzi] || ALIASES[hanzi] || NUM_MAP[hanzi] !== undefined);
  }

  return { renderSvg, hasCustomArt };
})();
