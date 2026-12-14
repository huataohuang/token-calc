/* ============================================================
   token费用计算器 · 刊例价数据文件（由自动更新脚本生成）
   生成时间：2026-12-14
   数据来源：三家官方 API 定价页交叉核对
   单位：美元 / 每 100 万 token（$/1M）
   修改本文件即可更新价格，不影响页面计算逻辑
   ============================================================ */

window.PRICE_META = {
  "updatedAt": "2026-12-14",
  "source": "auto-update"
};

window.OFFICIAL = {
  "OpenAI": "https://openai.com/api/pricing/",
  "Anthropic": "https://platform.claude.com/docs/en-US/about-claude/pricing",
  "Google": "https://ai.google.dev/gemini-api/docs/pricing",
};

window.PRICES = {
  "OpenAI": [
    { name: "GPT-6.2 Astra", in: 8, out: 40, cache: 0.4, note: "官网价；当前旗舰，272K 以下上下文" },
    { name: "GPT-6.2 Sol", in: 2, out: 10, cache: 0.1, note: "官网价；主力通用模型" },
    { name: "GPT-6.1 Terra", in: 1, out: 5, cache: 0.05, note: "官网价；视觉推理与电脑操作，cache read" },
    { name: "GPT-6 Luna", in: 0.1, out: 0.5, cache: 0.01, note: "官网价；高吞吐低成本" },
    { name: "GPT-5.4", in: 2.5, out: 15, cache: null, note: "历史价（官方定价文档，建议复核）" },
    { name: "GPT-5.4 mini", in: 0.75, out: 4.5, cache: null, note: "历史价（官方定价文档，建议复核）" },
    { name: "GPT-5.3 Codex", in: 1.75, out: 14, cache: null, note: "历史价（官方定价文档，建议复核）" },
    { name: "GPT-5.2", in: 1.75, out: 14, cache: null, note: "历史价（官方定价文档，建议复核）" },
    { name: "GPT-4.1", in: 2, out: 8, cache: null, note: "历史价（官方定价文档，建议复核）" },
    { name: "GPT-6.3 Astra", in: 8, out: 40, cache: 0.4, note: "官网价；当前旗舰，272K 以下上下文标准处理档" }
  ],
  "Anthropic": [
    { name: "Claude Fable 5.2", in: 8, out: 40, cache: 0.2, note: "官网价；缓存写入另计" },
    { name: "Claude Mythos 5.2", in: 8, out: 40, cache: 0.2, note: "官网价；与 Fable 同模型，需申请访问" },
    { name: "Claude Opus 5.5", in: 4, out: 20, cache: 0.2, note: "官网价；综合首选" },
    { name: "Claude Sonnet 5.5", in: 2, out: 10, cache: 0.1, note: "官网价；快速均衡" },
    { name: "Claude Haiku 5.5", in: 0.1, out: 0.5, cache: 0.01, note: "官网价；提示≤100K 按 0.1/0.5，>100K 按 0.5/2.5" },
    { name: "Claude Opus 5", in: 5, out: 25, cache: 0.5, note: "官网价" },
    { name: "Claude Sonnet 4.6", in: 3, out: 15, cache: 0.3, note: "官网价" },
    { name: "Claude Sonnet 5", in: 2, out: 10, cache: 0.2, note: "官网价" },
    { name: "Claude Haiku 4.5", in: 1, out: 5, cache: 0.1, note: "官网价；轻量型号" },
    { name: "Claude Fable 5.1", in: 10, out: 50, cache: 0.25, note: "官网价；官网新增型号" },
    { name: "Claude Fable 5", in: 10, out: 50, cache: 1, note: "官网价；官网新增型号" },
    { name: "Claude Opus 4.8", in: 5, out: 25, cache: 0.5, note: "官网价；官网新增型号" },
    { name: "Claude Opus 4.7", in: 5, out: 25, cache: 0.5, note: "官网价；官网新增型号" },
    { name: "Claude Opus 4.6", in: 5, out: 25, cache: 0.5, note: "官网价；官网新增型号" },
    { name: "Claude Sonnet 4.5", in: 3, out: 15, cache: 0.3, note: "官网价；官网新增型号" },
    { name: "Claude Opus 4.5", in: 5, out: 25, cache: 0.5, note: "官网价；官网新增型号" }
  ],
  "Google": [
    { name: "Gemini 4 Argon", in: 4, out: 20, cache: 0.2, note: "官网价" },
    { name: "Gemini 4 Carbon", in: 4, out: 20, cache: 0.2, note: "官网价；隐式缓存另计存储费" },
    { name: "Gemini 4 Neon", in: 3, out: 15, cache: 0.15, note: "官网价；隐式缓存另计存储费" },
    { name: "Gemini 4 Hydrogen", in: 1.5, out: 7.5, cache: 0.075, note: "官网价；隐式缓存另计存储费" },
    { name: "Gemini 3.8 Flash", in: 0.75, out: 3.75, cache: 0.075, note: "官网限时价至 2026-12-31，之后 1.5/7.5" },
    { name: "Gemini 3.5 Flash-Lite", in: 0.3, out: 2.5, cache: 0.03, note: "官网价；轻量多模态" },
    { name: "Gemini 3.6 Flash", in: 1.5, out: 7.5, cache: 0.075, note: "历史价（官方定价文档，建议复核）" },
    { name: "Gemini 3.1 Flash-Lite", in: 0.25, out: 1.5, cache: 0.025, note: "历史价（官方定价文档，建议复核）" },
    { name: "Gemini 3.1 Pro Preview", in: 2, out: 12, cache: 0.2, note: "历史价（官方定价文档，≤200K 档，建议复核）" }
  ]
};
