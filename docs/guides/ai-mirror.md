---
title: AI 模型与数据集国内下载
---

# AI 模型与数据集国内下载

Hugging Face、GitHub Release 等资源在国内直连普遍较慢，下面是常用的国内下载方案。

## Hugging Face：使用 HF-Mirror

hf-mirror.com 是 Hugging Face 的国内镜像，支持网页下载、命令行与 Python 库。

```bash
export HF_ENDPOINT=https://hf-mirror.com
huggingface-cli download <org>/<model>
```

在 Python 中同样先设置环境变量，再使用 `transformers`、`datasets` 等库即可自动走镜像：

```python
import os
os.environ["HF_ENDPOINT"] = "https://hf-mirror.com"
from huggingface_hub import snapshot_download
snapshot_download("<org>/<model>")
```

## ModelScope 魔搭

阿里推出的模型与数据集社区，很多模型（如 Qwen 系列）首发于此：

```bash
pip install modelscope
modelscope download --model <model-id>
```

## 国内社区

- [ModelScope](https://modelscope.cn/)
- [始智 AI wisemodel](https://www.wisemodel.cn/)

## 提示

- 大文件建议使用命令行断点续传下载
- 模型权重可能受原始许可证约束，使用前请阅读模型页说明
