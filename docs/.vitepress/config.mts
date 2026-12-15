import { defineConfig } from 'vitepress'
import { categories } from '../data/categories'

const base = process.env.SITE_BASE || '/'

export default defineConfig({
  base,
  lang: 'zh-CN',
  title: 'mirrorke',
  description: 'mirrorke - 国内镜像源聚合导航：系统源、语言包源、Git 镜像、容器镜像与软件下载，附使用教程',
  cleanUrls: true,
  lastUpdated: true,
  head: [
    ['link', { rel: 'icon', type: 'image/svg+xml', href: `${base}favicon.svg` }],
    ['meta', { name: 'theme-color', content: '#0a0a0a' }]
  ],
  themeConfig: {
    nav: [
      { text: '首页', link: '/' },
      {
        text: '镜像目录',
        items: [
          { text: '全部镜像', link: '/mirrors/' },
          ...categories.map((c) => ({ text: c.name, link: `/mirrors/${c.id}` }))
        ]
      },
      {
        text: '使用教程',
        items: [
          { text: '什么是镜像源', link: '/guides/what-is-mirror' },
          { text: '包管理器换源教程', link: '/guides/package-managers' },
          { text: 'Git 镜像与 GitHub 加速', link: '/guides/git-mirror' },
          { text: 'Docker 镜像加速', link: '/guides/docker-mirror' },
          { text: 'AI 模型与数据集下载', link: '/guides/ai-mirror' },
          { text: '常见问题', link: '/guides/faq' },
          { text: '部署本站', link: '/guides/deploy' },
          { text: '贡献镜像源', link: '/guides/contribute' }
        ]
      }
    ],
    sidebar: {
      '/mirrors/': [
        {
          text: '镜像目录',
          items: [
            { text: '全部镜像', link: '/mirrors/' },
            ...categories.map((c) => ({ text: c.name, link: `/mirrors/${c.id}` }))
          ]
        }
      ],
      '/guides/': [
        {
          text: '使用教程',
          items: [
            { text: '什么是镜像源', link: '/guides/what-is-mirror' },
            { text: '包管理器换源教程', link: '/guides/package-managers' },
            { text: 'Git 镜像与 GitHub 加速', link: '/guides/git-mirror' },
            { text: 'Docker 镜像加速', link: '/guides/docker-mirror' },
            { text: 'AI 模型与数据集下载', link: '/guides/ai-mirror' },
            { text: '常见问题', link: '/guides/faq' },
            { text: '部署本站', link: '/guides/deploy' },
            { text: '贡献镜像源', link: '/guides/contribute' }
          ]
        }
      ]
    },
    search: {
      provider: 'local',
      options: {
        translations: {
          button: {
            buttonText: '搜索镜像源',
            buttonAriaLabel: '搜索镜像源'
          },
          modal: {
            noResultsText: '没有找到相关结果',
            resetButtonTitle: '清除查询条件',
            footer: {
              selectText: '选择',
              navigateText: '切换',
              closeText: '关闭'
            }
          }
        }
      }
    },
    outline: { level: [2, 3], label: '本页目录' },
    docFooter: { prev: '上一篇', next: '下一篇' },
    lastUpdated: { text: '最后更新' },
    darkModeSwitchLabel: '深浅色',
    sidebarMenuLabel: '目录',
    returnToTopLabel: '回到顶部',
    footer: {
      message: 'mirrorke · 只收录国内可用的镜像源',
      copyright: '数据请以各镜像站官方页面为准'
    },
    socialLinks: [{ icon: 'github', link: 'https://github.com/KeKe0904/mirrorke' }]
  }
})
