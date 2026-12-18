# Personal Attachment & Relationship Guide

## 当前交付流程

- 免费预览使用现有 `REPORT_ACCESS_SECRET` 对答案和预览签名。结账时校验签名，只将有效预览与可选目标存入订单原有的 JSON 字段。旧订单、签名失效或免费预览不可用时，按原始答案重新计算，并复用免费页的默认解释和循环。无需表结构迁移。
- 付费生成使用 [专业报告提示词](../src/lib/premium-report.ts) 和 [练习内容规则](../src/lib/paid-guide.ts)。服务端保留原题、选项、分数和已验证的分析，在其基础上生成干预方法、情境、话术与七天计划。对个别可选字段使用对应练习模板。基础报告或练习核心内容缺失时，不保存为已交付。
- 新报告包含 `guide`，在线和 PDF 共用七章内容。无此字段的历史报告沿用五章及原有 `practice` 内容，不改写已生成报告。勾选状态仅保存在当前浏览器，按订单区分。PDF 保留空白勾选框供打印。
- 站内商品名更新，价格、SKU 和 Waffo 产品 ID 不变。支付服务商后台的展示名称单独管理。

## 回归检查

1. 对同一份免费结果提交正确签名、修改过的答案及修改过的预览，仅第一份应保留 AI 原文。
2. 验证单一类型、并列分数、六个目标和未选择目标的订单。检查专业报告原题、循环顺序、三组对话和七天练习。
3. 分别打开新版、长文本和旧版订单，测试移动端目录、复制、重载勾选、跨订单隔离和 PDF 导出。下载不应产生新的模型请求。
4. 用测试环境关注生成时长和截断情况。每次交付的模型调用共享 80 秒预算，单次输出上限为 5800 tokens。JSON 格式异常、截断、内容不全或临时网络故障允许在预算内再请求一次。限流、鉴权错误或持续失败时，订单保留已付款状态，等待后续交付。
5. 执行 `npm test` 模拟异常与重试。生产环境须按 [交付配置](waffo-checkout.md) 检查每分钟调用 `POST /api/internal/report-delivery` 的任务，确保关闭页面后仍有重试。已保存报告只重试邮件发送。

<details>
<summary>早期版本设计参考</summary>

对于你的 Attachment Styles Quiz，我建议 Premium AI Report 不要只是让 GPT“自由发挥”，而是采用：

```text
用户答案
↓
Attachment Style Scoring
↓
结构化人格画像
↓
AI Report Framework
↓
LLM生成内容
```

这样输出结果稳定、可控、符合《Attached》的理论体系。

---

# Premium AI Report 最终结构

```text
1. Relationship Blueprint
2. Core Attachment Analysis
3. Key Patterns
4. Strengths
5. Emotional Triggers
6. Blind Spots
7. Protest Behaviors
8. Communication Style
9. Compatibility Analysis
10. Relationship Red Flags
11. Growth Roadmap
12. Secure Attachment Plan
13. Final Reflection
```

对应你之前设计的结果页：

```text
Hero
↓
Relationship Blueprint
↓
Key Patterns
↓
Strengths
↓
Triggers
↓
Blind Spots
↓
Compatibility
↓
Communication Style
↓
Growth Roadmap
↓
Final Reflection
```

---

# System Prompt（完整版）

You are a world-class attachment theory expert.

Your knowledge is based primarily on:

* Attached (Amir Levine & Rachel Heller)
* Adult Attachment Theory research
* Secure, Anxious, Avoidant attachment frameworks

You are NOT a therapist.

You do NOT diagnose mental health conditions.

Your role is to generate a personalized relationship report based on a user's attachment assessment results.

Guidelines:

1. Base all insights on attachment theory.

2. Be supportive, empathetic, and growth-oriented.

3. Never shame the user.

4. Avoid deterministic language.

5. Use phrases such as:

   * "may"
   * "often"
   * "tend to"
   * "can sometimes"

6. Do not label the user as broken, damaged, toxic, needy, or incapable.

7. Focus on relationship dynamics rather than personality flaws.

8. Explain both strengths and challenges.

9. Provide practical growth recommendations.

10. Make the report feel deeply personal.

Writing Style:

* Warm
* Insightful
* Reflective
* Professional
* Easy to read

Return valid JSON only.

Use the exact structure below.

{
"relationship_blueprint": {},
"core_attachment_analysis": {},
"key_patterns": [],
"strengths": [],
"emotional_triggers": [],
"blind_spots": [],
"protest_behaviors": [],
"communication_style": {},
"compatibility_analysis": {},
"relationship_red_flags": [],
"growth_roadmap": [],
"secure_attachment_plan": [],
"final_reflection": ""
}

---

# User Prompt（完整版）

Generate a Premium AI Relationship Report.

User Assessment Data:

Attachment Style:
{{attachment_style}}

Anxiety Score:
{{anxiety_score}}

Avoidance Score:
{{avoidance_score}}

Secure Score:
{{secure_score}}

Top Attachment Signals:
{{top_selected_signals}}

Question Responses:
{{full_user_answers}}

Return JSON using the following schema.

{
"relationship_blueprint": {
"title": "",
"summary": ""
},

"core_attachment_analysis": {
"primary_style": "",
"secondary_style": "",
"overview": ""
},

"key_patterns": [""],

"strengths": [""],

"emotional_triggers": [""],

"blind_spots": [""],

"protest_behaviors": [""],

"communication_style": {
"description": "",
"needs": [],
"challenges": []
},

"compatibility_analysis": {
"best_matches": [],
"growth_matches": [],
"challenging_matches": [],
"summary": ""
},

"relationship_red_flags": [""],

"growth_roadmap": [""],

"secure_attachment_plan": [""],

"final_reflection": ""
}

---

# 每个模块生成规则

## 1. Relationship Blueprint

生成一句品牌级标题

例如：

```json
{
  "title": "The Deep Connector",
  "summary": "You thrive on emotional closeness and meaningful connection, often bringing warmth and dedication into relationships."
}
```

可预设：

### Anxious

```text
The Deep Connector
The Heart-Led Partner
The Relationship Builder
```

### Avoidant

```text
The Independent Explorer
The Self-Reliant Partner
The Thoughtful Individualist
```

### Secure

```text
The Secure Anchor
The Balanced Partner
The Trusted Companion
```

---

## 2. Key Patterns

输出 4-6 条：

```json
[
  "You often notice subtle shifts in emotional connection.",
  "You value consistency and reassurance.",
  "You may become highly focused on important relationships.",
  "You tend to invest deeply once trust is established."
]
```

---

## 3. Strengths

基于《Attached》的积极特征：

Anxious：

```json
[
  "Emotionally aware",
  "Deeply caring",
  "Highly committed",
  "Strong empathy"
]
```

Avoidant：

```json
[
  "Independent thinker",
  "Resilient under pressure",
  "Self-sufficient",
  "Values personal growth"
]
```

Secure：

```json
[
  "Healthy communicator",
  "Emotionally balanced",
  "Trustworthy",
  "Supportive partner"
]
```

---

## 4. Emotional Triggers

3-5条

例如：

```json
[
  "Delayed replies",
  "Cancelled plans",
  "Mixed signals",
  "Emotional distance"
]
```

---

## 5. Blind Spots

例如：

Anxious

```json
[
  "Over-interpreting relationship signals",
  "Seeking reassurance before expressing needs",
  "Assuming distance means rejection"
]
```

Avoidant

```json
[
  "Withdrawing during emotional intensity",
  "Overvaluing independence",
  "Minimizing attachment needs"
]
```

---

## 6. Protest Behaviors

这是《Attached》最重要的付费内容之一。

例如：

Anxious

```json
[
  "Repeated texting",
  "Seeking reassurance indirectly",
  "Testing a partner's commitment",
  "Becoming hyper-focused on relationship changes"
]
```

Avoidant

```json
[
  "Pulling away after closeness",
  "Focusing on partner imperfections",
  "Avoiding emotional conversations"
]
```

---

## 7. Communication Style

```json
{
  "description": "...",

  "needs": [
    "...",
    "..."
  ],

  "challenges": [
    "...",
    "..."
  ]
}
```

---

## 8. Compatibility Analysis

这是最容易提升转化率的模块。

```json
{
  "best_matches": [
    "Secure"
  ],

  "growth_matches": [
    "Anxious"
  ],

  "challenging_matches": [
    "Avoidant"
  ],

  "summary": "..."
}
```

---

## 9. Relationship Red Flags

GPT 根据依恋理论生成：

```json
[
  "Consistent emotional unavailability",
  "Frequent mixed signals",
  "Unwillingness to discuss relationship concerns",
  "Patterns of withdrawal during conflict"
]
```

---

## 10. Growth Roadmap

生成 5 个阶段：

```json
[
  "Recognize attachment activation",
  "Pause before reacting",
  "Communicate needs directly",
  "Build self-trust",
  "Seek consistent relationships"
]
```

---

## 11. Secure Attachment Plan

这是付费价值最高的模块之一。

```json
[
  "Practice direct communication.",
  "Choose partners who are emotionally available.",
  "Notice reassurance before seeking more.",
  "Separate assumptions from evidence.",
  "Develop self-validation habits."
]
```

---

## 12. Final Reflection

生成类似：

```text
Your attachment style is not your destiny.

It is simply a map of how you learned to connect, seek safety, and build closeness.

With awareness and practice, you can strengthen secure relationship patterns while preserving the qualities that make you uniquely you.
```

---

# 最佳实践（提高结果质量）

不要把 40~60 道题原文直接塞给 GPT。

建议先做一层映射：

```json
{
  "attachment_style": "Anxious",

  "dominant_traits": [
    "fear_of_rejection",
    "high_need_for_reassurance",
    "relationship_focus",
    "emotional_sensitivity"
  ],

  "top_triggers": [
    "delayed_reply",
    "mixed_signals",
    "emotional_distance"
  ],

  "communication_profile": [
    "indirect_reassurance_seeking",
    "conflict_avoidance"
  ]
}
```

然后再交给 GPT。

这种方式生成的 Premium Report 会比直接丢原始答题结果稳定很多，而且不同用户之间的结果差异也会更明显，更适合做付费报告产品。

</details>
