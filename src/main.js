import { createApp } from 'vue'
import { createRouter, createWebHashHistory } from 'vue-router'
import App from './App.vue'
import './styles/main.css'

// Import views
import HomeView from './views/HomeView.vue'
import GameIntroView from './views/GameIntroView.vue'
import CardEncyclopediaView from './views/CardEncyclopediaView.vue'
import GameTipsView from './views/GameTipsView.vue'
import DiscussionView from './views/DiscussionView.vue'
import ContactView from './views/ContactView.vue'
import CardDetailView from './views/CardDetailView.vue'

const routes = [
  { path: '/', component: HomeView },
  { path: '/intro', component: GameIntroView },
  { path: '/cards', component: CardEncyclopediaView },
  { path: '/tips', component: GameTipsView },
  { path: '/discussion', component: DiscussionView },
  { path: '/contact', component: ContactView },
  { path: '/card/:category/:name', component: CardDetailView },
]

const router = createRouter({
  history: createWebHashHistory(),
  routes,
  scrollBehavior(to, from, savedPosition) {
    if (to.hash) {
      return { el: to.hash, behavior: 'smooth' }
    }
    return { top: 0 }
  }
})

const app = createApp(App)
app.use(router)
app.mount('#app')
