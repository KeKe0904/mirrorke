export interface Category {
  id: string
  name: string
  short: string
  description: string
}

export const categories: Category[] = [
  {
    "id": "site",
    "name": "综合镜像站",
    "short": "综合",
    "description": "高校与云厂商提供的综合镜像站，一个站点覆盖多种系统源、语言包源与软件下载。"
  },
  {
    "id": "os",
    "name": "操作系统软件源",
    "short": "系统",
    "description": "Ubuntu、Debian、CentOS、Arch、Alpine、Homebrew、国产系统等软件源的国内镜像。"
  },
  {
    "id": "lang",
    "name": "编程语言包源",
    "short": "语言",
    "description": "PyPI、npm、Maven、Go proxy、Cargo、Composer、NuGet、Conda 等包管理器的国内源。"
  },
  {
    "id": "vcs",
    "name": "Git 与代码托管",
    "short": "Git",
    "description": "Git 仓库镜像与国内代码托管平台，用于加速代码拉取与开源项目镜像。"
  },
  {
    "id": "container",
    "name": "容器与 Kubernetes",
    "short": "容器",
    "description": "Docker 镜像加速器、Docker CE 安装源、Kubernetes 镜像等国内容器镜像源。"
  },
  {
    "id": "download",
    "name": "软件与程序下载",
    "short": "下载",
    "description": "Node.js、Python、Go、Rust、Electron、Git for Windows、Android SDK、Apache、MySQL 等下载镜像。"
  },
  {
    "id": "ai",
    "name": "AI 模型与数据集",
    "short": "AI",
    "description": "Hugging Face、ModelScope 等 AI 模型与数据集的国内镜像与下载方式。"
  }
]
