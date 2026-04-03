<template>
  <div>
    <div v-if="card" class="card-detail">
      <div class="card-info">
        <div class="card-image">
          <img :src="card.image" :alt="card.name" />
        </div>
        <div class="card-description">
          <h2>{{ card.name }}</h2>
          <p class="card-description-text_1">{{ card.description }}</p>

          <!-- 升级费用/时间/收获：拆分为独立段落 -->
          <p v-if="card.cost && card.cost.includes('升级费用:')" class="card-description-text_2">{{ getCostField(card.cost, '升级费用:') }}</p>
          <p v-if="card.cost && card.cost.includes('升级时间:')" class="card-description-text_2">{{ getCostField(card.cost, '升级时间:') }}</p>
          <p v-if="card.cost && card.cost.includes('升级收获:')" class="card-description-text_2">{{ getCostField(card.cost, '升级收获:') }}</p>

          <!-- extras：事件几率、升级关系等 -->
          <p v-for="(extra, idx) in card.extras" :key="idx"
             class="card-description-text_3">
            <template v-for="(frag, fidx) in parseExtraLine(extra)" :key="fidx">
              <!-- 可点击的卡牌链接 -->
              <RouterLink
                v-if="frag.type === 'link'"
                :to="`/card/${frag.category}/${encodeURIComponent(frag.content)}`"
                :class="[
                  'card-ref-link',
                  frag.isVictory
                    ? 'card-ref-victory'
                    : `card-ref-${frag.category}`
                ]"
              >{{ frag.content }}</RouterLink>
              <!-- 普通文本（保留换行） -->
              <span v-else style="white-space: pre-line">{{ frag.content }}</span>
            </template>
          </p>
        </div>
      </div>
    </div>
    <div v-else class="card-detail">
      <p>卡牌未找到：{{ $route.params.name }}</p>
    </div>

    <div class="back-button">
      <button class="btn-back" @click="goBack">← 返回卡牌百科</button>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { RouterLink } from 'vue-router'
import cardsData from '../data/cards_extracted.json'
import { parseExtraLine } from '../utils/cardLinkParser.js'

const route = useRoute()
const router = useRouter()

const card = computed(() => {
  const name = route.params.name
  const category = route.params.category
  return cardsData.find(c => c.name === name && c.category === category)
    || cardsData.find(c => c.name === name)
})

// 从cost字段中提取指定的字段内容
function getCostField(costText, field) {
  const lines = costText.split('\n')
  for (const line of lines) {
    if (line.includes(field)) {
      // 提取字段后的内容，去掉前后空白
      const match = line.match(new RegExp(field + '\\s*(.*)'))
      return match ? (field + ' ' + match[1]) : line
    }
  }
  return null
}

function goBack() {
  const cat = route.params.category
  const hashMap = {
    industry: '#industry-cards',
    science: '#science-cards',
    humanity: '#humanity-cards',
    ecology: '#ecology-cards',
  }
  router.push('/cards' + (hashMap[cat] || ''))
}
</script>

<style scoped>
/* ── 基础样式（所有卡牌内链共享） ── */
.card-ref-link {
  text-decoration: none;
  font-weight: 600;
  border-bottom: 1px solid transparent;
  transition: color 0.15s, border-color 0.15s, opacity 0.15s;
  cursor: pointer;
}

.card-ref-link:hover {
  border-bottom-color: currentColor;
  opacity: 0.85;
}

/* ── 工业 → 紫色 ── */
.card-ref-industry {
  color: #c084fc;   /* 紫罗兰，在墨绿背景上清晰 */
}
.card-ref-industry:visited {
  color: #a855f7;
}

/* ── 科学 → 蓝色 ── */
.card-ref-science {
  color: #60a5fa;   /* 天蓝，在深色背景对比好 */
}
.card-ref-science:visited {
  color: #3b82f6;
}

/* ── 人文 → 黄色 ── */
.card-ref-humanity {
  color: #fbbf24;   /* 琥珀黄，在墨绿背景高对比 */
}
.card-ref-humanity:visited {
  color: #f59e0b;
}

/* ── 生态 → 亮黄绿（避免与墨绿背景混淆） ── */
.card-ref-ecology {
  color: #a3e635;   /* 黄绿色，与墨绿背景明显区分 */
}
.card-ref-ecology:visited {
  color: #84cc16;
}

/* ── 胜利条件 → 金色流光动效 ── */
.card-ref-victory {
  font-weight: 700;
  background: linear-gradient(
    90deg,
    #f59e0b 0%,
    #fde68a 30%,
    #fbbf24 50%,
    #fde68a 70%,
    #f59e0b 100%
  );
  background-size: 200% auto;
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  animation: gold-shine 2.5s linear infinite;
  border-bottom: 1px solid transparent;
}

.card-ref-victory:hover {
  animation-duration: 1s;
  border-bottom: 1px solid #fbbf24;
}

@keyframes gold-shine {
  0%   { background-position: 0% center; }
  100% { background-position: 200% center; }
}
</style>
