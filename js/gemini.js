/* ==========================================================================
   Hán Ngữ Studio — Tích hợp Gemini API (Interactions API v1)
   Sử dụng các model mới nhất: gemini-helium (mặc định), gemini-4-neon,
   gemini-3.5-flash-lite. Hỗ trợ Structured JSON Output & Chấm chữ viết tay.
   ========================================================================== */

window.HANYU_GEMINI = (function () {
  const INTERACTIONS_URL = "https://generativelanguage.googleapis.com/v1/interactions";
  const ALLOWED_MODELS = [
    { id: "gemini-helium", label: "Gemini Helium (Mặc định · Nhanh & Tối ưu)" },
    { id: "gemini-4-neon", label: "Gemini 4 Neon (Thông minh vượt trội · Ngữ pháp sâu)" },
    { id: "gemini-3.5-flash-lite", label: "Gemini 3.5 Flash-Lite (Siêu nhanh · Tiết kiệm)" }
  ];

  function getConfig() {
    const s = window.HANYU_STORE.getState().settings;
    const validModel = ALLOWED_MODELS.some((m) => m.id === s.geminiModel)
      ? s.geminiModel
      : "gemini-helium";
    return {
      apiKey: (s.geminiKey || "").trim(),
      model: validModel
    };
  }

  function extractTextFromInteraction(data) {
    if (!data) return "";
    // Chuẩn Interactions API v1: steps array -> trailing model_output -> text parts
    if (Array.isArray(data.steps) && data.steps.length) {
      const modelSteps = data.steps.filter((st) => st.type === "model_output");
      if (modelSteps.length) {
        const last = modelSteps[modelSteps.length - 1];
        if (Array.isArray(last.content)) {
          const texts = last.content
            .filter((p) => p.type === "text" && typeof p.text === "string")
            .map((p) => p.text);
          if (texts.length) return texts.join("\n").trim();
        }
      }
      // Fallback: gom tất cả text trong model_output
      const all = [];
      data.steps.forEach((st) => {
        if (st.type === "model_output" && Array.isArray(st.content)) {
          st.content.forEach((p) => {
            if (p.type === "text" && p.text) all.push(p.text);
          });
        }
      });
      if (all.length) return all.join("\n").trim();
    }
    if (typeof data.output_text === "string") return data.output_text.trim();
    if (Array.isArray(data.outputs)) {
      const texts = data.outputs.filter((o) => o.text).map((o) => o.text);
      if (texts.length) return texts.join("\n").trim();
    }
    return "";
  }

  async function callInteractions({ input, systemInstruction, responseSchema, modelOverride }) {
    const cfg = getConfig();
    if (!cfg.apiKey) {
      throw new Error("Bạn chưa nhập Gemini API Key. Hãy bấm nút 'Cài đặt AI' ở góc trên phải để dán API key.");
    }

    const body = {
      model: modelOverride || cfg.model,
      input: input,
      store: false
    };
    if (systemInstruction) {
      body.system_instruction = systemInstruction;
    }
    if (responseSchema) {
      body.response_format = {
        type: "text",
        mime_type: "application/json",
        schema: responseSchema
      };
    }

    const useProxy = window.HANYU_STORE && window.HANYU_STORE.isServerConnected();
    const url = useProxy ? "/api/gemini_proxy" : INTERACTIONS_URL;
    const headers = { "Content-Type": "application/json" };

    if (useProxy) {
      headers["X-Target-Url"] = INTERACTIONS_URL;
      headers["X-Gemini-Key"] = cfg.apiKey;
    } else {
      headers["x-goog-api-key"] = cfg.apiKey;
    }

    const res = await fetch(url, {
      method: "POST",
      headers,
      body: JSON.stringify(body)
    });

    const rawText = await res.text();
    let json = null;
    try {
      json = JSON.parse(rawText);
    } catch (e) {}

    if (!res.ok) {
      const apiErr =
        (json && json.error && (json.error.message || json.error)) ||
        rawText.slice(0, 260) ||
        "Lỗi kết nối Gemini API";
      throw new Error(`Gemini API (${res.status}): ${apiErr}`);
    }

    const outText = extractTextFromInteraction(json);
    if (!outText) {
      throw new Error("Gemini không trả về nội dung văn bản. Hãy thử lại.");
    }
    return outText;
  }

  function parseJsonSafely(text) {
    try {
      return JSON.parse(text);
    } catch (e) {
      const cleaned = text.replace(/^```(?:json)?\s*/i, "").replace(/```\s*$/, "").trim();
      return JSON.parse(cleaned);
    }
  }

  async function testConnection() {
    const out = await callInteractions({
      input: "Hãy trả lời đúng 1 câu tiếng Việt ngắn gọn xác nhận kết nối thành công kèm một lời chúc học tiếng Trung bằng chữ Hán và Pinyin.",
      systemInstruction: "Bạn là gia sư tiếng Trung thân thiện."
    });
    return out;
  }

  async function explainMistake({ question, userAnswer, correctAnswer, extraContext }) {
    const prompt = [
      "Học viên Việt Nam vừa làm một bài tập tiếng Trung và cần giải thích rõ ràng, dễ hiểu:",
      `- Đề bài: ${question}`,
      `- Đáp án học viên chọn: ${userAnswer || "(chưa chọn)"}`,
      `- Đáp án đúng: ${correctAnswer}`,
      extraContext ? `- Ngữ cảnh thêm: ${extraContext}` : "",
      "",
      "Hãy giải thích ngắn gọn bằng tiếng Việt theo 3 ý rõ ràng:",
      "1. Tại sao đáp án đúng lại chuẩn (và nếu học viên sai thì nhầm ở đâu).",
      "2. Công thức ngữ pháp / mẹo nhớ nhanh (có Pinyin có dấu thanh điệu chuẩn).",
      "3. 1 câu ví dụ mới kèm Pinyin và nghĩa tiếng Việt."
    ]
      .filter(Boolean)
      .join("\n");

    return callInteractions({
      input: prompt,
      systemInstruction:
        "Bạn là gia sư tiếng Trung giàu kinh nghiệm dạy người Việt (HSK 1-3). Luôn viết Pinyin có dấu thanh điệu chính xác tuyệt đối, giải thích súc tích, thân thiện, dễ nhớ."
    });
  }

  async function generateExerciseSet({ topic, level, mode, count, customWords }) {
    const n = Math.min(10, Math.max(3, Number(count) || 5));
    const levelLabel =
      level === "HSK0" ? "Nhập môn (Pinyin, thanh điệu, chữ cơ bản)" : level || "HSK1";

    let modeInstruction = "";
    if (mode === "vocab") {
      modeInstruction = "Tất cả câu hỏi đều có kind='mcq' (trắc nghiệm từ vựng / Pinyin / nghĩa tiếng Việt, 4 lựa chọn).";
    } else if (mode === "cloze") {
      modeInstruction = "Tất cả câu hỏi đều có kind='cloze' (điền từ vào chỗ trống '___' trong câu tiếng Trung, 4 lựa chọn).";
    } else if (mode === "scramble") {
      modeInstruction = "Tất cả câu hỏi đều có kind='scramble' (sắp xếp các mảnh từ trong tokens thành câu tiếng Trung hoàn chỉnh).";
    } else {
      modeInstruction = "Tạo hỗn hợp cân bằng giữa kind='mcq', kind='cloze', và kind='scramble'.";
    }

    const customPart =
      customWords && customWords.length
        ? `\nƯu tiên sử dụng danh sách từ vựng sau của học viên: ${customWords
            .slice(0, 25)
            .map((w) => `${w.hanzi} (${w.pinyin}: ${w.meaning})`)
            .join(", ")}.`
        : "";

    const prompt = `Hãy tạo một bộ bài tập tiếng Trung gồm đúng ${n} câu cho người Việt học trình độ ${levelLabel}.
Chủ đề: "${topic || "Giao tiếp đời sống hằng ngày"}".
${modeInstruction}${customPart}

Yêu cầu chất lượng:
- Tiếng Trung giản thể chuẩn xác, tự nhiên.
- Pinyin có dấu thanh điệu chuẩn (ā á ǎ à...).
- Với kind='mcq' và kind='cloze': options phải có đúng 4 đáp án khác nhau, trong đó answer trùng khớp chính xác 1 phần tử trong options.
- Với kind='scramble': tokens là mảng 4 đến 8 cụm từ (không rỗng) khi ghép liền lại tạo đúng câu answer (có dấu câu ở mảnh cuối); options có thể để mảng rỗng [].
- speechText là câu hoặc từ tiếng Trung chuẩn để máy đọc phát âm.
- explanation giải thích chi tiết bằng tiếng Việt ngắn gọn, dễ hiểu.`;

    const schema = {
      type: "object",
      properties: {
        title: { type: "string" },
        level: { type: "string" },
        questions: {
          type: "array",
          items: {
            type: "object",
            properties: {
              kind: { type: "string", enum: ["mcq", "cloze", "scramble"] },
              tag: { type: "string" },
              prompt: { type: "string" },
              sentence: { type: "string" },
              pinyin: { type: "string" },
              translation: { type: "string" },
              speechText: { type: "string" },
              options: { type: "array", items: { type: "string" } },
              tokens: { type: "array", items: { type: "string" } },
              answer: { type: "string" },
              explanation: { type: "string" }
            },
            required: ["kind", "prompt", "pinyin", "translation", "speechText", "answer", "explanation"]
          }
        }
      },
      required: ["title", "level", "questions"]
    };

    const raw = await callInteractions({
      input: prompt,
      systemInstruction:
        "Bạn là chuyên gia biên soạn đề thi HSK cho học viên Việt Nam. Chỉ trả về JSON đúng schema, nội dung tiếng Trung và Pinyin chính xác tuyệt đối.",
      responseSchema: schema
    });

    const parsed = parseJsonSafely(raw);
    if (!parsed || !Array.isArray(parsed.questions) || !parsed.questions.length) {
      throw new Error("AI không sinh được danh sách câu hỏi hợp lệ. Hãy thử lại.");
    }
    return parsed;
  }

  async function generateCustomVocab({ topicOrList, level, count }) {
    const n = Math.min(15, Math.max(4, Number(count) || 8));
    const prompt = `Hãy tạo danh sách ${n} từ vựng tiếng Trung (giản thể) cho học viên Việt Nam (trình độ ${level || "HSK1-HSK2"}) dựa trên yêu cầu sau:
"${topicOrList}"
Mỗi từ phải có: hanzi, pinyin (đầy đủ dấu thanh điệu), meaning (nghĩa tiếng Việt chính xác), pos (từ loại), example (câu ví dụ tiếng Trung ngắn tự nhiên), exPinyin (Pinyin câu ví dụ), exVi (dịch câu ví dụ), tip (mẹo nhớ ngắn bằng tiếng Việt).`;

    const schema = {
      type: "object",
      properties: {
        deckName: { type: "string" },
        description: { type: "string" },
        words: {
          type: "array",
          items: {
            type: "object",
            properties: {
              hanzi: { type: "string" },
              pinyin: { type: "string" },
              meaning: { type: "string" },
              pos: { type: "string" },
              example: { type: "string" },
              exPinyin: { type: "string" },
              exVi: { type: "string" },
              tip: { type: "string" }
            },
            required: ["hanzi", "pinyin", "meaning", "pos", "example", "exPinyin", "exVi", "tip"]
          }
        }
      },
      required: ["deckName", "words"]
    };

    const raw = await callInteractions({
      input: prompt,
      systemInstruction:
        "Bạn là giáo viên tiếng Trung. Trả về JSON sạch đúng schema với Pinyin có dấu thanh điệu chuẩn.",
      responseSchema: schema
    });
    return parseJsonSafely(raw);
  }

  async function gradeHandwriting({ targetChar, pinyin, meaning, canvasBase64Png }) {
    const promptText = `Đây là ảnh học viên viết tay chữ Hán mục tiêu: "${targetChar}" (${pinyin} - ${meaning}).
Hãy quan sát nét viết trong ảnh và chấm điểm thân thiện bằng tiếng Việt:
- Đánh giá xem chữ có nhận diện đúng là "${targetChar}" hay thiếu/thừa nét.
- Chấm điểm trên thang 10 (vd: 8.5/10).
- Nhận xét bố cục (cân đối trong ô vuông), tỷ lệ các bộ phận và 1-2 góp ý cụ thể để viết đẹp hơn.
Trả lời ngắn gọn tối đa 5 dòng.`;

    return callInteractions({
      input: [
        { type: "image", mime_type: "image/png", data: canvasBase64Png },
        { type: "text", text: promptText }
      ],
      systemInstruction:
        "Bạn là giáo viên dạy viết chữ Hán (khải thư cơ bản) kiên nhẫn, nhận xét trung thực nhưng khích lệ học viên."
    });
  }

  async function chatTutor({ message, history }) {
    const recent = (history || []).slice(-6);
    const contextLines = recent
      .map((m) => (m.role === "user" ? `Học viên: ${m.text}` : `Gia sư: ${m.text}`))
      .join("\n");
    const fullInput = contextLines
      ? `Lịch sử trò chuyện gần đây:\n${contextLines}\n\nCâu hỏi mới của học viên: ${message}`
      : message;

    return callInteractions({
      input: fullInput,
      systemInstruction:
        "Bạn là Gia sư Tiếng Trung (Tiếng Trung San San) dạy cho người Việt. Khi giải thích ngữ pháp, từ vựng, dịch câu hay sửa câu tiếng Trung của học viên, luôn kèm chữ Hán giản thể + Pinyin có dấu thanh điệu chuẩn + nghĩa tiếng Việt rõ ràng. Trình bày gọn gàng, dễ đọc."
    });
  }

  return {
    ALLOWED_MODELS,
    getConfig,
    testConnection,
    explainMistake,
    generateExerciseSet,
    generateCustomVocab,
    gradeHandwriting,
    chatTutor
  };
})();
