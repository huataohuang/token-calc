/* ============================================================
   token费用计算器 · 刊例价数据文件（由自动更新脚本生成）
   生成时间：2026-12-10
   数据来源：三家官方 API 定价页交叉核对
   单位：美元 / 每 100 万 token（$/1M）
   修改本文件即可更新价格，不影响页面计算逻辑
   ============================================================ */

window.PRICE_META = {
  "updatedAt": "2026-12-10",
  "source": "auto-update"
};

window.OFFICIAL = {
  "OpenAI": "https://openai.com/api/pricing/",
  "Anthropic": "https://platform.claude.com/docs/en-US/about-claude/pricing",
  "Google": "https://ai.google.dev/gemini-api/docs/pricing",
};

window.PRICES = {
  "OpenAI": [
    { name: "GPT-6.2 Astra", in: 8, out: 40, cache: 0.4, note: "官网价；缓存写入同输入价；标准档、272K 以下上下文" },
    { name: "GPT-6.2 Sol", in: 2, out: 10, cache: 0.1, note: "官网价；缓存写入同输入价；主力通用模型" },
    { name: "GPT-6.1 Terra", in: 1, out: 5, cache: 0.05, note: "官网价；缓存读取价；快速高效、视觉推理" },
    { name: "GPT-6 Luna", in: 0.1, out: 0.5, cache: 0.01, note: "官网价；缓存写入同输入价；高吞吐低成本" }
  ],
  "Anthropic": [
    { name: "Claude Fable 5.2", in: 8, out: 40, cache: 0.2, note: "OpenRouter 聚合价（官网区域限制未读到）；cache 为缓存读取价" },
    { name: "Claude Opus 5.5", in: 4, out: 20, cache: 0.2, note: "OpenRouter 聚合价（官网区域限制未读到）；cache 为缓存读取价" },
    { name: "Claude Sonnet 5.5", in: 2, out: 10, cache: 0.1, note: "OpenRouter 聚合价（官网区域限制未读到）；cache 为缓存读取价" },
    { name: "Claude Haiku 5.5", in: 0.1, out: 0.5, cache: 0.01, note: "OpenRouter 聚合价（官网区域限制未读到）；提示超 10 万 token 按 0.5 / 2.5 计费" }
  ],
  "Google": [
    { name: "Gemini 4 Argon", in: 4, out: 20, cache: 0.2, note: "OpenRouter 聚合价（官网超时未读到）；隐式缓存，另计存储费" },
    { name: "Gemini 4 Carbon", in: 4, out: 20, cache: 0.2, note: "OpenRouter 聚合价（官网超时未读到）；隐式缓存，另计存储费" },
    { name: "Gemini 4 Neon", in: 3, out: 15, cache: 0.15, note: "OpenRouter 聚合价（官网超时未读到）；隐式缓存，另计存储费" },
    { name: "Gemini 4 Hydrogen", in: 1.5, out: 7.5, cache: 0.075, note: "OpenRouter 聚合价（官网超时未读到）；隐式缓存，另计存储费" },
    { name: "Gemini 3.8 Flash", in: 0.825, out: 4.125, cache: 0.0825, note: "OpenRouter 聚合价（官网超时未读到）；官方限时价 0.75/3.75 至 2026-12-31，聚合价含渠道加成，需人工核对" },
    { name: "Gemini 3.5 Flash-Lite", in: 0.3, out: 2.5, cache: 0.03, note: "OpenRouter 聚合价（官网超时未读到）；隐式缓存，另计存储费" }
  ]
};
