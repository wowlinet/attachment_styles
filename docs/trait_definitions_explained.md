# trait_definitions.json 说明文档

## 文件目的

trait_definitions.json 用于将 Quiz 答题结果映射为：

- Triggers
- Needs
- Strengths
- Blind Spots
- Communication Signals
- Growth Areas

流程：

Question → Trait → Style → trait_definitions.json → 聚合分数 → AI Report

---

## trait_weight

表示 Trait 的重要程度。

| 分值 | 含义 |
|------|------|
| 0.8 | 辅助 Trait |
| 1.0 | 普通 Trait |
| 1.2~1.5 | 重要 Trait |
| 1.6~1.8 | 核心 Trait |
| 2.0 | Attachment 核心 Trait |

计算时：

贡献值 = trait_weight × category_value

例如：

2.0 × 5 = 10

---

## styles

四种依恋风格：

- secure
- anxious
- avoidant
- fearful

用户在某个 Trait 上选择对应风格答案时，读取该 Style Definition。

---

## Triggers

触发依恋系统的事件。

分值范围：1~5

1 = 极弱
5 = 极强

示例：

abandonment = 5

表示对被抛弃高度敏感。

---

## Needs

关系中的核心需求。

分值范围：1~5

例如：

reassurance = 5

表示需要大量确认与安全感。

---

## Strengths

关系优势。

分值范围：1~5

例如：

empathy = 4

表示具有较强共情能力。

---

## Blind Spots

关系中的常见盲点。

分值范围：1~5

例如：

overthinking = 5

表示容易过度分析。

---

## Communication Signals

沟通行为信号。

用于推导 Communication Style。

分值范围：1~5

例如：

openness = 4

表示愿意表达真实感受。

---

## Growth Areas

成长方向。

分值范围：1~5

例如：

self_validation = 5

表示需要提升自我确认能力。

---

# 最终计算公式

TriggerScore
= Σ(trait_weight × trigger_value)

NeedScore
= Σ(trait_weight × need_value)

StrengthScore
= Σ(trait_weight × strength_value)

BlindSpotScore
= Σ(trait_weight × blind_spot_value)

SignalScore
= Σ(trait_weight × signal_value)

GrowthAreaScore
= Σ(trait_weight × growth_value)

---

# Communication Style

先聚合：

openness
directness
emotional_intensity
support_seeking
repair_orientation
trust_expression

然后根据阈值映射：

- Direct & Open
- Emotionally Expressive
- Reserved
- Support Seeking
- Reflective
- Balanced Communicator

Primary = 得分最高

Secondary = 得分第二高

---

# AI Report 推荐输出

Triggers → Top 3

Needs → Top 3

Strengths → Top 3

Blind Spots → Top 3

Growth Areas → Top 3

Communication Style → Primary + Secondary
