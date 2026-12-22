/**
 * Tender extraction.
 *
 * The load-bearing behaviour is not "does it find the deadline" but "does it say
 * when it did not". A report that printed only hits would let a missing deposit
 * clause read as a document that has none.
 */

import { readFileSync } from 'node:fs'
import { join } from 'node:path'
import { describe, expect, it } from 'vitest'
import { compositionOf, extract, looksLikeValue, readCopies, readCount } from '../src/model.ts'
import { buildPack, sentencesOf } from '../src/requirements.ts'
import { rawDocxText } from '../src/raw-docx.ts'
import { renderPack } from '../src/pack-report.ts'
import { renderMarkdown } from '../src/report.ts'

const HERE = import.meta.dirname
const fixture = (name: string): Buffer => readFileSync(join(HERE, 'fixtures', name))

describe('numerals', () => {
  it('reads Chinese and Arabic counts', () => {
    expect(readCount('四')).toBe(4)
    expect(readCount('十二')).toBe(12)
    expect(readCount('4')).toBe(4)
    expect(readCount('四份')).toBeNull()
  })

  it('parses the form the obvious regex misses', () => {
    // The spec's probe: `正本一份，副本四份` is not matched by `(正本|副本)\s*(\d+)\s*份`.
    expect(readCopies('正本一份，副本四份')).toEqual({ original: 1, duplicate: 4, raw: '正本一份，副本四份' })
    expect(readCopies('正本 1 份，副本 3 份')).toEqual({ original: 1, duplicate: 3, raw: '正本 1 份，副本 3 份' })
  })

  it('reports both counts as null rather than guessing', () => {
    expect(readCopies('份数见附件')).toEqual({ original: null, duplicate: null, raw: '份数见附件' })
  })
})

describe('shape detection', () => {
  it('tells a value from a column label', () => {
    expect(looksLikeValue('2026年11月20日 9时30分')).toBe(true)
    expect(looksLikeValue('¥50,000.00')).toBe(true)
    expect(looksLikeValue('正本一份，副本四份')).toBe(true)
    expect(looksLikeValue('编列内容')).toBe(false)
    expect(looksLikeValue('条款号')).toBe(false)
  })
})

describe('composition', () => {
  it('reads a numbered list that follows the lead-in sentence', () => {
    const entries = compositionOf([
      '投标文件应由以下部分组成：',
      '1. 投标函',
      '2. 授权委托书',
      '3. 保证金凭证',
      '',
      '以上文件应按顺序装订。',
    ])
    expect(entries).toEqual(['投标函', '授权委托书', '保证金凭证'])
  })

  it('returns nothing when there is no such list', () => {
    expect(compositionOf(['本项目不接受联合体投标。'])).toEqual([])
  })
})

describe('extract', () => {
  const extraction = extract(fixture('tender-sample.docx'), 'tender-sample.docx')

  it('finds the front-appendix values', () => {
    const byKey = new Map(extraction.items.map((item) => [item.key, item]))
    expect(byKey.get('deadline')?.value).toContain('2026年11月20日')
    expect(byKey.get('deposit')?.value).toContain('50,000')
    expect(byKey.get('ceiling')?.value).toContain('贰佰万')
    expect(byKey.get('validity')?.value).toContain('90')
  })

  it('recovers a requirement that was consumed as the table header', () => {
    // The header detector picked the 投标截止时间 row; without recovering that pair
    // the deadline would be missing from a document that states it plainly.
    const deadline = extraction.items.find((item) => item.key === 'deadline')
    expect(deadline?.value).not.toBe('')
    expect(deadline?.confidence).toBe('high')
  })

  it('parses the copy counts from the front appendix', () => {
    expect(extraction.copies.original).toBe(1)
    expect(extraction.copies.duplicate).toBe(4)
  })

  it('reads the composition list', () => {
    expect(extraction.composition.length).toBe(6)
    expect(extraction.composition[0]).toContain('投标函')
  })

  it('marks every item it did not find, and says why', () => {
    const missing = extraction.items.filter((item) => item.value === '')
    expect(missing.length).toBeGreaterThan(0)
    for (const item of missing) {
      expect(item.reason).not.toBe('')
      expect(item.reason).toContain('未检索到')
    }
  })

  it('carries a coverage statement', () => {
    expect(extraction.coverage.tables).toBeGreaterThan(0)
    expect(extraction.coverage.paragraphs).toBeGreaterThan(0)
  })
})

describe('report', () => {
  it('lists what was not found, and says not-found is not absent', () => {
    const extraction = extract(fixture('tender-sample.docx'), 'tender-sample.docx')
    const markdown = renderMarkdown(extraction, 'tender-sample.docx')
    expect(markdown).toContain('未检索到（请人工确认）')
    expect(markdown).toContain('不等于')
    expect(markdown).toContain('只解析了主文件')
  })
})

describe('requirements pack', () => {
  const extraction = extract(fixture('tender-sample.docx'), 'tender-sample.docx')
  const header = Object.fromEntries(
    extraction.items.filter((item) => item.value !== '').map((item) => [item.label, item.value]),
  )
  const pack = buildPack(extraction.paragraphs, header, { path: 'tender-sample.docx', role: '主文件' }, {
    plugin: 'dsh-tender-requirements',
    version: '0.2.0',
    rulesVersion: '2026.1',
  })

  it('splits a paragraph into sentences without losing the punctuation', () => {
    const parts = sentencesOf('第一句。第二句；第三句。')
    expect(parts).toEqual(['第一句。', '第二句；', '第三句。'])
  })

  it('sorts clauses into the three queues', () => {
    expect(pack.queues.a).toBeGreaterThan(0)
    expect(pack.queues.b).toBeGreaterThan(0)
    expect(pack.queues.c).toBeGreaterThan(0)
    expect(pack.queues.a + pack.queues.b + pack.queues.c).toBe(pack.items.length)
  })

  it('puts a hedged clause in queue C, not A', () => {
    // 「原则上，…按无效投标处理」is not an absolute statement; treating it as a
    // deliverable requirement would tell the reader to rely on something the
    // document itself qualifies.
    const hedged = pack.items.find((item) => item.flags.includes('hedged'))
    expect(hedged).toBeDefined()
    expect(hedged?.tier).toBe('C')
  })

  it('marks the pack undeliverable while queue C is non-empty', () => {
    expect(pack.queues.c).toBeGreaterThan(0)
    expect(pack.deliverable).toBe(false)
  })

  it('titles a clause by its clause word, not by whatever precedes the first comma', () => {
    const hedged = pack.items.find((item) => item.flags.includes('hedged'))
    expect(hedged?.title).not.toBe('原则上')
    expect(hedged?.title).toContain('无效')
  })

  it('classifies every clause into a family and records why', () => {
    for (const item of pack.items.filter((entry) => entry.category === 'reject-clause')) {
      expect(item.family, `${item.id} 没有 family`).toBeTruthy()
      expect(item.reasons.length, `${item.id} 没有理由`).toBeGreaterThan(0)
      expect(item.categoryReason, `${item.id} 缺少分类依据`).toContain('命中废标措辞')
      expect(item.verification.matchMode).toBe('exact')
    }
  })

  it('records quote provenance honestly instead of claiming independent verification', () => {
    for (const item of pack.items) {
      expect(item.verification.quoteVerified).toBe(false)
      expect(item.reasons.join('；')).not.toContain('未能在正文中逐字定位')
      expect(item.verification.quoteSource).toBe(
        item.category === 'reject-clause' ? 'extracted-paragraph' : 'front-appendix-row',
      )
    }
  })

  it('classifies front-appendix labels by topic', () => {
    const headers = {
      投标截止时间: '2026-11-20',
      开标时间: '2026-11-20',
      投标有效期: '90 日',
      投标保证金: '5 万元',
      最高限价: '1000 万元',
      份数: '正本一份',
      密封要求: '密封',
      踏勘现场: '组织',
      '澄清/答疑截止': '2026-11-10',
      其他事项: '按招标文件',
    }
    const built = buildPack([], headers, { path: 'x', role: '主文件' }, {
      plugin: 'dsh-tender-requirements',
      version: '0.2.19',
      rulesVersion: '2026.1',
    })
    const categories = Object.fromEntries(built.items.map((item) => [item.title, item.category]))
    const reasons = Object.fromEntries(built.items.map((item) => [item.title, item.categoryReason]))
    expect(reasons['投标截止时间']).toContain('时间/期限')
    expect(reasons['投标保证金']).toContain('保证金')
    expect(reasons['其他事项']).toContain('兜底')
    expect(categories['投标截止时间']).toBe('timeline')
    expect(categories['开标时间']).toBe('timeline')
    expect(categories['投标有效期']).toBe('timeline')
    expect(categories['投标保证金']).toBe('deposit')
    expect(categories['最高限价']).toBe('qualification')
    expect(categories['份数']).toBe('composition')
    expect(categories['踏勘现场']).toBe('qualification')
    expect(categories['澄清/答疑截止']).toBe('timeline')
  })

  it('reports each coverage topic as hit or explicitly not found', () => {
    expect(pack.coverage.topics.length).toBeGreaterThanOrEqual(8)
    for (const topic of pack.coverage.topics) {
      if (!topic.hit) expect(topic.note).toContain('不表示文件里没有')
    }
    expect(pack.coverage.topics.some((topic) => topic.hit)).toBe(true)
  })

  it('independently verifies clause quotes against the raw .docx XML when available', () => {
    const rawText = rawDocxText(fixture('tender-sample.docx'))
    expect(rawText).toBeTruthy()
    const verifiedPack = buildPack(
      extraction.paragraphs,
      header,
      { path: 'tender-sample.docx', role: '主文件' },
      { plugin: 'dsh-tender-requirements', version: '0.2.19', rulesVersion: '2026.1' },
      rawText,
    )
    for (const item of verifiedPack.items.filter((entry) => entry.category === 'reject-clause')) {
      expect(item.verification.quoteVerified, item.id).toBe(true)
      expect(item.reasons.join('；')).not.toContain('未能在原始文档 XML 中逐字定位')
    }
    for (const item of verifiedPack.items.filter((entry) => entry.category !== 'reject-clause')) {
      expect(item.verification.quoteVerified).toBe(false)
    }
  })

  it('downgrades a clause to C when the raw XML does not contain the quote', () => {
    const forged = buildPack(
      ['原则上，投标有效期不足的按无效投标处理。'],
      {},
      { path: 'x', role: '主文件' },
      { plugin: 'dsh-tender-requirements', version: '0.2.19', rulesVersion: '2026.1' },
      '完全不同的原始文档文本',
    )
    const item = forged.items.find((entry) => entry.category === 'reject-clause')
    expect(item?.verification.quoteVerified).toBe(false)
    expect(item?.tier).toBe('C')
    expect(item?.reasons.join('；')).toContain('未能在原始文档 XML 中逐字定位')
  })

  it('renders queue C before the deliverable queues', () => {
    const markdown = renderPack(pack, 'tender-sample.docx')
    expect(markdown).toContain('C 必须处理')
    expect(markdown).toContain('不得作为正式交付物')
    expect(markdown.indexOf('## C 必须处理')).toBeLessThan(markdown.indexOf('## A 交付'))
  })

  it('says not-found is not absent, in the coverage section', () => {
    const markdown = renderPack(pack, 'tender-sample.docx')
    expect(markdown).toContain('未命中不等于文件没写')
    expect(markdown).toContain('只解析了主文件')
  })
})
