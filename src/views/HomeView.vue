<template>
  <div>
    <!-- 图片轮播 -->
    <section id="carousel" class="carousel">
      <div class="carousel-container" :style="{ transform: `translateX(-${currentSlide * 100}%)` }">
        <div class="carousel-slide" v-for="(img, idx) in slides" :key="idx">
          <img :src="img.src" :alt="img.alt" class="carousel-image" />
        </div>
      </div>
      <div class="carousel-buttons">
        <button @click="prevSlide">◀</button>
        <button @click="nextSlide">▶</button>
      </div>
      <p class="carousel-dots">
        <span v-for="(img, idx) in slides" :key="idx"
          :class="['dot', { active: idx === currentSlide }]"
          @click="currentSlide = idx">●</span>
      </p>
    </section>

    <!-- 游戏机制 -->
    <section id="mechanics" class="mechanics">
      <RouterLink to="/intro">
        <h2>游戏简介</h2>
        <p>Beecarbonize 是一款免费的策略模拟游戏，由 Charles Games 开发并发行，于 2023 年 8 月 1 日在 Microsoft Windows、macOS 的 Steam 平台上发布。
          该游戏模拟人类活动对地球的演变和影响，旨在展示地球和经济未来发展的原则和趋势。</p>
      </RouterLink>
    </section>

    <!-- 卡牌百科 -->
    <section id="cards" class="cards">
      <RouterLink to="/cards" class="link">
        <h2>卡牌百科</h2>
      </RouterLink>
      <div class="card-gallery">
        <RouterLink to="/cards#industry-cards">
          <div class="card" tabindex="0">
            <img src="/images/主页/img04.png" alt="工业" />
            <p>工业卡牌</p>
          </div>
        </RouterLink>
        <RouterLink to="/cards#science-cards">
          <div class="card" tabindex="0">
            <img src="/images/主页/img09.png" alt="科学" />
            <p>科学卡牌</p>
          </div>
        </RouterLink>
        <RouterLink to="/cards#humanity-cards">
          <div class="card" tabindex="0">
            <img src="/images/主页/img02.png" alt="人文" />
            <p>人文卡牌</p>
          </div>
        </RouterLink>
        <RouterLink to="/cards#ecology-cards">
          <div class="card" tabindex="0">
            <img src="/images/主页/img06.png" alt="生态" />
            <p>生态卡牌</p>
          </div>
        </RouterLink>
      </div>
    </section>

    <!-- 关键点数 -->
    <section id="cards_" class="cards">
      <RouterLink to="/tips" class="link">
        <h2>关键点数</h2>
      </RouterLink>
      <div class="card-gallery">
        <RouterLink to="/tips#economic-point">
          <div class="card" tabindex="0">
            <img src="/images/事件/img05.png" alt="经济点" />
            <p>经济点数</p>
          </div>
        </RouterLink>
        <RouterLink to="/tips#science-point">
          <div class="card" tabindex="0">
            <img src="/images/事件/img04.png" alt="科技点" />
            <p>科技点数</p>
          </div>
        </RouterLink>
        <RouterLink to="/tips#humanity-point">
          <div class="card" tabindex="0">
            <img src="/images/事件/img02.png" alt="人口点" />
            <p>人口点数</p>
          </div>
        </RouterLink>
        <RouterLink to="/tips#ecology-point">
          <div class="card" tabindex="0">
            <img src="/images/事件/img03.png" alt="排放点" />
            <p>排放点数</p>
          </div>
        </RouterLink>
      </div>
    </section>

    <!-- 攻略技巧 -->
    <section id="tips" class="tips">
      <RouterLink to="/tips">
        <h2>游戏技巧</h2>
        <p>理解关键点数的运作是掌握游戏技巧的必经之路！</p>
        <p>根据胜利条件量身打造你的通关方案！</p>
      </RouterLink>
    </section>

    <!-- 讨论区 -->
    <section id="discussion" class="discussion">
      <RouterLink to="/discussion">
        <h2>讨论区</h2>
        <p>分享你的游戏体验和最佳策略！</p>
      </RouterLink>
    </section>

    <!-- 联系与支持 -->
    <section id="contact" class="contact">
      <RouterLink to="/contact">
        <h2>联系与支持</h2>
        <p>如有任何疑问，欢迎联系我们：Email: liulechun04@gmail.com</p>
        <p>官方链接: <span>https://charlesgames.net/beecarbonize/</span></p>
      </RouterLink>
    </section>
  </div>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue'

const slides = [
  { src: '/images/img005.png', alt: '游戏截图1' },
  { src: '/images/img003.png', alt: '游戏截图2' },
  { src: '/images/img002.png', alt: '游戏截图3' },
  { src: '/images/img004.png', alt: '游戏截图4' },
  { src: '/images/img009.png', alt: '游戏截图5' },
]

const currentSlide = ref(0)
let timer = null

function nextSlide() {
  currentSlide.value = (currentSlide.value + 1) % slides.length
}
function prevSlide() {
  currentSlide.value = (currentSlide.value - 1 + slides.length) % slides.length
}

onMounted(() => {
  timer = setInterval(nextSlide, 4000)
})
onUnmounted(() => {
  clearInterval(timer)
})
</script>

<style scoped>
.carousel-container {
  display: flex;
  transition: transform 0.5s ease-in-out;
}
.dot {
  cursor: pointer;
  margin: 0 4px;
  color: rgba(255,255,255,0.5);
  font-size: 12px;
}
.dot.active {
  color: #f4ca16;
}
</style>
