import { NextResponse } from 'next/server'

/**
 * AI 文案灵感生成（开源演示版）
 *
 * - 通过环境变量注入模型 API（演示 key 即可，支持 DeepSeek / OpenAI 兼容接口）
 * - 无论是否配置 key 都能运行：未配置时返回内置兜底示例，方便开箱体验
 */
export const dynamic = 'force-dynamic'

const INDUSTRIES = ['短视频', '美食', '健身', '美业', '知识付费', '本地生活', '母婴', '情感']

interface GenerateBody {
  industry?: string
  count?: number
}

export async function POST(req: Request) {
  try {
    const body = (await req.json()) as GenerateBody
    const industry = body.industry?.trim() || '短视频'
    const count = Math.min(Math.max(Number(body.count) || 1, 1), 5)

    const apiKey = process.env.COPY_AI_KEY || process.env.OPENAI_API_KEY || ''
    const baseURL = process.env.COPY_AI_BASE_URL || 'https://api.deepseek.com'
    const model = process.env.COPY_AI_MODEL || 'deepseek-chat'

    if (!apiKey) {
      // 未配置 key —— 返回内置兜底示例，保证开箱可跑
      return NextResponse.json({ success: true, demo: true, industry, data: buildFallback(industry, count) })
    }

    const prompts = Array.from({ length: count }, () => buildPrompt(industry))
    const results = await Promise.all(
      prompts.map((prompt) => callAI({ apiKey, baseURL, model, prompt }))
    )

    return NextResponse.json({
      success: true,
      demo: false,
      industry,
      data: results.map((title, i) => ({
        id: `${Date.now()}-${i}`,
        industry,
        title,
        category: industry,
        source: 'ai-web',
      })),
    })
  } catch (e) {
    return NextResponse.json(
      { success: false, message: e instanceof Error ? e.message : '生成失败' },
      { status: 500 }
    )
  }
}

function buildPrompt(industry: string): string {
  return [
    `你是一位资深短视频内容策划。为"${industry}"领域创作一条【口播短视频文案灵感】。`,
    '要求：标题 5-12 个字，副标题做口语化解释，正文围绕一个真实痛点/利益点展开，结尾给行动引导。',
    '直接以 JSON 返回，格式：{"title":"主标题","sub":"副标题","body":"正文80-120字","hook":"开头钩子","ending":"结尾行动引导"}。',
    '不要输出多余解释。',
  ].join('\n')
}

interface AIArgs {
  apiKey: string
  baseURL: string
  model: string
  prompt: string
}

async function callAI({ apiKey, baseURL, model, prompt }: AIArgs): Promise<Record<string, string>> {
  const res = await fetch(`${baseURL.replace(/\/+$/, '')}/chat/completions`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${apiKey}`,
    },
    body: JSON.stringify({
      model,
      messages: [{ role: 'user', content: prompt }],
      temperature: 0.8,
      max_tokens: 800,
    }),
  })

  if (!res.ok) {
    throw new Error(`模型接口返回 ${res.status}`)
  }

  const data = await res.json()
  const content: string = data?.choices?.[0]?.message?.content || ''

  // 容错解析 JSON
  const text = content.trim().replace(/^```(?:json)?|```$/gi, '')
  const start = text.indexOf('{')
  const end = text.lastIndexOf('}')
  try {
    return JSON.parse(text.substring(start, end + 1))
  } catch {
    return { title: content.substring(0, 20) || '热门选题', sub: '', body: content, hook: '', ending: '' }
  }
}

function buildFallback(industry: string, count: number): Array<Record<string, string>> {
  const base = [
    { title: '三条习惯，一个月脱胎换骨', sub: '为什么你总坚持不下去', body: `很多人在"${industry}"这件事上持续内耗，不是不够努力，而是方法错了。今天用三个最容易上手的习惯，帮你把一个长期目标拆成每天都能做到的小动作。`, hook: '你是不是也这样：定了计划总坚持不过三天？', ending: '先从今天的第一条开始，坚持一周你就能看到变化。' },
    { title: '大多数人不知道的冷门技巧', sub: '学会少走三年弯路', body: `在"${industry}"圈子里，真正拉开差距的往往不是天赋，而是一两个别人想不到的技巧。今天把压箱底的干货一次性讲透，听懂就能直接用。`, hook: '这个技巧，90% 的人都还不知道。', ending: '觉得有用就点个赞收藏，方便随时回看。' },
    { title: '从 0 到 1 的真实复盘', sub: '我是怎么一步步做到的', body: `很多人问"${industry}"到底能不能做成，今天的分享用一段真实经历给你答案。中间踩过的坑、关键转折点、做对的选择，全部透明讲给你听。`, hook: '我当初也和你一样觉得遥不可及。', ending: '评论区聊聊你现在卡在哪一步，我帮你把把关。' },
    { title: '别再踩这几个坑了', sub: '新手最容易犯的错误', body: `在"${industry}"这条路上，新手最大的损失往往来自几个想当然的坑。今天把它一次性列清楚，帮你提前规避，省下的不仅是钱，更是时间和信心。`, hook: '很多人第一周就栽在这些地方。', ending: '先别急着投钱，把这几个坑记下来再动手。' },
    { title: '一套方法，适用于百分之九十的人', sub: '把复杂的事变简单', body: `与其追逐不停变化的平台规则，不如掌握一套"${industry}"通用的底层方法。今天这套逻辑，简单到小白也能听懂，却足够支撑你走很久。`, hook: '这个方法，我几乎逢人就推荐。', ending: '马上用起来，回来告诉我你的结果。' },
  ]
  return Array.from({ length: count }, (_, i) => ({ ...base[i % base.length], industry, category: industry, source: 'demo-fallback' }))
}