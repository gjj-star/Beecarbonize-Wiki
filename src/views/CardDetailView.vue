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
          <br />
          <div class="card-description-text_2">
            <p v-if="card.cost" style="white-space: pre-line">{{ card.cost }}</p>
          </div>
          <br />
          <div v-if="card.extras && card.extras.length">
            <p v-for="(extra, idx) in card.extras" :key="idx"
               class="card-description-text_3"
               style="white-space: pre-line">{{ extra }}</p>
          </div>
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
import cardsData from '../data/cards_extracted.json'

const route = useRoute()
const router = useRouter()

const card = computed(() => {
  const name = route.params.name
  const category = route.params.category
  return cardsData.find(c => c.name === name && c.category === category)
    || cardsData.find(c => c.name === name)
})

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
