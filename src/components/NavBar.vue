<template>
  <header class="navbar" :class="{ hidden: isHidden }" @mouseenter="isHidden = false">
    <div class="bee_logo">
      <h1>
        <img src="/images/主页/img01.png" alt="Beecarbonize Wiki Logo" id="BEE_LOGO" />
        Beecarbonize 中文维基百科
      </h1>
    </div>
    <div>
      <img src="/images/主页/img03.png" alt="Beecarbonize Wiki Logo" id="WORD_LOGO" />
    </div>
    <div>
      <nav>
        <ul>
          <li><RouterLink to="/">首页</RouterLink></li>
          <li><RouterLink to="/intro">游戏简介</RouterLink></li>
          <li><RouterLink to="/cards">卡牌百科</RouterLink></li>
          <li><RouterLink to="/tips">游戏技巧</RouterLink></li>
          <li><RouterLink to="/discussion">讨论区</RouterLink></li>
          <li><RouterLink to="/contact">联系与支持</RouterLink></li>
        </ul>
      </nav>
    </div>
  </header>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue'

const isHidden = ref(false)
let lastScrollTop = 0

function handleScroll() {
  const currentScrollTop = window.pageYOffset || document.documentElement.scrollTop
  if (currentScrollTop > lastScrollTop && currentScrollTop > 80) {
    isHidden.value = true
  } else {
    isHidden.value = false
  }
  lastScrollTop = Math.max(0, currentScrollTop)
}

onMounted(() => {
  window.addEventListener('scroll', handleScroll)
})

onUnmounted(() => {
  window.removeEventListener('scroll', handleScroll)
})
</script>
