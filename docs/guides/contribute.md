---
title: 贡献镜像源
---

# 贡献镜像源

本站所有镜像数据集中在 `docs/data/mirrors.json`，新增或修改镜像源只需要改这一个文件。

## 数据字段

| 字段 | 必填 | 说明 |
| --- | --- | --- |
| `id` | 是 | 唯一标识，格式 `分类-名称`，如 `lang-pypi-tuna` |
| `category` | 是 | 分类 id：`site` / `os` / `lang` / `vcs` / `container` / `download` |
| `name` | 是 | 镜像源名称 |
| `url` | 是 | 镜像地址 |
| `org` | 否 | 运营方 / 所属机构 |
| `tags` | 否 | 标签数组，用于搜索 |
| `description` | 否 | 一句话说明 |
| `usage` | 否 | 使用示例数组，每项 `{ "title": "...", "lang": "bash", "code": "..." }` |
| `note` | 否 | 注意事项（黄色提示展示） |
| `updatedAt` | 是 | 最后核对日期 `YYYY-MM-DD` |

## 示例

```json
{
  "id": "lang-pypi-tuna",
  "category": "lang",
  "name": "PyPI 清华源",
  "org": "清华大学 TUNA",
  "url": "https://pypi.tuna.tsinghua.edu.cn/simple",
  "tags": ["Python", "pip", "推荐"],
  "description": "Python 官方包仓库 PyPI 的清华镜像，pip 最常用的国内源。",
  "usage": [
    {
      "title": "pip 全局配置",
      "lang": "bash",
      "code": "pip config set global.index-url https://pypi.tuna.tsinghua.edu.cn/simple"
    }
  ],
  "updatedAt": "2026-12-15"
}
```

## 提交步骤

1. Fork 本仓库并 clone 到本地
2. 修改 `docs/data/mirrors.json`
3. 本地 `npm run dev` 预览确认显示正常
4. 提交 PR，说明新增/修改的镜像源及核对日期

## 收录标准

- 仅收录**国内可访问**的镜像源
- 优先收录高校、云厂商等可信机构运营的镜像
- 地址必须可正常访问，`updatedAt` 需更新为核对当天
- 公共加速代理类服务需注明风险
