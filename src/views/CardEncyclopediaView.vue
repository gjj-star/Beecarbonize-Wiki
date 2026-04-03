<template>
  <main class="card_encyclopedia">
    <!-- 工业卡牌 -->
    <section class="cards" id="industry-cards">
      <h2>工业卡牌</h2>
      <div class="card-gallery">
        <RouterLink
          v-for="card in industryCards"
          :key="card.id"
          :to="`/card/${card.category}/${card.name}`"
        >
          <div class="card">
            <img :src="card.image" :alt="card.name" />
            <p>{{ card.name }}</p>
          </div>
        </RouterLink>
      </div>
    </section>
    <br /><br />

    <!-- 科学卡牌 -->
    <section class="cards" id="science-cards">
      <h2>科学卡牌</h2>
      <div class="card-gallery">
        <RouterLink
          v-for="card in scienceCards"
          :key="card.id"
          :to="`/card/${card.category}/${card.name}`"
        >
          <div class="card">
            <img :src="card.image" :alt="card.name" />
            <p>{{ card.name }}</p>
          </div>
        </RouterLink>
      </div>
    </section>
    <br /><br />

    <!-- 人文卡牌 -->
    <section class="cards" id="humanity-cards">
      <h2>人文卡牌</h2>
      <div class="card-gallery">
        <RouterLink
          v-for="card in humanityCards"
          :key="card.id"
          :to="`/card/${card.category}/${card.name}`"
        >
          <div class="card">
            <img :src="card.image" :alt="card.name" />
            <p>{{ card.name }}</p>
          </div>
        </RouterLink>
      </div>
    </section>
    <br /><br />

    <!-- 生态卡牌 -->
    <section class="cards" id="ecology-cards">
      <h2>生态卡牌</h2>
      <div class="card-gallery">
        <RouterLink
          v-for="card in ecologyCards"
          :key="card.id"
          :to="`/card/${card.category}/${card.name}`"
        >
          <div class="card">
            <img :src="card.image" :alt="card.name" />
            <p>{{ card.name }}</p>
          </div>
        </RouterLink>
      </div>
    </section>
  </main>
</template>

<script setup>
import { computed, onMounted } from 'vue'
import { useRoute } from 'vue-router'
import cardsData from '../data/cards_extracted.json'

const route = useRoute()

const industryCards = computed(() => cardsData.filter(c => c.category === 'industry'))
const scienceCards = computed(() => cardsData.filter(c => c.category === 'science'))
const humanityCards = computed(() => cardsData.filter(c => c.category === 'humanity'))
const ecologyCards = computed(() => cardsData.filter(c => c.category === 'ecology'))

onMounted(() => {
  // 处理hash跳转
  if (route.hash) {
    const el = document.querySelector(route.hash)
    if (el) el.scrollIntoView({ behavior: 'smooth' })
  }
})
</script>

<style scoped>
.card_encyclopedia .card {
  flex: 1 1 10%;
  max-width: 170px;
}
.card_encyclopedia a {
  display: inline-block;
  text-decoration: none;
  color: #141414;
}
</style>
