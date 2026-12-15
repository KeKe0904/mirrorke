---
title: 包管理器换源教程
---

# 包管理器换源教程

以下换源命令均针对国内镜像，复制执行即可。换源前可以先用 `npm config get registry`、`pip config list` 等命令查看当前配置。

## pip（Python）

```bash
# 全局设置
pip config set global.index-url https://pypi.tuna.tsinghua.edu.cn/simple

# 或临时使用
pip install requests -i https://pypi.tuna.tsinghua.edu.cn/simple
```

## npm / pnpm / yarn（Node.js）

```bash
npm config set registry https://registry.npmmirror.com
pnpm config set registry https://registry.npmmirror.com
yarn config set registry https://registry.npmmirror.com
```

## Go

```bash
go env -w GOPROXY=https://goproxy.cn,direct
```

## Maven（Java）

编辑 `~/.m2/settings.xml`，在 `<mirrors>` 中加入：

```xml
<mirror>
  <id>aliyunmaven</id>
  <mirrorOf>*</mirrorOf>
  <name>aliyun maven</name>
  <url>https://maven.aliyun.com/repository/public</url>
</mirror>
```

Gradle 可在 `build.gradle` 的 `repositories` 里使用同一地址。

## Rust / Cargo

编辑 `~/.cargo/config.toml`：

```toml
[source.crates-io]
replace-with = 'tuna'

[source.tuna]
registry = "sparse+https://mirrors.tuna.tsinghua.edu.cn/crates.io-index/"
```

## Composer（PHP）

```bash
composer config -g repo.packagist composer https://mirrors.aliyun.com/composer/
```

## RubyGems

```bash
gem sources --add https://mirrors.tuna.tsinghua.edu.cn/rubygems/ --remove https://rubygems.org/
```

## Conda

编辑 `~/.condarc`：

```yaml
channels:
  - defaults
show_channel_urls: true
default_channels:
  - https://mirrors.tuna.tsinghua.edu.cn/anaconda/pkgs/main
  - https://mirrors.tuna.tsinghua.edu.cn/anaconda/pkgs/r
custom_channels:
  conda-forge: https://mirrors.tuna.tsinghua.edu.cn/anaconda/cloud
```

更多镜像地址见 [镜像目录](/mirrors/)。
