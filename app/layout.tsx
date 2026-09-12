import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'AI 文案灵感生成器｜短视频口播爆款文案工具',
  description:
    '开箱即用的 AI 短视频口播文案灵感生成器：选择行业，一键生成主标题 + 副标题 + 正文 + 开头钩子 + 行动引导。支持 DeepSeek / OpenAI 兼容接口，无需配置即可体验。',
  keywords: [
    'AI 文案生成',
    '短视频文案',
    '口播文案',
    '爆款文案',
    '文案灵感',
    'AI 灵感生成器',
    '数字人口播脚本',
    '短视频创作工具',
    'DeepSeek 文案',
    '薯文案工具',
  ],
  openGraph: {
    title: 'AI 文案灵感生成器｜短视频口播爆款文案',
    description:
      '选择行业，AI 一键生成短视频口播文案：主标题、副标题、正文、开头钩子、行动引导。开源演示版，无需配置即可体验。',
    type: 'website',
    images: ['/opengraph.jpg'],
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="zh-CN">
      <body>{children}</body>
    </html>
  )
}