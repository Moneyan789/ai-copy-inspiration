'use client'

import { useState } from 'react'

const INDUSTRIES = ['短视频', '美食', '健身', '美业', '知识付费', '本地生活', '母婴', '情感']

// 内置示例数据池（纯前端演示，无需服务端/Key）
const SAMPLE_POOL = [
  {
    title: '你的用户才是最好的文案记者',
    sub: '别闭门造车，把用户的提问变成你的选题',
    body:
      '很多人写...内容最怕没灵感。其实最好的灵感都藏在用户评论里——把差评、提问、好奇整理成选题，每一条都是一个真实需求。今天教你把用户的声音，变成源源不断的爆款方向。',
    hook: '如果你也在为...没有灵感而发愁，先别急着硬编，换个思路就能每天有选题。',
    ending: '这条方法论很值，先收藏，挑一个下手做。想听哪类的拆解，评论区见。',
  },
  {
    title: '3 个公式，把平平无奇讲出干货感',
    sub: '痛点 + 承诺 + 步骤，一个也不能少',
    body:
      '同一件事，会讲和不会讲，播放差 10 倍。用结构化的口播公式：先戳痛点，再给承诺，最后给可落地的 3 步。照着这个框架套进你的...业务，立刻就有专业感。',
    hook: '你还在一句一句憋文案？这个结构被人用得烂熟，但 90% 的人没用对。',
    ending: '把这条公式抄进备忘录，下次开拍直接用。值得点个赞再走。',
  },
  {
    title: '同行都在做的 1 件事，你还不会',
    sub: '用数据选题，而不是用感觉选题',
    body:
      '做...千万别再"我觉得这个会火"。去看搜索指数和评论区高频词，数据会说真话。把重复出现的问题做成内容，流量天花板完全不同。今天讲怎么用免费工具找到这些词。',
    hook: '如果你做...内容播放忽高忽低，问题多半出在选题，而不是剪辑。',
    ending: '想要这些选题工具清单的，评论区扣 1，下期直接出。',
  },
]

function makeSamples(industry: string, count: number): Inspiration[] {
  return Array.from({ length: count }, (_, i) => {
    const s = SAMPLE_POOL[i % SAMPLE_POOL.length]
    return {
      id: `${Date.now()}-${i}`,
      industry,
      title: `${industry} 爆款口播：${s.title}`,
      sub: s.sub,
      body: s.body.replace('...', industry),
      hook: s.hook.replace('...', industry),
      ending: s.ending,
      source: 'sample',
    }
  })
}

interface Inspiration {
  id: string
  industry: string
  title: string
  sub?: string
  body?: string
  hook?: string
  ending?: string
  source?: string
}

export default function Home() {
  const [industry, setIndustry] = useState('短视频')
  const [count, setCount] = useState(3)
  const [items, setItems] = useState<Inspiration[]>([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [isDemo, setIsDemo] = useState(false)

  async function generate() {
    setLoading(true)
    setError('')
    try {
      await new Promise((r) => setTimeout(r, 450))
      setItems(makeSamples(industry, count))
      setIsDemo(true)
    } finally {
      setLoading(false)
    }
  }

  return (
    <main style={styles.page}>
      <header style={styles.header}>
        <span style={styles.logo}>✦ AI 文案灵感生成器</span>
        <span style={styles.badgeDim}>开源演示版</span>
      </header>

      <section style={styles.hero}>
        <h1 style={styles.h1}>一句行业，产出爆款口播灵感</h1>
        <p style={styles.sub}>AI 帮你拆解痛点、钩子、正文与行动引导，短视频创作不再从零开始。</p>
      </section>

      <section style={styles.controls}>
        <div style={styles.field}>
          <label style={styles.label}>选择行业</label>
          <div style={styles.chips}>
            {INDUSTRIES.map((it) => (
              <button
                key={it}
                onClick={() => setIndustry(it)}
                style={{ ...styles.chip, ...(it === industry ? styles.chipActive : {}) }}
              >
                {it}
              </button>
            ))}
          </div>
        </div>

        <div style={styles.field}>
          <label style={styles.label}>生成条数：{count}</label>
          <input
            type="range"
            min={1}
            max={5}
            value={count}
            onChange={(e) => setCount(Number(e.target.value))}
            style={styles.slider}
          />
        </div>

        <button onClick={generate} disabled={loading} style={styles.primary}>
          {loading ? '生成中…' : 'AI 生成灵感'}
        </button>
      </section>

      {isDemo && (
        <p style={styles.demoNote}>♢ 当前为演示示例文案。商业版会接入真实 AI 模型，按所选行业实时生成完整口播文案。</p>
      )}
      {error && <p style={styles.error}>{error}</p>}

      <section style={styles.list}>
        {items.map((it) => (
          <article key={it.id} style={styles.card}>
            <div style={styles.cardHead}>
              <span style={styles.badge}>{it.industry}</span>
              <span style={styles.source}>{it.source === 'sample' ? '示例' : 'AI 生成'}</span>
            </div>
            <h3 style={styles.title}>{it.title}</h3>
            {it.sub && <p style={styles.sub2}>{it.sub}</p>}
            {it.body && <p style={styles.body}>{it.body}</p>}
            {it.hook && <Quote label="开头钩子" text={it.hook} />}
            {it.ending && <Quote label="行动引导" text={it.ending} />}
          </article>
        ))}
      </section>

      <footer style={styles.footer}>
        开源演示 · 商业能力（数字人 · 声音克隆 · 私有部署 · 会员体系）见企业授权版
      </footer>
    </main>
  )
}

function Quote({ label, text }: { label: string; text: string }) {
  return (
    <div style={styles.quote}>
      <span style={styles.quoteLabel}>{label}</span>
      <span style={styles.quoteText}>{text}</span>
    </div>
  )
}

const styles: Record<string, React.CSSProperties> = {
  page: { minHeight: '100vh', background: '#0f1220', color: '#e6e8f0', fontFamily: 'system-ui, -apple-system, sans-serif', padding: 0, margin: 0 },
  header: { display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '16px 24px', borderBottom: '1px solid rgba(255,255,255,0.08)' },
  logo: { fontWeight: 600, fontSize: 15, letterSpacing: 0.3 },
  badgeDim: { fontSize: 12, color: '#8b90a8', border: '1px solid rgba(255,255,255,0.15)', borderRadius: 999, padding: '3px 10px' },
  hero: { padding: '36px 24px 12px', textAlign: 'center' },
  h1: { fontSize: 30, margin: '0 0 8px', background: 'linear-gradient(90deg,#7c9cff,#b06bff)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' },
  sub: { color: '#8b90a8', fontSize: 14, margin: 0 },
  controls: { maxWidth: 820, margin: '20px auto', padding: '0 24px' },
  field: { marginBottom: 18 },
  label: { fontSize: 13, color: '#9aa0b8', marginBottom: 8, display: 'block' },
  chips: { display: 'flex', flexWrap: 'wrap', gap: 8 },
  chip: { padding: '8px 16px', borderRadius: 999, border: '1px solid rgba(255,255,255,0.12)', background: 'transparent', color: '#c8cbe0', cursor: 'pointer', fontSize: 13 },
  chipActive: { background: 'linear-gradient(90deg,#4f6ef7,#8a5cf6)', borderColor: 'transparent', color: '#fff' },
  slider: { width: '100%', cursor: 'pointer' },
  primary: { width: '100%', padding: '14px', borderRadius: 12, border: 'none', background: 'linear-gradient(90deg,#4f6ef7,#8a5cf6)', color: '#fff', fontSize: 15, fontWeight: 600, cursor: 'pointer', marginTop: 6 },
  demoNote: { maxWidth: 820, margin: '12px auto 0', padding: '0 24px', fontSize: 12, color: '#d8a94f', textAlign: 'center' },
  error: { maxWidth: 820, margin: '12px auto 0', padding: '0 24px', fontSize: 13, color: '#ff6b6b', textAlign: 'center' },
  list: { maxWidth: 820, margin: '24px auto 80px', padding: '0 24px', display: 'flex', flexDirection: 'column', gap: 14 },
  card: { background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: 14, padding: 18 },
  cardHead: { display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 10 },
  badge: { fontSize: 11, color: '#a9b6ff', background: 'rgba(97,120,255,0.15)', borderRadius: 6, padding: '3px 8px' },
  source: { fontSize: 11, color: '#7b8098' },
  title: { fontSize: 18, margin: '0 0 6px', color: '#fff' },
  sub2: { fontSize: 13, color: '#99a0bc', margin: '0 0 10px' },
  body: { fontSize: 14, color: '#c8cbe0', lineHeight: 1.7, margin: 0 },
  quote: { marginTop: 12, padding: '10px 12px', background: 'rgba(255,255,255,0.03)', borderLeft: '3px solid #7c9cff', borderRadius: 8 },
  quoteLabel: { display: 'block', fontSize: 11, color: '#7c9cff', marginBottom: 4 },
  quoteText: { fontSize: 13, color: '#b9bdd4' },
  footer: { textAlign: 'center', padding: '24px', fontSize: 12, color: '#5b6078' },
}