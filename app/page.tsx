'use client'

import { useState } from 'react'

const INDUSTRIES = ['短视频', '美食', '健身', '美业', '知识付费', '本地生活', '母婴', '情感']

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
      const res = await fetch('/api/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ industry, count }),
      })
      const json = await res.json()
      if (!json.success) {
        setError(json.message || '生成失败')
        return
      }
      setItems(json.data || [])
      setIsDemo(!!json.demo)
    } catch (e) {
      setError(e instanceof Error ? e.message : '网络错误')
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
        <p style={styles.demoNote}>⚠ 当前为内置示例数据（未配置 AI key）。在根目录 .env 配置 COPY_AI_KEY 即可接入真实模型。</p>
      )}
      {error && <p style={styles.error}>{error}</p>}

      <section style={styles.list}>
        {items.map((it) => (
          <article key={it.id} style={styles.card}>
            <div style={styles.cardHead}>
              <span style={styles.badge}>{it.industry}</span>
              <span style={styles.source}>{it.source === 'ai-web' ? 'AI 生成' : it.source === 'demo-fallback' ? '示例' : 'AI 生成'}</span>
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