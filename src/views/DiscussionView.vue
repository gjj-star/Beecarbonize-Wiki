<template>
  <div>
    <section id="discussion" class="discussion">
      <h2>讨论区</h2>
      <p>分享你的游戏体验和最佳策略！</p>
      <br />

      <div class="discussion-form">
        <label>
          <textarea id="commentBox" v-model="newComment" placeholder="发表你的评论..." rows="4"></textarea>
        </label>
        <br /><br />
        <button id="submitComment" @click="submitComment">提交</button>
      </div>
      <br /><br /><br />

      <div class="comments-section">
        <h3>最新评论</h3>
        <div id="commentsList">
          <div class="comment" v-for="(c, idx) in comments" :key="idx">
            <div class="comment-header">
              <span class="username">{{ c.username }}</span>
              <span class="timestamp">{{ c.timestamp }}</span>
            </div>
            <p class="comment-text">{{ c.text }}</p>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup>
import { ref } from 'vue'

const newComment = ref('')

const comments = ref([
  { username: '玩家A', timestamp: '2024-12-16 14:30', text: '这款游戏真是太有意思了，尤其是卡牌的策略设计！' },
  { username: '玩家B', timestamp: '2024-12-15 19:00', text: '有没有人觉得硬核模式太难了？求攻略！' },
  { username: '玩家C', timestamp: '2024-12-15 19:00', text: '人文线的代入感好强啊' },
  { username: '玩家D', timestamp: '2024-12-15 19:00', text: '大家觉得22世纪工业和殖民外星在现实中哪个先实现？' },
  { username: '玩家E', timestamp: '2024-12-15 19:00', text: '26h萌新玩懂了，38轮速通普通模式，46轮速通硬核模式' },
])

function submitComment() {
  const text = newComment.value.trim()
  if (!text) return
  const now = new Date()
  const ts = `${now.getFullYear()}-${String(now.getMonth()+1).padStart(2,'0')}-${String(now.getDate()).padStart(2,'0')} ${String(now.getHours()).padStart(2,'0')}:${String(now.getMinutes()).padStart(2,'0')}`
  comments.value.unshift({ username: '访客', timestamp: ts, text })
  newComment.value = ''
}
</script>
