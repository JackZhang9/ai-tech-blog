---
title: 'RAG 入门：为什么需要它，以及最小实现'
description: '用 200 行代码解释 RAG 的核心思想：为什么 LLM 需要外挂知识库，以及如何用向量检索拼出一个能用的问答系统。'
pubDate: 2026-06-16
tags: ['RAG', 'LLM', '工程实践']
---

RAG（Retrieval-Augmented Generation）已经是 2026 年最常见的大模型应用范式之一。这篇文章里，我们用最少的代码把它的核心思想跑通一遍。

## 1. 为什么 LLM 需要 RAG

大语言模型有两个绕不开的限制：

1. **知识截止**：训练数据有截止时间，问它"昨天发生了什么"会胡说。
2. **私有/垂直知识**：它没看过你公司的 wiki，没读过你最新的产品文档。

RAG 的思路很简单：问 LLM 之前，先从外部知识库里**检索**出最相关的几段文本，把它们和原始问题一起塞进 prompt，让 LLM **基于检索到的内容**作答。

## 2. 一个最小 RAG 流水线

```python
# 极简版 RAG：检索 -> 拼 prompt -> 生成
from openai import OpenAI

client = OpenAI()

def retrieve(query: str, k: int = 3) -> list[str]:
    """从向量库取最相关的 k 段文本。"""
    # 实际项目里这里会接 Chroma / pgvector / Qdrant
    return vector_store.similarity_search(query, k=k)

def answer(query: str) -> str:
    docs = retrieve(query)
    context = "\n\n---\n\n".join(docs)
    prompt = f"""请基于下面的资料回答问题。
如果资料里没有答案，请直接说"我不知道"，不要编造。

【资料】
{context}

【问题】
{query}
"""
    resp = client.chat.completions.create(
        model="gpt-4o",
        messages=[{"role": "user", "content": prompt}],
    )
    return resp.choices[0].message.content
```

## 3. 真正难的部分

上面 30 行代码看起来简单，但生产里至少还要解决：

- **切分（chunking）**：文档怎么切，决定了检索质量的上限。常见策略：按段落、滑动窗口、按语义切。
- **嵌入模型选型**：通用 embedding 不一定适合你的领域，金融/法律/医疗通常需要微调。
- **混合检索**：纯向量检索在关键词场景下效果差，配合 BM25 能稳定一截。
- **评估**：怎么知道你的 RAG 变好了？需要一组 query + 答案的"金标准"。
- **引用与可追溯**：回答里要能告诉用户"这段话来自哪个文档第几节"。

## 4. 进一步阅读

- [Lewis et al., 2020 — 原版 RAG 论文](https://arxiv.org/abs/2005.11401)
- [LangChain / LlamaIndex 文档](https://python.langchain.com)
- 下一篇文章会写 **Agent 入门**：在 RAG 之上加一个能调工具的循环。
