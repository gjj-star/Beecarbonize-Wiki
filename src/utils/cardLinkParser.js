/**
 * cardLinkParser.js
 * 解析 extras 文本中的卡牌引用，返回带分类/胜利标记的片段数组。
 *
 * 支持的前缀模式：
 *   升级自：     升级自:
 *   可升级为：   可升级为:
 *   替换自：     替换自:
 *   可替换为：   可替换为:
 *   可以替换为： 可以替换为:
 *
 * 每个片段：
 *   { type: 'text',  content: '...' }
 *   { type: 'link',  content: '卡牌名', category: 'industry'|'science'|'humanity'|'ecology', isVictory: bool }
 */

import cardsData from '../data/cards_extracted.json'

// 卡牌名 → category 快速查找表
const cardMap = new Map(cardsData.map(c => [c.name, c.category]))

// 胜利条件卡牌名单（金色/炫彩）
export const VICTORY_CARDS = new Set([
  '22世纪工业',
  '殖民星球B',
  '行星恒温器',
  '生态共生',
  '无科技文明',
  '全球绿洲',
])

/**
 * 查找卡牌分类，找不到返回 null
 */
function findCategory(name) {
  return cardMap.get(name.trim()) || null
}

/**
 * 解析一行 extra 文本，返回片段数组
 */
export function parseExtraLine(text) {
  // 匹配所有已知前缀（支持全角/半角冒号，允许冒号后有空格）
  const match = text.match(
    /^(升级自[：:]\s*|可升级为[：:]\s*|替换自[：:]\s*|可替换为[：:]\s*|可以替换为[：:]\s*)(.+)$/
  )

  if (!match) {
    return [{ type: 'text', content: text }]
  }

  const prefix = match[1]  // 保留原始前缀文本
  const rest   = match[2]  // 卡牌名部分

  // 按 2个以上空格 或 全角空格 分割多个卡牌名
  const names = rest.split(/\s{2,}|\u3000+/).map(s => s.trim()).filter(Boolean)

  const fragments = [{ type: 'text', content: prefix }]

  names.forEach((name, idx) => {
    const category  = findCategory(name)
    const isVictory = VICTORY_CARDS.has(name)

    if (category) {
      fragments.push({ type: 'link', content: name, category, isVictory })
    } else {
      fragments.push({ type: 'text', content: name })
    }

    if (idx < names.length - 1) {
      fragments.push({ type: 'text', content: '    ' })
    }
  })

  return fragments
}
