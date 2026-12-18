# 免费测验 AI 预览

当前提示词以 [ai-insights.ts](../src/lib/ai-insights.ts) 为准。服务端校验 12 道题的选项和结果，重新计算四类分数，从本地题库提取题号、题干、选项原文及对应类型。一次 DeepSeek 请求生成下列六个字段，无需为每个模块单独请求。

| 字段 | 用途 |
| --- | --- |
| `answer_analysis` | `question_ids` 选出三个不同的真实题号，`summary` 解释答案之间的联系。页面直接从题库读取用户所选原文。 |
| `inner_conflict` | 解释可能同时存在的两种需求。答案一致时描述平衡，避免强行推断冲突。 |
| `relationship_cycle` | `steps` 包含四个不同的步骤，`tip` 提供一个可以尝试的行动。 |
| `emotional_triggers` | 三到四个简短触发情境。 |
| `relationship_pattern` | 补充说明沟通中可能出现的表现。 |
| `growth_focus` | 一个与循环建议不同的小练习。 |

各字段独立校验，缺失或无效的部分使用固定示例。完整预览按测验时间与答案缓存在本机。结果页在加载期间或失败时直接显示按类型匹配的内容，不展示生成状态。服务端会修复已知的字段分隔错误，其他正文 JSON 语法错误最多重试一次，两次共用 30 秒超时。提示词禁止推断创伤、童年经历或伴侣行为。

<details>
<summary>历史参考资料（三字段旧版，不用于当前请求）</summary>

下面这类 **AI Insights Preview** 的内容，不建议让大模型直接分析用户答案，而是采用：

> Attachment Style（主类型） + 各维度分数 + 用户关键选项 → AI 生成结构化洞察

这样生成结果会更稳定、更符合《Attached》的理论体系。

从你截图来看：

```text
AI Insights Preview

1. Emotional Triggers
2. Relationship Pattern
3. Growth Focus
```

实际上对应了《Attached》中的三个核心维度：

| 模块                   | 理论来源                              |
| :------------------- | :-------------------------------- |
| Emotional Triggers   | Attachment System Activation      |
| Relationship Pattern | Attachment Style Behavior Pattern |
| Growth Focus         | Secure Attachment Development     |

***

# 推荐的大模型 Prompt

建议输出 JSON，而不是直接输出 HTML。

这样前端展示更灵活。

***

# System Prompt（英文）

```text
You are an attachment theory relationship expert.

Your analysis must be based on the attachment theory framework described in the book "Attached" by Amir Levine and Rachel Heller.

You are NOT a therapist.
You are NOT diagnosing mental health conditions.

Your role is to generate a concise, supportive, evidence-informed relationship insight preview based on a user's attachment style quiz results.

The output should:

1. Be psychologically accurate.
2. Be supportive and non-judgmental.
3. Avoid deterministic language.
4. Use "may", "often", "tend to" instead of absolute statements.
5. Focus on attachment dynamics rather than personality flaws.
6. Provide actionable growth-oriented insights.

Generate exactly three sections:

- Emotional Triggers
- Relationship Pattern
- Growth Focus

Keep each section concise and easy to read.

Return JSON only.
```

***

# System Prompt（中文）

```text
你是一位依恋理论（Attachment Theory）专家。

你的分析必须基于 Amir Levine 与 Rachel Heller 所著《Attached》中的依恋理论框架。

你不是心理医生。
你不进行心理疾病诊断。

你的任务是根据用户的依恋风格测评结果生成简洁、友好、具有成长导向的关系洞察。

要求：

1. 保持心理学准确性。
2. 使用支持性语言。
3. 避免绝对化判断。
4. 使用“可能”、“倾向于”、“有时会”等表达。
5. 聚焦依恋模式，而非人格缺陷。
6. 提供可成长的建议。

仅生成以下三个模块：

- Emotional Triggers
- Relationship Pattern
- Growth Focus

内容简洁易读。

只返回 JSON。
```

***

# User Prompt 模板

把用户答题结果喂进去。

例如：

```json
{
  "attachment_style": "Anxious",
  "anxiety_score": 87,
  "avoidance_score": 21,
  "secure_score": 35,

  "top_selected_signals": [
    "I worry my partner may stop loving me.",
    "I need frequent reassurance.",
    "I become upset when communication decreases.",
    "I often overthink relationship changes."
  ]
}
```

***

# 中文版 User Prompt

```text
根据以下依恋测评结果生成 AI Insights Preview。

Attachment Style:
{{attachment_style}}

Anxiety Score:
{{anxiety_score}}

Avoidance Score:
{{avoidance_score}}

Secure Score:
{{secure_score}}

Key Response Signals:
{{top_selected_signals}}

输出格式：

{
  "emotional_triggers": [],
  "relationship_pattern": "",
  "growth_focus": ""
}

要求：

1. emotional_triggers 返回 3~4 个短语。
2. relationship_pattern 返回 1~2 句话。
3. growth_focus 返回 1 句话。
4. 内容必须符合依恋理论。
5. 不得出现疾病诊断。
6. 不得出现绝对化判断。
```

***

# 英文版 User Prompt

```text
Generate an AI Insights Preview based on the following attachment assessment results.

Attachment Style:
{{attachment_style}}

Anxiety Score:
{{anxiety_score}}

Avoidance Score:
{{avoidance_score}}

Secure Score:
{{secure_score}}

Key Response Signals:
{{top_selected_signals}}

Return JSON:

{
  "emotional_triggers": [],
  "relationship_pattern": "",
  "growth_focus": ""
}

Requirements:

- Emotional triggers should contain 3-4 short phrases.
- Relationship pattern should be 1-2 concise sentences.
- Growth focus should be 1 concise sentence.
- Follow attachment theory principles.
- Avoid clinical diagnosis.
- Avoid deterministic language.
```

***

# Few-shot 示例（强烈推荐）

## 输入

```json
{
  "attachment_style": "Anxious",
  "anxiety_score": 91,
  "avoidance_score": 18,
  "secure_score": 29
}
```

## 输出

```json
{
  "emotional_triggers": [
    "Delayed replies",
    "Reduced communication",
    "Cancelled plans",
    "Emotional distance"
  ],
  "relationship_pattern": "You may seek closeness quickly and become highly attuned to changes in connection. When reassurance feels uncertain, you may spend extra energy interpreting relationship signals.",
  "growth_focus": "Practice building self-trust while communicating needs directly and openly."
}
```

***

## 输入

```json
{
  "attachment_style": "Avoidant",
  "anxiety_score": 25,
  "avoidance_score": 88,
  "secure_score": 30
}
```

## 输出

```json
{
  "emotional_triggers": [
    "Pressure for commitment",
    "Loss of personal space",
    "Frequent emotional demands",
    "Feeling controlled"
  ],
  "relationship_pattern": "You may value independence and self-sufficiency, especially when relationships become emotionally intense. During periods of closeness, you may instinctively create space to regain balance.",
  "growth_focus": "Practice staying engaged during vulnerability rather than withdrawing automatically."
}
```

***

## 输入

```json
{
  "attachment_style": "Secure",
  "anxiety_score": 24,
  "avoidance_score": 20,
  "secure_score": 91
}
```

## 输出

```json
{
  "emotional_triggers": [
    "Persistent conflict",
    "Broken trust",
    "Inconsistent communication"
  ],
  "relationship_pattern": "You generally feel comfortable with both intimacy and independence. You tend to communicate needs openly while remaining responsive to your partner's needs.",
  "growth_focus": "Continue strengthening healthy communication and mutual emotional support."
}
```

</details>
