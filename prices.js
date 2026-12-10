/* ============================================================
   token费用计算器 · 刊例价数据文件
   生成时间：2026-12-10
   数据来源：三家官方 API 定价页交叉核对
   单位：美元 / 每 100 万 token（$/1M）
   ============================================================ */

window.PRICE_META = {
  "updatedAt": "2026-12-10",
  "source": "official"
};

window.OFFICIAL = {
  "OpenAI": "https://openai.com/api/pricing/",
  "Anthropic": "https://platform.claude.com/docs/en-US/about-claude/pricing",
  "Google": "https://ai.google.dev/gemini-api/docs/pricing"
};

window.PRICES = {
  "OpenAI": [
    { name: "GPT-6.2 Astra", in: 8, out: 40, cache: 0.4, note: "官网价；缓存写入同输入价；标准档、272K 以下上下文" },
    { name: "GPT-6.2 Sol", in: 2, out: 10, cache: 0.1, note: "官网价；缓存写入同输入价；主力通用模型" },
    { name: "GPT-6.1 Terra", in: 1, out: 5, cache: 0.05, note: "官网价；缓存读取价；快速高效、视觉推理" },
    { name: "GPT-6 Luna", in: 0.1, out: 0.5, cache: 0.01, note: "官网价；缓存写入同输入价；高吞吐低成本" }
  ],
  "Anthropic": [
    { name: "Claude Fable 5.2", in: 8, out: 40, cache: 0.2, note: "官网价；cache 为缓存读取价，写入另计" },
    { name: "Claude Opus 5.5", in: 4, out: 20, cache: 0.2, note: "官网价；cache 为缓存读取价，写入另计" },
    { name: "Claude Sonnet 5.5", in: 2, out: 10, cache: 0.1, note: "官网价；cache 为缓存读取价，写入另计" },
    { name: "Claude Haiku 5.5", in: 0.1, out: 0.5, cache: 0.01, note: "官网价；提示超 10 万 token 按 0.5 / 2.5 计费" }
  ],
  "Google": [
    { name: "Gemini 4 Argon", in: 4, out: 20, cache: 0.2, note: "官网价；隐式缓存，另计存储费" },
    { name: "Gemini 4 Carbon", in: 4, out: 20, cache: 0.2, note: "官网价；隐式缓存，另计存储费" },
    { name: "Gemini 4 Neon", in: 3, out: 15, cache: 0.15, note: "官网价；隐式缓存，另计存储费" },
    { name: "Gemini 4 Hydrogen", in: 1.5, out: 7.5, cache: 0.075, note: "官网价；隐式缓存，另计存储费" },
    { name: "Gemini 3.8 Flash", in: 0.75, out: 3.75, cache: 0.075, note: "官网限时价至 2026-12-31，之后 1.5 / 7.5；存储费另计" },
    { name: "Gemini 3.5 Flash-Lite", in: 0.3, out: 2.5, cache: 0.03, note: "官网价；隐式缓存，另计存储费" }
  ]
};
