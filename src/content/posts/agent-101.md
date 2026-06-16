---
title: 'Agent 入门：让 LLM 自己拿工具干活'
description: '从 ReAct 模式出发，解释 LLM Agent 的核心循环，并给出一个 60 行 Python 的最小可运行 demo。'
pubDate: 2026-06-16
tags: ['Agent', 'LLM', '工程实践']
---

如果说 2024 是 RAG 元年，那 2025–2026 就是 Agent 元年。这篇文章解释 Agent 到底是什么，并用尽量短的代码把核心思想跑一遍。

## Agent 是什么

一个最简定义：**Agent = LLM + 工具 + 循环**。

LLM 本身只是一个"接 prompt、吐文本"的函数。给它加几样东西，它就升级成了 Agent：

- **工具（tools）**：可以执行的函数，比如查天气、读文件、调 API。
- **规划/推理**：在每一步决定下一步该调哪个工具，或者直接给出答案。
- **循环**：在"思考 → 调工具 → 拿到结果 → 再思考"之间反复，直到任务完成。

## ReAct 模式

最经典的 Agent 循环叫 **ReAct**（Reason + Act）。模型在每一轮都要按这个格式输出：

```
Thought: 我需要先查一下今天的日期。
Action: get_today
Action Input: {}
Observation: 2026-06-16
Thought: 现在我可以回答了。
Final Answer: 今天是 2026 年 6 月 16 日。
```

LLM 看到 Observation 后继续，直到产出 `Final Answer`。

## 60 行 Python 最小实现

```python
import json
from openai import OpenAI

client = OpenAI()

TOOLS = {
    "get_today": lambda _: "2026-06-16",
    "add": lambda args: str(float(args["a"]) + float(args["b"])),
}

SYSTEM = """你可以调用工具，按以下格式：
Thought: ...
Action: <工具名>
Action Input: <JSON>
Observation: <由系统填入>
...
Final Answer: <最终答案>
可用工具：""" + ", ".join(TOOLS.keys())

def run(query: str, max_steps: int = 5) -> str:
    history = [{"role": "system", "content": SYSTEM},
               {"role": "user", "content": query}]
    for _ in range(max_steps):
        r = client.chat.completions.create(
            model="gpt-4o-mini",
            messages=history,
            stop=["Observation:"],
        )
        text = r.choices[0].message.content
        history.append({"role": "assistant", "content": text})
        if "Final Answer:" in text:
            return text.split("Final Answer:", 1)[1].strip()
        # 解析 Action / Action Input 并执行
        action = text.split("Action:", 1)[1].split("\n")[0].strip()
        arg_line = text.split("Action Input:", 1)[1].split("\n")[0].strip()
        obs = TOOLS[action](json.loads(arg_line) if arg_line else {})
        history.append({"role": "user", "content": f"Observation: {obs}"})
    return "（达到最大步数）"

print(run("3.14 加上 2.71 是多少？"))
```

## Agent 的真实难点

玩具 demo 跑得通，但生产里你会遇到：

- **工具太多选错**：怎么让 LLM 稳定选对工具？需要清晰的工具描述 + 例子。
- **幻觉式调参**：传错参数、调用不存在的工具——需要 schema 校验。
- **成本失控**：Agent 一旦陷入循环，token 烧得飞快。需要 max-step + 单步预算。
- **可观测性**：每一步都该被记录，方便回放和调试。

后续我会写一篇关于 **Agent 评估与可观测性** 的文章，欢迎订阅 RSS。
