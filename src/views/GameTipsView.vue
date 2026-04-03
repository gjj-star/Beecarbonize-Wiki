<template>
  <div>
    <!-- 关键点数 -->
    <section class="mechanics" id="points">
      <h2>关键点数</h2>
      <p>要理解游戏技巧的要义，就必须先理解游戏中产生的关键点数的作用和影响。</p>
      <br />

      <h2 id="economic-point">经济点</h2>
      <img src="/images/事件/img05.png" alt="经济点" />
      <p>工业卡可改变其生产速度。用于扩充区划、升级或创建卡牌、应对事件。</p>

      <h2 id="science-point">科技点</h2>
      <img src="/images/事件/img04.png" alt="科技点" />
      <p>科技卡可改变其生产速度。用于扩充区划、升级或创建卡牌、应对事件。</p>

      <h2 id="humanity-point">人口点</h2>
      <img src="/images/事件/img02.png" alt="人口点" />
      <p>开局自然增加，人文卡可改变其生产速度。用于扩充区划、升级或创建卡牌、应对事件。每生产出一个人口点都会消耗一个经济点。</p>

      <h2 id="ecology-point">排放点</h2>
      <img src="/images/事件/img03.png" alt="排放点" />
      <p>由四个区划产点增加或减少，累积一定数值将触发临界点事件。</p>
    </section>
    <br /><br />

    <section class="mechanics" id="strategy">
      <h2>胜利条件</h2>
      <p>在 Beecarbonize 当中，成功使金色卡牌开始运作即获得游戏胜利，而每个区划都有至少一张金色卡牌</p>

      <RouterLink to="/card/industry/22世纪工业">
        <h2>工业：22世纪工业</h2>
        <img src="/images/工业/img02.png" alt="22世纪工业" />
      </RouterLink>

      <RouterLink to="/card/science/殖民星球">
        <h2>科学：殖民星球</h2>
        <img src="/images/科学/img12.png" alt="殖民星球" /><br />
      </RouterLink>

      <RouterLink to="/card/science/行星恒温器">
        <h2>科学：行星恒温器</h2>
        <img src="/images/科学/img24.png" alt="行星恒温器" /><br />
      </RouterLink>

      <RouterLink to="/card/humanity/生态共生">
        <h2>人文：生态共生</h2>
        <img src="/images/人文/img18.png" alt="生态共生" /><br />
      </RouterLink>

      <RouterLink to="/card/humanity/无科技文明">
        <h2>人文：无科技文明</h2>
        <img src="/images/人文/img14.png" alt="无科技文明" /><br />
      </RouterLink>

      <RouterLink to="/card/ecology/全球绿洲">
        <h2>生态：全球绿洲</h2>
        <img src="/images/生态/img06.png" alt="全球绿洲" />
      </RouterLink>
    </section>
  </div>
</template>

<script setup>
import { onMounted } from 'vue'
import { useRoute } from 'vue-router'

const route = useRoute()

onMounted(() => {
  if (route.hash) {
    const el = document.querySelector(route.hash)
    if (el) el.scrollIntoView({ behavior: 'smooth' })
  }
})
</script>
